/* cantona - the little pixel doctor who lives on the shelf */
(function () {
  'use strict';

  var ART = {
    idle:   'cantona-idle.png',
    blink:  'cantona-blink.png',
    sleep:  'cantona-sleep.png',
    study:  'cantona-study.png',
    coffee: 'cantona-coffee.png',
    tea:    'cantona-tea.png',
    music:  'cantona-music.png',
    laugh:  'cantona-laugh.png',
    cry:    'cantona-cry.png',
    angry:  'cantona-angry.png',
    movie:  'cantona-movie.png'
  };

  var KEY_COFFEE = 'cantona.coffee.v1';
  var KEY_BG = 'cantona.bg.v1';

  function $(id) { return document.getElementById(id); }

  var pet = $('pet'), petWrap = $('petWrap'), bubble = $('bubble'), bubbleText = $('bubbleText'),
      bubbleBtns = $('bubbleBtns'), coffeeCount = $('coffeeCount'), focusChip = $('focusChip'),
      focusTime = $('focusTime'), photo = $('photo'), bgInput = $('bgInput'), bgClear = $('bgClear'),
      gameLayer = $('gameLayer');

  /* ---------- الكلام ---------- */
  var LINES = {
    idle: [
      'أنا مش كسول. أنا في وضع توفير الطاقة.',
      'إنت لسه صاحي؟ أنا كنت نايم في دماغي.',
      'المذاكرة حلوة. بس مش النهاردة.',
      'الدكتور قال: المهم تفهم. أنا قلتله: طيب.',
      'أنا بحب الكيمياء. الكيمياء مش بتحبني.',
      'لو الفشل بيعلّم، أنا بقيت أستاذ.',
      'سؤال: إحنا في محاضرة ولا في فيلم؟',
      'أنا قاعد هنا عشان تحتاج حد يقعد جنبك ويسكت.',
      'الدكتور شرح السلايد بسرعة. أنا صورت السلايد. كده خلصنا.',
      'أنا فخور بيك. حتى لو مش عارف السبب.',
      'لو حد سألك، قول إنك بتذاكر. أنا هغطي عليك.'
    ],
    greet: 'أهلاً. أنا cantona. لو محتاج حاجة، أنا هنا.',
    checkin: 'أكلت؟',
    ate: 'كويس. أنا كنت هزعل لو قلت لسه.',
    notAte: 'روح كل حاجة. أنا هقعد أستناك.',
    coffee: [
      'قهوة واحدة. بداية محترمة.',
      'التانية دي عشان المذاكرة. ولا عشان ننام؟',
      'تلاتة؟ بقيت من كبار القعدة.',
      'أربعة. إيدك بقت ترتعش؟',
      'خمسة. قلبك بيقولك حاجة؟',
      'بعد الخمسة دول أنا مش مسؤول عن أي حاجة بتقولها.'
    ],
    tea: [
      'الشاي هو السبب الوحيد إني لسه بذاكر.',
      'شاي بسكر زيادة. ده الدوا الحقيقي.',
      'في ناس بتذاكر بالقهوة. إحنا ناس راقية، بنذاكر بالشاي.',
      'كوباية شاي وتاني وتالت. الفصل التاني مش هيفهم نفسه.'
    ],
    studyStart: '25 دقيقة. أنا قاعد جنبك ومش هتكلم.',
    studyMid: 'خلصنا نص الوقت. أنت جامد.',
    studyEnd: 'خلصت! أنا كنت مركز معاك. تقريباً.',
    studyStop: 'وقفت العداد. ولا خلاص كده؟',
    musicStart: 'الأغاني شغالة. متكلمنيش.',
    musicStop: 'قفلت الأغاني. رجعتلك.',
    moods: {
      laugh: [
        'الأغنية دي بتضحك. مش عارف ليه.',
        'أنا بحب الأغاني اللي ملهاش معنى.',
        'التراك ده وحش. أنا بحبه.'
      ],
      cry: [
        'الأغنية دي بتفكرني بحاجة. مش فاكرها بس بعيط.',
        'سيبني. ده الجزء الحزين.',
        'أنا مش بعيط. دي عيني بتهزر.'
      ],
      angry: [
        'مين قال إن ده أغنية؟ ده زعيق.',
        'الأغنية دي بتعصبني. زوّد الصوت.',
        'مش قادر. غيّر التراك.'
      ]
    },
    movieStart: [
      'فيلم وفشار. مفيش مذاكرة النهاردة.',
      'أنا عامل زي اللي بيذاكر وهو بيتفرج.',
      'هات الفشار. أنا هتفرج على الفصل التاني.'
    ],
    movieEnd: 'خلص الفيلم. ولا إحنا لسه في التتر؟',
    hug: [
      'حضن؟ حاضر. بس متعيطش.',
      'خد حضن. مجاني النهاردة.',
      'حضن. ولو عايز تاني قولي.'
    ],
    gameStart: 'شوف البُنّات دي. دوس عليها بسرعة.',
    gameDone: 'قبضت الخمسة كلهم. إيدك أسرع من مخك.',
    gameTime: 'الوقت خلص. مش مشكلة، البُن كتير.',
    sleep: 'صحّيني لما الدكتور يشرح السلايد اللي بعده.',
    wake: 'رجعت. أنا لسه هنا.',
    poke: [
      'إيه؟ أنا صاحي.',
      'متبصش كده. أنا مش دكتور لسه.',
      'لما تدوس عليّ كده، أنا بحس.',
      'أنا هنا. متقلقش.'
    ],
    bgOk: [
      'الخلفية بقت حلوة. مين ده؟',
      'حلوة. بقى عندنا مكتب.',
      'الخلفية جديدة. أنا لسه على الرف.'
    ],
    bgFail: 'الصورة كبيرة. جرّب صورة تانية.',
    bgOff: 'رجّعت الشاشة زي ما كانت.',
    bgRemember: 'الخلفية اتظبطت، بس مش هفتكرها بعد ما تقفل.'
  };

  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function store(k, v) {
    try { localStorage.setItem(k, v); return true; } catch (e) { return false; }
  }
  function load(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }

  /* ---------- حالة ---------- */
  var coffee = parseInt(load(KEY_COFFEE) || '0', 10) || 0;
  var mode = 'idle';        // idle | study | music | movie
  var mood = null;          // laugh | cry | angry
  var sleeping = false;
  var gameOn = false;
  var current = 'idle';
  var poseTimer = null, lineTimer = null, moodTimer = null, modeTimer = null;
  var focusTick = null, focusLeft = 0, midSaid = false;

  coffeeCount.textContent = coffee;

  /* ---------- الصور ---------- */
  function setPose(name) {
    if (!ART[name] || name === current) return;
    current = name;
    pet.src = ART[name];
  }

  function basePose() {
    if (sleeping) return 'sleep';
    if (mode === 'music') return mood || 'music';
    if (mode === 'study') return 'study';
    if (mode === 'movie') return 'movie';
    return 'idle';
  }

  function refreshPose() { setPose(basePose()); }

  function tempPose(name, ms) {
    if (sleeping) return;
    setPose(name);
    if (poseTimer) clearTimeout(poseTimer);
    poseTimer = setTimeout(function () {
      poseTimer = null;
      refreshPose();
    }, ms);
  }

  Object.keys(ART).forEach(function (k) {
    if (k !== 'idle') { var img = new Image(); img.src = ART[k]; }
  });

  /* ---------- البابل ---------- */
  function hideBubble() {
    bubble.hidden = true;
    bubbleBtns.innerHTML = '';
  }

  function say(text, buttons, ms) {
    if (sleeping || gameOn) return;
    bubble.hidden = false;
    bubbleText.textContent = text;
    bubbleBtns.innerHTML = '';
    (buttons || []).forEach(function (b) {
      var el = document.createElement('button');
      el.textContent = b.label;
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (b.act) b.act();
      });
      bubbleBtns.appendChild(el);
    });
    if (lineTimer) clearTimeout(lineTimer);
    lineTimer = setTimeout(function () {
      lineTimer = null;
      if (!sleeping) hideBubble();
    }, ms || 9000);
  }

  function chatter() {
    if (sleeping || gameOn || mode !== 'idle') return;
    if (!bubble.hidden) return;
    say(pick(LINES.idle));
  }

  /* ---------- النوم ---------- */
  function goSleep() {
    if (sleeping) return;
    sleeping = true;
    hideBubble();
    petWrap.classList.add('sleeping');
    setPose('sleep');
  }

  function wake() {
    if (!sleeping) return;
    sleeping = false;
    petWrap.classList.remove('sleeping');
    refreshPose();
    say(pick(LINES.wake));
  }

  function toggleSleep() {
    if (sleeping) { wake(); } else { goSleep(); }
  }

  /* ---------- القهوة والشاي ---------- */
  function coffeeLine(n) {
    if (n <= 0) return LINES.coffee[0];
    return LINES.coffee[Math.min(n, LINES.coffee.length) - 1];
  }

  function drinkCoffee() {
    if (sleeping) { wake(); return; }
    coffee += 1;
    coffeeCount.textContent = coffee;
    store(KEY_COFFEE, String(coffee));
    tempPose('coffee', 7000);
    say(coffeeLine(coffee));
  }

  function drinkTea() {
    if (sleeping) { wake(); return; }
    tempPose('tea', 7000);
    say(pick(LINES.tea));
  }

  /* ---------- الفوكس ---------- */
  function renderFocus() {
    var m = Math.floor(focusLeft / 60);
    var s = focusLeft % 60;
    focusTime.textContent = m + ':' + (s < 10 ? '0' + s : s);
  }

  function tickFocus() {
    focusLeft -= 1;
    if (focusLeft <= 0) { finishFocus(); return; }
    renderFocus();
    if (!midSaid && focusLeft === 12 * 60) {
      midSaid = true;
      say(LINES.studyMid, null, 6000);
    }
  }

  function markOn(id, isOn) {
    var b = $(id);
    if (!b) return;
    if (isOn) { b.classList.add('on'); } else { b.classList.remove('on'); }
  }

  function startFocus() {
    if (sleeping) wake();
    mode = 'study';
    mood = null;
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    if (modeTimer) { clearTimeout(modeTimer); modeTimer = null; }
    refreshPose();
    focusLeft = 25 * 60;
    midSaid = false;
    focusChip.hidden = false;
    markOn('btnStudy', true);
    renderFocus();
    say(LINES.studyStart, [{ label: 'تمام', act: hideBubble }], 12000);
    if (focusTick) clearInterval(focusTick);
    focusTick = setInterval(tickFocus, 1000);
  }

  function finishFocus() {
    if (focusTick) { clearInterval(focusTick); focusTick = null; }
    focusLeft = 0;
    mode = 'idle';
    focusChip.hidden = true;
    markOn('btnStudy', false);
    refreshPose();
    say(LINES.studyEnd);
  }

  function stopFocus() {
    if (focusTick) { clearInterval(focusTick); focusTick = null; }
    focusLeft = 0;
    mode = 'idle';
    focusChip.hidden = true;
    markOn('btnStudy', false);
    refreshPose();
    say(LINES.studyStop);
  }

  function toggleFocus() {
    if (focusTick) { stopFocus(); } else { startFocus(); }
  }

  /* ---------- الأغاني: مود حقيقي ---------- */
  function moodStep(first) {
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    var wait = first ? 2600 : 4200 + Math.random() * 4200;
    moodTimer = setTimeout(function () {
      moodTimer = null;
      if (mode !== 'music' || sleeping) return;
      mood = pick(['laugh', 'cry', 'angry']);
      setPose(mood);
      say(pick(LINES.moods[mood]), null, 6500);
      moodStep(false);
    }, wait);
  }

  function startMusic() {
    if (sleeping) wake();
    mode = 'music';
    mood = null;
    if (focusTick) { clearInterval(focusTick); focusTick = null; focusChip.hidden = true; markOn('btnStudy', false); }
    if (modeTimer) { clearTimeout(modeTimer); modeTimer = null; }
    setPose('music');
    markOn('btnMusic', true);
    say(LINES.musicStart, [{ label: 'تمام', act: hideBubble }], 8000);
    moodStep(true);
  }

  function stopMusic() {
    mode = 'idle';
    mood = null;
    markOn('btnMusic', false);
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    refreshPose();
    say(LINES.musicStop);
  }

  function toggleMusic() {
    if (mode === 'music') { stopMusic(); } else { startMusic(); }
  }

  /* ---------- الفيلم ---------- */
  function startMovie() {
    if (sleeping) wake();
    mode = 'movie';
    mood = null;
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    if (focusTick) { clearInterval(focusTick); focusTick = null; focusChip.hidden = true; markOn('btnStudy', false); }
    markOn('btnMusic', false);
    refreshPose();
    say(pick(LINES.movieStart));
    if (modeTimer) clearTimeout(modeTimer);
    modeTimer = setTimeout(function () {
      modeTimer = null;
      if (mode !== 'movie') return;
      mode = 'idle';
      refreshPose();
      say(LINES.movieEnd);
    }, 30000);
  }

  /* ---------- الحضن ---------- */
  function hug() {
    if (sleeping) { wake(); return; }
    var i, h;
    for (i = 0; i < 5; i++) {
      h = document.createElement('div');
      h.className = 'heart';
      h.textContent = '♥';
      h.style.right = (35 + Math.random() * 30) + '%';
      h.style.animationDelay = (i * 0.12) + 's';
      petWrap.appendChild(h);
      (function (node) { setTimeout(function () { if (node.remove) node.remove(); }, 1800); })(h);
    }
    tempPose('laugh', 6000);
    say(pick(LINES.hug));
  }

  /* ---------- اللعبة ---------- */
  var beanSvg = '<svg viewBox="0 0 16 16" width="52" height="52">' +
    '<rect x="4" y="3" width="8" height="10" fill="#14131a"/>' +
    '<rect x="5" y="2" width="6" height="12" fill="#3a211c"/>' +
    '<rect x="6" y="4" width="2" height="2" fill="#7a4a3a"/>' +
    '<rect x="6" y="9" width="4" height="1" fill="#14131a"/>' +
    '</svg>';

  function startGame() {
    if (sleeping) wake();
    if (gameOn) return;
    gameOn = true;
    mode = 'idle';
    mood = null;
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    if (modeTimer) { clearTimeout(modeTimer); modeTimer = null; }
    refreshPose();
    hideBubble();
    var caught = 0;
    var total = 5;
    var tip = document.createElement('div');
    tip.className = 'gameTip';
    tip.textContent = 'دوس على البُنّات';
    document.body.appendChild(tip);
    gameLayer.hidden = false;

    function spawn() {
      var b = document.createElement('div');
      b.className = 'bean';
      b.innerHTML = beanSvg;
      b.style.left = (10 + Math.random() * 78) + '%';
      b.style.top = (18 + Math.random() * 52) + '%';
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        caught += 1;
        if (b.remove) b.remove();
        if (caught >= total) { finish(true); } else { spawn(); }
      });
      gameLayer.appendChild(b);
    }

    var timeUp = setTimeout(function () { finish(false); }, 22000);

    function finish(won) {
      if (!gameOn) return;
      gameOn = false;
      clearTimeout(timeUp);
      gameLayer.hidden = true;
      gameLayer.innerHTML = '';
      if (tip.remove) tip.remove();
      say(won ? LINES.gameDone : LINES.gameTime);
    }

    spawn();
  }

  /* ---------- الخلفية ---------- */
  function applyBg(url) {
    photo.style.backgroundImage = 'url("' + url + '")';
    document.body.classList.add('hasPhoto');
    bgClear.hidden = false;
  }

  function clearBg() {
    photo.style.backgroundImage = '';
    document.body.classList.remove('hasPhoto');
    bgClear.hidden = true;
    store(KEY_BG, '');
    say(LINES.bgOff);
  }

  function shrink(file, cb) {
    var url, img;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    img = new Image();
    img.onload = function () {
      var max = 1600, w = img.width, h = img.height, k, c, cx;
      if (Math.max(w, h) > max) { k = max / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
      c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      cx = c.getContext('2d');
      if (!cx) { cb(null); return; }
      cx.drawImage(img, 0, 0, w, h);
      try { URL.revokeObjectURL(url); } catch (e) {}
      cb(c.toDataURL('image/jpeg', 0.82));
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  /* ---------- الأزرار ---------- */
  function on(id, fn) {
    var el = $(id);
    if (el) el.addEventListener('click', function (ev) { ev.stopPropagation(); fn(); });
  }

  on('btnCoffee', drinkCoffee);
  on('btnTea', drinkTea);
  on('btnStudy', toggleFocus);
  on('btnMusic', toggleMusic);
  on('btnMovie', startMovie);
  on('btnHug', hug);
  on('btnGame', startGame);
  on('btnSleep', toggleSleep);

  on('bgBtn', function () { if (bgInput) bgInput.click(); });
  on('bgClear', clearBg);

  if (bgInput) {
    bgInput.addEventListener('change', function () {
      var file = bgInput.files && bgInput.files[0];
      if (!file) return;
      shrink(file, function (dataUrl) {
        if (!dataUrl) { say(LINES.bgFail); return; }
        applyBg(dataUrl);
        if (!store(KEY_BG, dataUrl)) { say(LINES.bgRemember); } else { say(pick(LINES.bgOk)); }
      });
      try { bgInput.value = ''; } catch (e) {}
    });
  }

  if (petWrap) {
    petWrap.addEventListener('click', function () {
      if (sleeping) { wake(); return; }
      if (gameOn) return;
      tempPose('laugh', 1800);
      say(pick(LINES.poke), null, 5000);
    });
  }

  /* ---------- الدايرة ---------- */
  setInterval(function () {
    if (sleeping || gameOn) return;
    if (current !== 'idle') return;
    setPose('blink');
    setTimeout(function () { if (current === 'blink') setPose('idle'); }, 140);
  }, 4200);

  setInterval(chatter, 12000);

  setInterval(function () {
    if (sleeping || gameOn || mode !== 'idle') return;
    if (!bubble.hidden) return;
    say(LINES.checkin, [
      { label: 'أكلت', act: function () { say(LINES.ate); } },
      { label: 'لسه', act: function () { say(LINES.notAte); } }
    ], 20000);
  }, 150000);

  /* ---------- البداية ---------- */
  var savedBg = load(KEY_BG);
  if (savedBg) applyBg(savedBg);

  refreshPose();
  say(LINES.greet, [{ label: 'تمام', act: hideBubble }], 12000);
})();
