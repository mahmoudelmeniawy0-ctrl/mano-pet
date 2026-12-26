/* focus-pip.js — keeps cantona's study timer floating above other apps.
   Additive only: it reads the timer the app already runs and never touches it.
   Route: canvas -> captureStream() -> muted <video> -> Picture-in-Picture. */
(function () {
  'use strict';
  if (window.__cantonaFocusPip) { return; }
  window.__cantonaFocusPip = true;

  var chip = document.getElementById('focusChip');
  var timeEl = document.getElementById('focusTime');
  if (!chip || !timeEl) { return; }

  var W = 600, H = 450;
  var canvas = null, ctx = null, video = null, stream = null;
  var ticker = null, active = false, doneUntil = 0, totalSecs = 25 * 60, totalSet = false;
  var retryBtn = null, noteEl = null;

  function isStandalone() {
    try {
      if (window.navigator.standalone === true) { return true; }
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) { return true; }
      if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) { return true; }
    } catch (e) {}
    return false;
  }

  function videoEl() {
    if (video) { return video; }
    canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    ctx = canvas.getContext('2d');

    video = document.createElement('video');
    video.muted = true;
    video.defaultMuted = true;
    video.autoplay = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.style.cssText = 'position:fixed;left:2px;bottom:2px;width:2px;height:2px;' +
      'opacity:0.01;pointer-events:none;z-index:0;';
    document.body.appendChild(video);

    video.addEventListener('leavepictureinpicture', function () {
      if (active && doneUntil === 0) { showRetry(); }
    });
    video.addEventListener('webkitpresentationmodechanged', function () {
      if (active && doneUntil === 0 && video.webkitPresentationMode !== 'picture-in-picture') {
        showRetry();
      }
    });
    return video;
  }

  /* The prefixed probe is the only accurate capability signal inside a
     Home Screen web app, where document.pictureInPictureEnabled lies. */
  function canPip() {
    var v = videoEl();
    if (typeof v.webkitSupportsPresentationMode === 'function') {
      try { return v.webkitSupportsPresentationMode('picture-in-picture'); } catch (e) {}
    }
    return !!(document.pictureInPictureEnabled && v.requestPictureInPicture);
  }

  /* ---------- drawing ---------- */
  function remaining() {
    var t = (timeEl.textContent || '').trim();
    var m = /^(\d{1,3}):(\d{2})$/.exec(t);
    if (m) { return Math.max(0, parseInt(m[1], 10) * 60 + parseInt(m[2], 10)); }
    return -1;
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function draw() {
    if (!ctx) { return; }
    var left = remaining();
    var done = doneUntil > 0;
    if (left < 0) { left = 0; }

    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#123029');
    g.addColorStop(1, '#0c1f1b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#7ee0c9';
    ctx.font = '600 30px -apple-system, "SF Pro Text", system-ui, sans-serif';
    ctx.fillText(done ? 'DONE' : 'FOCUS', 46, 74);

    var label = done ? 'خلصت' : pad(Math.floor(left / 60)) + ':' + pad(left % 60);
    ctx.textAlign = 'center';
    ctx.fillStyle = done ? '#f2c14e' : '#ffffff';
    ctx.font = '700 ' + (done ? 110 : 150) + 'px -apple-system, "SF Pro Display", system-ui, sans-serif';
    ctx.fillText(label, W / 2, H / 2 + (done ? 26 : 46));

    var p = done ? 1 : Math.min(1, Math.max(0, 1 - left / totalSecs));
    var bx = 46, by = H - 92, bw = W - 92, bh = 16;
    ctx.fillStyle = 'rgba(255,255,255,.14)';
    roundRect(ctx, bx, by, bw, bh, 8); ctx.fill();
    ctx.fillStyle = done ? '#f2c14e' : '#7ee0c9';
    if (p > 0) { roundRect(ctx, bx, by, Math.max(8, bw * p), bh, 8); ctx.fill(); }

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,.38)';
    ctx.font = '600 22px -apple-system, system-ui, sans-serif';
    ctx.fillText('cantona', W - 46, H - 46);
  }

  /* ---------- picture in picture ---------- */
  function tryStandard(v) {
    return new Promise(function (res) {
      if (typeof v.requestPictureInPicture !== 'function' || !document.pictureInPictureEnabled) { res(false); return; }
      try {
        v.requestPictureInPicture().then(function () { res(true); }, function () { res(false); });
      } catch (e) { res(false); }
    });
  }

  /* The first call right after the stream starts can land before the video has
     metadata, so wait for that and try once more before giving up. */
  function requestPipWhenReady() {
    var v = videoEl();
    if (v.readyState >= 1) { return requestPip(); }
    return new Promise(function (res) {
      var done = false;
      function go() {
        if (done) { return; }
        done = true;
        requestPip().then(res);
      }
      v.addEventListener('loadedmetadata', go, { once: true });
      setTimeout(go, 800);
    });
  }

  function tryWebkit(v) {
    return new Promise(function (res) {
      if (typeof v.webkitSetPresentationMode !== 'function') { res(false); return; }
      try {
        if (typeof v.webkitSupportsPresentationMode === 'function' &&
            !v.webkitSupportsPresentationMode('picture-in-picture')) { res(false); return; }
        v.webkitSetPresentationMode('picture-in-picture');
        setTimeout(function () { res(v.webkitPresentationMode === 'picture-in-picture'); }, 900);
      } catch (e) { res(false); }
    });
  }

  function requestPip() {
    var v = videoEl();
    return tryStandard(v).then(function (ok) {
      return ok ? true : tryWebkit(v);
    });
  }

  function startTicker() {
    if (ticker) { return; }
    ticker = setInterval(function () {
      if (!totalSet) {
        var r = remaining();
        if (r > 0) { totalSecs = Math.max(r, 60); totalSet = true; }
      }
      if (doneUntil > 0 && Date.now() > doneUntil) { stopAll(); return; }
      draw();
    }, 500);
  }

  function stopTicker() {
    if (ticker) { clearInterval(ticker); ticker = null; }
  }

  function exitPip() {
    try {
      if (document.pictureInPictureElement && document.exitPictureInPicture) {
        document.exitPictureInPicture().catch(function () {});
      }
    } catch (e) {}
    try {
      if (video && video.webkitPresentationMode === 'picture-in-picture') {
        video.webkitSetPresentationMode('inline');
      }
    } catch (e) {}
  }

  function stopAll() {
    active = false;
    doneUntil = 0;
    stopTicker();
    exitPip();
    hideRetry();
  }

  /* ---------- small UI, only shown when it does not work ---------- */
  function note(text) {
    if (!noteEl) {
      noteEl = document.createElement('div');
      noteEl.setAttribute('dir', 'rtl');
      noteEl.style.cssText = 'position:fixed;left:12px;right:12px;bottom:96px;z-index:9999;' +
        'background:#14131a;color:#fdf8ec;border:3px solid #14131a;box-shadow:4px 4px 0 rgba(0,0,0,.45);' +
        'border-radius:14px;padding:12px 14px;font:800 16px/1.5 -apple-system,system-ui,sans-serif;' +
        'text-align:center;';
      document.body.appendChild(noteEl);
    }
    noteEl.textContent = text;
    noteEl.hidden = false;
    clearTimeout(noteEl._t);
    noteEl._t = setTimeout(hideNote, 9000);
  }

  function hideNote() { if (noteEl) { noteEl.hidden = true; } }

  function showRetry() {
    if (!retryBtn) {
      retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.textContent = 'ثبّت التايمر فوق';
      retryBtn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:9999;' +
        'background:#7ee0c9;color:#0c1f1b;border:3px solid #14131a;box-shadow:4px 4px 0 rgba(0,0,0,.45);' +
        'border-radius:999px;padding:10px 18px;font:800 16px -apple-system,system-ui,sans-serif;';
      retryBtn.addEventListener('click', function () {
        hideRetry();
        begin();
      });
      document.body.appendChild(retryBtn);
    }
    retryBtn.hidden = false;
  }

  function hideRetry() { if (retryBtn) { retryBtn.hidden = true; } }

  /* ---------- session ---------- */
  function begin() {
    var v = videoEl();
    if (typeof canvas.captureStream !== 'function') {
      note('الجهاز هنا مش بيدعم النافذة العايمة.');
      return;
    }
    if (!canPip()) {
      if (isStandalone()) {
        note('التايمر العايم شغال في سفاري بس. افتح التطبيق من سفاري (مش من الأيقونة) وهو هيطفو فوق أي تطبيق.');
      } else {
        note('مش لاقي دعم النافذة العايمة هنا. جرّب من سفاري.');
      }
      return;
    }

    if (!active) {
      active = true;
      totalSecs = 25 * 60;
      totalSet = false;

      try {
        if (!stream) { stream = canvas.captureStream(2); }
        if (v.srcObject !== stream) { v.srcObject = stream; }
      } catch (e) {
        active = false;
        note('مش قادر أجهز النافذة العايمة على الجهاز ده.');
        return;
      }

      draw();
      startTicker();
      try { var pr = v.play(); if (pr && pr.catch) { pr.catch(function () {}); } } catch (e) {}
    }

    requestPipWhenReady().then(function (ok) {
      if (ok) { hideRetry(); hideNote(); return; }
      setTimeout(function () {
        requestPip().then(function (ok2) {
          if (ok2) { hideRetry(); hideNote(); } else { showRetry(); }
        });
      }, 600);
    });
  }

  /* ---------- wiring ---------- */
  /* Capture phase on document: runs before the app's own click handler,
     while the timer is still stopped and the tap still counts as a gesture. */
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) { return; }
    if (!t.closest('#btnStudy')) { return; }
    if (chip.hidden) { begin(); }
  }, true);

  /* The app hides the chip when the timer is stopped or finished. */
  var mo = new MutationObserver(function () {
    if (!chip.hidden) { return; }
    var left = remaining();
    if (active && left >= 0 && left <= 2) {
      doneUntil = Date.now() + 8000;
      draw();
      startTicker();
    } else {
      stopAll();
    }
  });
  try { mo.observe(chip, { attributes: true, attributeFilter: ['hidden'] }); } catch (e) {}

  document.addEventListener('visibilitychange', function () {
    if (document.hidden || !active) { return; }
    if (chip.hidden && doneUntil === 0) { stopAll(); }
  });
})();
