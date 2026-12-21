/* مانو — شخصية بكسل صغيرة */
(function () {
  'use strict';

  /* ---------- الصورة ---------- */
  var PAL = {
    '.': null,
    'H': '#14131a', 'S': '#c98a5f', 'D': '#a86f49', 'B': '#18161e',
    'E': '#14131a', 'T': '#23232e', 't': '#3a3a4a', 'L': '#e8e6dc',
    'l': '#b9b7ad', 'P': '#2b2b36', 'K': '#0f0f14', 'M': '#3a211c'
  };

  var IDLE = [
    "....HHHHHHHH....",
    "...HHHHHHHHHH...",
    "..HHHHHHHHHHHH..",
    "..HHSSSSSSSSHH..",
    "..HSSSSSSSSSSH..",
    "..HSSSSSSSSSSH..",
    "..HSEESSSSEESSH.",
    "..HSSSSSSSSSSH..",
    "..HSSBBBBBBSSH..",
    "..HSBBMMMMBBSS..",
    "..HSBBBBBBBBSS..",
    "...SBBBBBBBBBS..",
    "....BBBBBBBB....",
    "...TTTTTTTTTT...",
    "..TTTTTTTTTTTT..",
    "..TTTtTTTTtTTT..",
    "..STTTTTTTTTTS..",
    "..STTTTTTTTTTS..",
    "..SLLLLLLLLLLS..",
    "..SLLLllllLLLS..",
    "..SllllllllllS..",
    "...PPPPPPPPPP...",
    "...PP......PP...",
    "...KK......KK..."
  ];

  var SLEEP = IDLE.slice();
  SLEEP[6] = "..HSDDSSSSDDSH..";

  var BLINK = IDLE.slice();
  BLINK[6] = "..HSDDSSSSDDSH..";

  var canvas = document.getElementById('pet');
  var ctx = canvas.getContext('2d');

  function draw(rows) {
    ctx.clearRect(0, 0, 16, 24);
    for (var y = 0; y < rows.length; y++) {
      var row = rows[y];
      for (var x = 0; x < row.length; x++) {
        var c = PAL[row.charAt(x)];
        if (!c) continue;
        ctx.fillStyle = c;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  /* ---------- حالة ---------- */
  var KEY = 'manoPet.v1';
  var state = { coffee: 0, sessions: 0, best: 0, seen: false };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    for (var k in saved) { if (k in state) state[k] = saved[k]; }
  } catch (e) {}

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  var sleeping = false;
  var blinking = false;
  var focusLeft = 0;
  var focusTimer = null;
  var idleTimer = null;
  var lineTimer = null;
  var gameOn = false;

  var bubble = document.getElementById('bubble');
  var bubbleText = document.getElementById('bubbleText');
  var bubbleBtns = document.getElementById('bubbleBtns');
  var zzz = document.getElementById('zzz');
  var petWrap = document.getElementById('petWrap');
  var board = document.getElementById('focusBoard');
  var focusTime = document.getElementById('focusTime');
  var coffeeCount = document.getElementById('coffeeCount');
  var hearts = document.getElementById('hearts');
  var gameLayer = document.getElementById('gameLayer');

  coffeeCount.textContent = state.coffee;

  /* ---------- الكلام ---------- */
  function say(text, buttons, hold) {
    if (sleeping) return;
    bubble.hidden = false;
    bubbleText.textContent = text;
    bubbleBtns.innerHTML = '';
    (buttons || []).forEach(function (b) {
      var el = document.createElement('button');
      el.textContent = b.label;
      if (b.primary) el.className = 'primary';
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        b.act && b.act();
      });
      bubbleBtns.appendChild(el);
    });
    if (!hold) resetIdle();
  }

  function hideBubble() { bubble.hidden = true; }

  var LINES = [
    'اللابتوب مفتوح من الصبح. بتراجع ولا بتتفرج؟',
    'أنا مش هقول لحد إنك نمت في المحاضرة.',
    'المذاكرة أهم من التيك توك. قال يعني إنت مش فاتحه دلوقتي.',
    'أنا قاعد هنا من ساعة. مفيش حاجة جديدة.',
    'شاي؟ لأ. قهوة. دايماً قهوة.',
    'أنا بفكر فيك. وفي القهوة. بالتساوي.',
    'لو خلصت اللي وراك، هديك حضن مجاني.',
    'أنا مش زهقان. أنا بستنى.',
    'الفنجان اللي جنبك ده مش ديكور.'
  ];

  function randomLine() {
    if (sleeping || gameOn) return;
    if (!bubble.hidden && bubbleBtns.children.length) return;
    say(LINES[Math.floor(Math.random() * LINES.length)]);
  }

  /* ---------- النوم ---------- */
  function goSleep(silent) {
    if (sleeping) return;
    sleeping = true;
    hideBubble();
    petWrap.classList.add('sleeping');
    zzz.hidden = false;
    draw(SLEEP);
    clearInterval(lineTimer);
    if (!silent) { /* لا كلام وهو نايم */ }
  }

  function wake() {
    if (!sleeping) return;
    sleeping = false;
    petWrap.classList.remove('sleeping');
    zzz.hidden = true;
    draw(IDLE);
    startLineLoop();
    resetIdle();
    var w = ['صحيت. إيه؟ فيه قهوة؟', 'أنا كنت نايم يا عم.', 'معلش، قومت.', 'أهلاً بيك تاني.'];
    say(w[Math.floor(Math.random() * w.length)]);
  }

  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () { goSleep(); }, 100000);
  }

  function startLineLoop() {
    clearInterval(lineTimer);
    lineTimer = setInterval(randomLine, 52000);
  }

  /* ---------- القهوة ---------- */
  var COFFEE_LINES = {
    1: 'أول فنجان. يومك بدأ.',
    3: 'تلاتة. لسه بدري.',
    5: 'خمسة. قلبك بيقولك حاجة؟',
    7: 'سبعة. أنا بقيت قلقان بصراحة.',
    9: 'تسعة. مش وحش يا عم.',
    12: 'خلاص، مش هعدّ تاني.'
  };

  document.getElementById('btnCoffee').addEventListener('click', function () {
    if (sleeping) { wake(); return; }
    state.coffee++;
    coffeeCount.textContent = state.coffee;
    save();
    resetIdle();
    var line = COFFEE_LINES[state.coffee];
    if (line) say(line);
    else say(['فنجان رقم ' + state.coffee + '. مفيش تعليق.', 'كمان واحدة؟ طيب.', 'أنا بسأل على صحتك، مش أكتر.'][state.coffee % 3]);
  });

  /* ---------- الحضن ---------- */
  document.getElementById('btnHug').addEventListener('click', function () {
    if (sleeping) { wake(); return; }
    resetIdle();
    for (var i = 0; i < 7; i++) {
      (function (i) {
        setTimeout(function () {
          var h = document.createElement('div');
          h.className = 'heart';
          h.textContent = ['\u2665', '\u2661', '\u2764'][i % 3];
          h.style.color = ['#f0a04b', '#fdf8ec', '#e2685f'][i % 3];
          h.style.right = (42 + Math.random() * 16) + '%';
          h.style.bottom = (18 + Math.random() * 12) + '%';
          hearts.appendChild(h);
          setTimeout(function () { h.remove(); }, 1600);
        }, i * 90);
      })(i);
    }
    say(['حضن 8-بت. مجاني ومفيهوش كلام.', 'خد حضن وامشي ذاكر.', 'حضن؟ حاضر. بس متعيطش.'][Math.floor(Math.random() * 3)]);
  });

  /* ---------- المذاكرة ---------- */
  function fmt(s) {
    var m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  document.getElementById('btnFocus').addEventListener('click', function () {
    if (sleeping) { wake(); return; }
    if (focusTimer) {
      clearInterval(focusTimer);
      focusTimer = null;
      board.hidden = true;
      say('وقفنا. عادي، أنا مش زعلان.');
      return;
    }
    resetIdle();
    focusLeft = 25 * 60;
    board.hidden = false;
    focusTime.textContent = fmt(focusLeft);
    say('25 دقيقة. أنا هقعد جنبك ومش هتكلم.');
    var warned = false;
    focusTimer = setInterval(function () {
      focusLeft--;
      focusTime.textContent = fmt(focusLeft);
      if (focusLeft === 300 && !warned) { warned = true; say('فاضل 5 دقايق. متكسرش.'); }
      if (focusLeft <= 0) {
        clearInterval(focusTimer);
        focusTimer = null;
        board.hidden = true;
        state.sessions++;
        save();
        say('خلصنا! قوم اتمشى شوية. أنا فخور بيك.');
      }
    }, 1000);
  });

  /* ---------- اللعبة ---------- */
  var beanSvg = '<svg viewBox="0 0 16 16" width="46" height="46">' +
    '<rect x="4" y="3" width="8" height="10" fill="#14131a"/>' +
    '<rect x="5" y="2" width="6" height="12" fill="#3a211c"/>' +
    '<rect x="6" y="4" width="2" height="2" fill="#7a4a3a"/>' +
    '<rect x="6" y="9" width="4" height="1" fill="#14131a"/>' +
    '</svg>';

  document.getElementById('btnGame').addEventListener('click', function () {
    if (sleeping) { wake(); return; }
    if (gameOn) return;
    gameOn = true;
    resetIdle();
    var caught = 0;
    var total = 5;
    var tip = document.createElement('div');
    tip.className = 'gameTip';
    tip.textContent = 'دوس على البُنّات';
    document.body.appendChild(tip);
    say('شوف البُنّات دي. دوس عليها بسرعة.', [], true);

    function spawn() {
      if (caught >= total) { finish(); return; }
      var b = document.createElement('div');
      b.className = 'bean';
      b.innerHTML = beanSvg;
      var x = 12 + Math.random() * 76;
      var y = 22 + Math.random() * 46;
      b.style.left = x + '%';
      b.style.top = y + '%';
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        caught++;
        b.remove();
        if (caught >= total) finish(); else spawn();
      });
      gameLayer.appendChild(b);
      gameLayer.hidden = false;
    }

    function finish() {
      gameOn = false;
      gameLayer.hidden = true;
      gameLayer.innerHTML = '';
      tip.remove();
      if (caught > state.best) { state.best = caught; save(); }
      say('قبضت ' + caught + ' من ' + total + '. ' + (caught >= 5 ? 'إيدك حلوة.' : 'محتاجين تمرين.'));
    }

    spawn();
  });

  /* ---------- اللمس ---------- */
  petWrap.addEventListener('click', function () {
    if (sleeping) { wake(); return; }
    resetIdle();
    if (!bubble.hidden && bubbleBtns.children.length) return;
    say(['أيوه؟', 'أنا هنا.', 'خير؟', 'بتلمسني ليه؟'][Math.floor(Math.random() * 4)]);
  });

  document.addEventListener('click', function () { resetIdle(); });

  /* ---------- الترحيب ---------- */
  function greet() {
    if (!state.seen) {
      state.seen = true;
      save();
      say('أهلاً يا محمود. أنا مانو. ساكن هنا.', [{ label: 'أهلاً', primary: true, act: function () { checkin(); } }]);
    } else {
      setTimeout(function () {
        say('رجعت. أنا لسه هنا.', [{ label: 'تمام', primary: true, act: function () { hideBubble(); } }]);
      }, 600);
    }
  }

  function checkin() {
    say('سؤال مهم: أكلت حاجة مش قهوة النهاردة؟', [
      { label: 'أيوه', primary: true, act: function () { say('كذاب. أنا شايف فنجان واحد بس.'); } },
      { label: 'لأ', act: function () { say('القهوة بُن. البُن فول. الفول أكل. يبقى إنت أكلت. العفو.'); } }
    ]);
  }

  /* ---------- تشغيل ---------- */
  draw(IDLE);
  setInterval(function () {
    if (sleeping) return;
    blinking = true;
    draw(BLINK);
    setTimeout(function () { blinking = false; if (!sleeping) draw(IDLE); }, 140);
  }, 4200);

  greet();
  resetIdle();
  startLineLoop();
})();
