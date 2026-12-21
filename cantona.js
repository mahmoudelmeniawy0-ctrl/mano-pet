/* cantona - the little pixel doctor who lives on the shelf */
(function () {
  'use strict';

  var ART = {
    idle:   'cantona-base.png',
    blink:  'cantona-base.png',
    coat:   'cantona-coat.png',
    syringe:'cantona-syringe.png',
    diaa:   'cantona-diaa.png',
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
      gameLayer = $('gameLayer'), stage = $('stage'), djLights = $('djLights'),
      booth = $('booth'), petBounce = $('petBounce'), eqBox = $('eq'), djExit = $('djExit'),
      djMic = $('djMic'), wardrobe = $('wardrobe'), wardrobeBtn = $('wardrobeBtn'),
      wardrobeClose = $('wardrobeClose'), wardrobePreviewImg = $('wardrobePreviewImg'),
      outfitGrid = $('outfitGrid'), outfitAdd = $('outfitAdd'), outfitInput = $('outfitInput'),
      btnSyringe = $('btnSyringe');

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
    djStart: 'الدي جي جاهز. شغّل أغانيك من أبل ميوزيك وأنا هولّع الأنوار.',
    djMicOn: 'المايك شغال. الأنوار بقت على إيقاع أغانيك.',
    djMicOff: 'قفلت المايك. الأنوار ماشية على ١٢٠ ومش واقفة.',
    djStop: 'قفلت الأنوار. رجعتلك.',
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
    bgRemember: 'الخلفية اتظبطت، بس مش هفتكرها بعد ما تقفل.',
    wardrobeOpen: 'الدولاب. اختار اللي يعجبك.',
    wardrobeWear: [
      'اللوك ده؟ تمام. جامد بصراحة.',
      'ماشي، لبست ده. إحساس مختلف.',
      'أنا شكلي في ده حلو. قول رأيك.',
      'خلاص، ده اللبس الجديد.'
    ],
    wardrobeBase: 'رجعت للبس الأصلي. برضه أحلى.',
    wardrobeAdd: 'ضفت اللبس، ودسيته عليك على طول.',
    wardrobeFull: 'الدولاب اتملى. امسح لبس قديم الأول.',
    wardrobeFail: 'الصورة دي مش طالعة. جرّب صورة تانية بخلفية شفافة.',
    syringe: [
      'يلا لف ونزل لباسك',
      'هي مالها كبرت ليه كدا!',
      'مش هتحس بيها',
      'عايزها في العضل ولا في النص؟'
    ],
    diaa: [
      'حبيب دين امي',
      'مفيش راجل بينزل استيفا',
      'معنديش عيادة انا بقعد على القهوة',
      'الأرض شبه الفطيرة',
      'انا نازل الدنيا عايش ساعتين محدش يصدع دماغي',
      'لو اكلت فراخ هحط الدبوس في طيرك'
    ]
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
  var KEY_OUTFITS = 'cantona.outfits.v1';
  var KEY_WORN = 'cantona.worn.v1';
  var OUTFIT_H = 340;

  var coffee = parseInt(load(KEY_COFFEE) || '0', 10) || 0;
  var mode = 'idle';        // idle | study | music | movie
  var mood = null;          // laugh | cry | angry
  var sleeping = false;
  var gameOn = false;
  var current = 'idle', currentSrc = '';
  var outfits = [], worn = 'base', wornSprite = null;
  var PRESETS = [
    { id: 'coat', name: 'بالطو', src: 'cantona-coat.png' },
    { id: 'diaa', name: 'ضياء العوضي', src: 'cantona-diaa.png' }
  ];
  var actionSprite = null, actionTimer = null, lastPick = {}, diaaIdx = 0, diaaAudio = null;
  var poseTimer = null, lineTimer = null, moodTimer = null, modeTimer = null;
  var focusTick = null, focusLeft = 0, midSaid = false;

  coffeeCount.textContent = coffee;

  /* ---------- الصور ---------- */
  function findOutfit(id) {
    var i;
    for (i = 0; i < PRESETS.length; i++) { if (PRESETS[i].id === id) return PRESETS[i]; }
    for (i = 0; i < outfits.length; i++) { if (outfits[i].id === id) return outfits[i]; }
    return null;
  }

  function outfitSrc(o) { return o ? (o.data || o.src) : null; }

  function pickLine(list, key) {
    if (!list || !list.length) return '';
    if (list.length === 1) return list[0];
    var i = Math.floor(Math.random() * list.length), n;
    for (n = 0; n < 8 && i === lastPick[key]; n++) { i = Math.floor(Math.random() * list.length); }
    lastPick[key] = i;
    return list[i];
  }

  function srcFor(name) {
    if (actionSprite) return actionSprite;
    if (wornSprite && (name === 'idle' || name === 'blink' ||
        (name === 'laugh' && mode === 'idle' && !sleeping && !djOn))) return wornSprite;
    return ART[name] || ART.idle;
  }

  function setPose(name) {
    if (!ART[name]) return;
    var src = srcFor(name);
    if (name === current && src === currentSrc) return;
    current = name;
    currentSrc = src;
    pet.src = src;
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
    if (djOn) exitDj();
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
    if (djOn) exitDj();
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

  /* ---------- الأغاني: وضع الدي جي ---------- */
  function moodStep(first) {
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    var wait = first ? 3200 : 4600 + Math.random() * 4200;
    moodTimer = setTimeout(function () {
      moodTimer = null;
      if (!djOn || sleeping) return;
      mood = pick(['laugh', 'cry', 'angry']);
      setPose(mood);
      say(pick(LINES.moods[mood]), null, 6500);
      moodStep(false);
    }, wait);
  }

  var djOn = false, djCtx = null, djAc = null, djStream = null, djAnalyser = null,
      djData = null, djRaf = 0, djKick = 0, djLastBeat = 0, djAvg = 0.02, djSilent = true,
      djW = 0, djH = 0, djDpr = 1, micOn = false, eqBars = [];

  var BEAMS = [
    { x: 0.08, col: '#ff3b6b', ph: 0.0, dir: 1 },
    { x: 0.24, col: '#3bd1ff', ph: 1.1, dir: -1 },
    { x: 0.40, col: '#ffd166', ph: 2.2, dir: 1 },
    { x: 0.56, col: '#8b5cf6', ph: 3.1, dir: -1 },
    { x: 0.72, col: '#39e08a', ph: 4.0, dir: 1 },
    { x: 0.88, col: '#ff8a3b', ph: 5.2, dir: -1 }
  ];

  if (eqBox) { eqBars = [].slice.call(eqBox.children); }

  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a.toFixed(3) + ')';
  }

  function nowMs() {
    return (window.performance && window.performance.now) ? window.performance.now() : Date.now();
  }

  function sizeBooth() {
    if (!pet || !petWrap) return;
    var r = pet.getBoundingClientRect();
    if (!r.height) return;
    var bh = Math.round(r.height * 0.42);
    var bw = Math.round(Math.min(r.height * 1.4, Math.max(150, djW * 0.9)));
    petWrap.style.setProperty('--boothH', bh + 'px');
    petWrap.style.setProperty('--boothW', bw + 'px');
  }

  function sizeDj() {
    if (!stage || !djLights) return;
    var r = stage.getBoundingClientRect();
    djW = Math.max(1, Math.round(r.width));
    djH = Math.max(1, Math.round(r.height));
    djDpr = Math.min(2, window.devicePixelRatio || 1);
    djLights.width = Math.round(djW * djDpr);
    djLights.height = Math.round(djH * djDpr);
    djCtx = djLights.getContext('2d');
    if (djCtx) { djCtx.setTransform(djDpr, 0, 0, djDpr, 0, 0); }
    sizeBooth();
  }

  function eqJump() {
    for (var i = 0; i < eqBars.length; i++) {
      eqBars[i].style.transform = 'scaleY(' + (0.16 + Math.random() * 0.84).toFixed(2) + ')';
    }
  }

  function doBeat(power) {
    var t = nowMs();
    if (t - djLastBeat < 200) return;
    djLastBeat = t;
    djKick = Math.min(1, 0.62 + (power || 0));
    eqJump();
  }

  function drawDj(t) {
    if (!djCtx) return;
    var w = djW, h = djH, cx = djCtx, i, b, ang, ax, ay, len, half, spread, bx, by, g, a, px, py;
    cx.setTransform(djDpr, 0, 0, djDpr, 0, 0);
    cx.clearRect(0, 0, w, h);
    cx.globalCompositeOperation = 'lighter';

    g = cx.createRadialGradient(w * 0.5, h, 0, w * 0.5, h, Math.max(w, h) * 0.85);
    g.addColorStop(0, 'rgba(126,86,255,' + (0.16 + djKick * 0.26).toFixed(3) + ')');
    g.addColorStop(1, 'rgba(126,86,255,0)');
    cx.fillStyle = g;
    cx.fillRect(0, 0, w, h);

    for (i = 0; i < BEAMS.length; i++) {
      b = BEAMS[i];
      ang = Math.sin(t * 0.0011 + b.ph) * 0.5 * b.dir;
      ax = w * b.x; ay = -6;
      len = h * 1.25;
      half = 0.045 + 0.03 * (0.5 + 0.5 * Math.sin(t * 0.0019 + b.ph * 1.6));
      spread = len * Math.tan(half);
      bx = ax + Math.sin(ang) * len;
      by = ay + Math.cos(ang) * len;
      a = 0.3 + djKick * 0.42;
      g = cx.createLinearGradient(ax, ay, bx, by);
      g.addColorStop(0, hexA(b.col, a));
      g.addColorStop(0.5, hexA(b.col, a * 0.38));
      g.addColorStop(1, hexA(b.col, 0));
      cx.fillStyle = g;
      cx.beginPath();
      cx.moveTo(ax, ay);
      cx.lineTo(bx - spread, by);
      cx.lineTo(bx + spread, by);
      cx.closePath();
      cx.fill();

      cx.fillStyle = hexA(b.col, Math.min(0.9, a * 0.85));
      cx.beginPath();
      cx.moveTo(ax, ay);
      cx.lineTo(bx - spread * 0.3, by);
      cx.lineTo(bx + spread * 0.3, by);
      cx.closePath();
      cx.fill();

      cx.fillStyle = hexA(b.col, 0.9);
      cx.beginPath();
      cx.arc(ax, 4, 5 + djKick * 8, 0, Math.PI * 2);
      cx.fill();
    }

    // two fast lasers
    for (i = 0; i < 2; i++) {
      var la = Math.sin(t * 0.0034 + i * 2.1) * 0.9;
      var lx = w * (0.28 + i * 0.44);
      cx.strokeStyle = hexA(i ? '#7df9ff' : '#ff7bd5', 0.45 + djKick * 0.45);
      cx.lineWidth = 2;
      cx.beginPath();
      cx.moveTo(lx, 0);
      cx.lineTo(lx + Math.sin(la) * h * 1.1, Math.cos(la) * h * 1.1);
      cx.stroke();
    }

    for (i = 0; i < 3; i++) {
      px = w * (0.2 + i * 0.3); py = h - 6;
      g = cx.createRadialGradient(px, py, 0, px, py, w * 0.24);
      g.addColorStop(0, hexA(BEAMS[i * 2].col, 0.14 + djKick * 0.2));
      g.addColorStop(1, hexA(BEAMS[i * 2].col, 0));
      cx.fillStyle = g;
      cx.fillRect(0, h - h * 0.28, w, h * 0.28);
    }

    if (djKick > 0.02) {
      cx.fillStyle = 'rgba(255,255,255,' + (djKick * 0.16).toFixed(3) + ')';
      cx.fillRect(0, 0, w, h);
    }
    cx.globalCompositeOperation = 'source-over';
  }

  function djFrame(t) {
    if (!djOn) { djRaf = 0; return; }
    var energy = 0, i, v, sum = 0, n;
    if (djAnalyser && djData) {
      djAnalyser.getByteTimeDomainData(djData);
      n = djData.length;
      for (i = 0; i < n; i += 2) { v = (djData[i] - 128) / 128; sum += v * v; }
      energy = Math.sqrt(sum / (n / 2));
      djAvg = djAvg * 0.9 + energy * 0.1;
      if (energy > Math.max(0.02, djAvg * 1.45)) doBeat(energy * 6);
      djSilent = energy < 0.006;
    } else {
      djSilent = true;
    }
    if (djSilent && (t - djLastBeat) > 470) doBeat(0.32);
    djKick *= 0.87;
    if (djKick < 0.004) djKick = 0;
    drawDj(t);
    if (petBounce) {
      petBounce.style.transform = djKick ?
        'translateY(' + (-7 * djKick).toFixed(2) + 'px) scaleY(' + (1 + 0.03 * djKick).toFixed(3) + ')' : '';
    }
    djRaf = requestAnimationFrame(djFrame);
  }

  function stopStream(stream) {
    try { stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (e) {}
  }

  function djNoMic() {
    micOn = false;
    djAnalyser = null; djData = null; djSilent = true;
    if (djMic) { djMic.classList.remove('on'); djMic.textContent = '🎤 الإيقاع'; }
    if (djOn) say(LINES.djMicOff, null, 7000);
  }

  function startDjAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (AC && !djAc) { try { djAc = new AC(); } catch (e) { djAc = null; } }
    if (djAc && djAc.resume) { try { djAc.resume(); } catch (e) {} }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { djNoMic(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true, video: false }).then(function (stream) {
      if (!djOn) { stopStream(stream); return; }
      djStream = stream;
      try {
        if (!djAc) { djAc = new (window.AudioContext || window.webkitAudioContext)(); }
        var src = djAc.createMediaStreamSource(stream);
        djAnalyser = djAc.createAnalyser();
        djAnalyser.fftSize = 1024;
        djAnalyser.smoothingTimeConstant = 0.4;
        src.connect(djAnalyser);
        djData = new Uint8Array(djAnalyser.fftSize);
        djSilent = true;
        micOn = true;
        if (djMic) { djMic.classList.add('on'); djMic.textContent = '🎤 شغال'; }
        say(LINES.djMicOn, null, 6000);
      } catch (e) { djNoMic(); }
    }).catch(function () { djNoMic(); });
  }

  function stopDjAudio() {
    if (djStream) { stopStream(djStream); djStream = null; }
    djAnalyser = null; djData = null;
    micOn = false;
    if (djMic) { djMic.classList.remove('on'); djMic.textContent = '🎤 الإيقاع'; }
    if (djAc) { try { djAc.close(); } catch (e) {} djAc = null; }
  }

  function toggleDjMic() {
    if (!djOn) return;
    if (micOn) { stopDjAudio(); say(LINES.djMicOff, null, 6000); }
    else { say('بستأذنك على المايك. الأنوار هتمشي على إيقاع أغانيك.', null, 5000); startDjAudio(); }
  }

  function enterDj() {
    if (sleeping) wake();
    if (djOn) return;
    djOn = true;
    mode = 'music';
    mood = null;
    if (focusTick) { clearInterval(focusTick); focusTick = null; focusChip.hidden = true; markOn('btnStudy', false); }
    if (modeTimer) { clearTimeout(modeTimer); modeTimer = null; }
    document.body.classList.add('dj');
    if (booth) booth.hidden = false;
    if (djLights) djLights.hidden = false;
    if (djExit) djExit.hidden = false;
    if (djMic) djMic.hidden = false;
    markOn('btnMusic', true);
    setPose('music');
    djLastBeat = 0; djKick = 0; djAvg = 0.02;
    sizeDj();
    if (!djRaf) djRaf = requestAnimationFrame(djFrame);
    say(LINES.djStart, [
      { label: '🎤 على الإيقاع', act: toggleDjMic },
      { label: 'قفل الدي جي', act: exitDj }
    ], 12000);
    moodStep(true);
  }

  function exitDj() {
    if (!djOn) return;
    djOn = false;
    mode = 'idle';
    mood = null;
    document.body.classList.remove('dj');
    if (booth) booth.hidden = true;
    if (djLights) djLights.hidden = true;
    if (djExit) djExit.hidden = true;
    if (djMic) djMic.hidden = true;
    if (petBounce) petBounce.style.transform = '';
    if (djRaf) { cancelAnimationFrame(djRaf); djRaf = 0; }
    if (djCtx && djLights) { djCtx.setTransform(1, 0, 0, 1, 0, 0); djCtx.clearRect(0, 0, djLights.width, djLights.height); }
    stopDjAudio();
    markOn('btnMusic', false);
    if (moodTimer) { clearTimeout(moodTimer); moodTimer = null; }
    refreshPose();
    say(LINES.djStop);
  }

  function toggleDj() {
    if (djOn) { exitDj(); } else { enterDj(); }
  }

  /* ---------- الفيلم ---------- */
  function startMovie() {
    if (sleeping) wake();
    if (djOn) exitDj();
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
    if (djOn) exitDj();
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

  /* ---------- الدولاب ---------- */
  function loadOutfits() {
    try { outfits = JSON.parse(load(KEY_OUTFITS) || '[]') || []; } catch (e) { outfits = []; }
    if (!(outfits instanceof Array)) outfits = [];
    outfits = outfits.filter(function (o) { return o && o.id && o.data; });
    var w = load(KEY_WORN) || 'base';
    worn = (w !== 'base' && findOutfit(w)) ? w : 'base';
    applyWorn();
  }

  function applyWorn() {
    var o = worn === 'base' ? null : findOutfit(worn);
    wornSprite = outfitSrc(o);
    currentSrc = '';
    if (btnSyringe) { btnSyringe.hidden = (worn !== 'coat'); }
    refreshPose();
  }

  function saveOutfits() {
    return store(KEY_OUTFITS, JSON.stringify(outfits));
  }

  function renderWardrobe() {
    if (!outfitGrid) return;
    outfitGrid.innerHTML = '';
    var base = document.createElement('div');
    base.className = 'outfit' + (worn === 'base' ? ' on' : '');
    var bim = document.createElement('img');
    bim.src = ART.idle;
    bim.alt = '';
    var bsp = document.createElement('span');
    bsp.textContent = 'اللبس الأساسي';
    base.appendChild(bim);
    base.appendChild(bsp);
    base.addEventListener('click', function (ev) { ev.stopPropagation(); wearOutfit('base'); });
    outfitGrid.appendChild(base);

    PRESETS.forEach(function (o) {
      var pcard = document.createElement('div');
      pcard.className = 'outfit' + (worn === o.id ? ' on' : '');
      var pim = document.createElement('img');
      pim.src = o.src;
      pim.alt = '';
      var psp = document.createElement('span');
      psp.textContent = o.name;
      pcard.appendChild(pim);
      pcard.appendChild(psp);
      pcard.addEventListener('click', function (ev) { ev.stopPropagation(); wearOutfit(o.id); });
      outfitGrid.appendChild(pcard);
    });

    outfits.forEach(function (o) {
      var card = document.createElement('div');
      card.className = 'outfit' + (worn === o.id ? ' on' : '');
      var im = document.createElement('img');
      im.src = o.data;
      im.alt = '';
      var sp = document.createElement('span');
      sp.textContent = o.name || 'لبس';
      var del = document.createElement('button');
      del.className = 'outfitDel';
      del.textContent = '\u00d7';
      del.setAttribute('aria-label', 'امسح اللبس');
      del.addEventListener('click', function (ev) { ev.stopPropagation(); deleteOutfit(o.id); });
      card.appendChild(del);
      card.appendChild(im);
      card.appendChild(sp);
      card.addEventListener('click', function (ev) { ev.stopPropagation(); wearOutfit(o.id); });
      outfitGrid.appendChild(card);
    });

    if (wardrobePreviewImg) {
      var cur = worn === 'base' ? null : findOutfit(worn);
      wardrobePreviewImg.src = outfitSrc(cur) || ART.idle;
    }
  }

  function playDiaa() {
    try {
      if (!diaaAudio) { diaaAudio = new Audio('diaa.mp3'); diaaAudio.preload = 'auto'; }
      try { diaaAudio.currentTime = 0; } catch (e) {}
      var pr = diaaAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function diaaSay(advance) {
    var list = LINES.diaa;
    say(list[diaaIdx % list.length], null, 9000);
    if (advance) { diaaIdx = (diaaIdx + 1) % list.length; }
  }

  function wearOutfit(id) {
    if (id !== 'base' && !findOutfit(id)) return;
    if (id === worn) { say('ده اللي لابس أهو.', null, 4000); return; }
    worn = id;
    store(KEY_WORN, worn);
    applyWorn();
    renderWardrobe();
    if (id === 'diaa') {
      diaaIdx = 0;
      playDiaa();
      diaaSay(true);
      return;
    }
    if (id === 'coat') { say('البالطو. دكتور ابن دكتور. جرب زرار الحقنة.', null, 6000); return; }
    say(id === 'base' ? LINES.wardrobeBase : pick(LINES.wardrobeWear), null, 5000);
  }

  function showAction(src, ms) {
    actionSprite = src;
    currentSrc = '';
    refreshPose();
    if (actionTimer) { clearTimeout(actionTimer); }
    actionTimer = setTimeout(function () {
      actionTimer = null;
      actionSprite = null;
      currentSrc = '';
      refreshPose();
    }, ms || 6000);
  }

  function syringe() {
    if (worn !== 'coat') return;
    if (sleeping) { wake(); }
    showAction(ART.syringe, 6000);
    say(pickLine(LINES.syringe, 'syringe'), null, 6000);
  }

  function deleteOutfit(id) {
    outfits = outfits.filter(function (o) { return o.id !== id; });
    saveOutfits();
    if (worn === id) { worn = 'base'; store(KEY_WORN, 'base'); applyWorn(); }
    renderWardrobe();
  }

  function openWardrobe() {
    if (!wardrobe) return;
    wardrobe.hidden = false;
    renderWardrobe();
    say(LINES.wardrobeOpen, null, 5000);
  }

  function closeWardrobe() { if (wardrobe) { wardrobe.hidden = true; } }

  function keyOut(data, w, h) {
    var i, k, x, y, p, a, trans = 0, total = w * h;
    for (i = 3; i < data.length; i += 4) { if (data[i] < 250) trans++; }
    if (trans > total * 0.02) return false;

    var sr = 0, sg = 0, sb = 0, n = 0;
    var minR = 255, maxR = 0, minG = 255, maxG = 0, minB = 255, maxB = 0;
    function sample(xx, yy) {
      var kk = (yy * w + xx) * 4;
      sr += data[kk]; sg += data[kk + 1]; sb += data[kk + 2]; n++;
      if (data[kk] < minR) minR = data[kk];
      if (data[kk] > maxR) maxR = data[kk];
      if (data[kk + 1] < minG) minG = data[kk + 1];
      if (data[kk + 1] > maxG) maxG = data[kk + 1];
      if (data[kk + 2] < minB) minB = data[kk + 2];
      if (data[kk + 2] > maxB) maxB = data[kk + 2];
    }
    for (x = 0; x < w; x++) { sample(x, 0); sample(x, h - 1); }
    for (y = 0; y < h; y++) { sample(0, y); sample(w - 1, y); }
    var br = sr / n, bg = sg / n, bb = sb / n;
    var spread = Math.max(maxR - minR, maxG - minG, maxB - minB);
    if (spread > 90) return false;

    var tol = Math.max(45, spread * 1.2), tol2 = tol * tol;
    var seen = new Uint8Array(total), stack = [];
    function push(xx, yy) {
      if (xx < 0 || yy < 0 || xx >= w || yy >= h) return;
      var pp = yy * w + xx;
      if (seen[pp]) return;
      seen[pp] = 1;
      stack.push(pp);
    }
    for (x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
    for (y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
    while (stack.length) {
      p = stack.pop(); k = p * 4;
      var dr = data[k] - br, dg = data[k + 1] - bg, db = data[k + 2] - bb;
      if (dr * dr + dg * dg + db * db > tol2) continue;
      data[k + 3] = 0;
      var px = p % w, py = (p - px) / w;
      push(px + 1, py); push(px - 1, py); push(px, py + 1); push(px, py - 1);
    }

    var tolF = tol * 1.6, tolF2 = tolF * tolF;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        p = y * w + x; k = p * 4;
        if (data[k + 3] === 0) continue;
        var edge = (x > 0 && data[(p - 1) * 4 + 3] === 0) ||
                   (x < w - 1 && data[(p + 1) * 4 + 3] === 0) ||
                   (y > 0 && data[(p - w) * 4 + 3] === 0) ||
                   (y < h - 1 && data[(p + w) * 4 + 3] === 0);
        if (!edge) continue;
        var er = data[k] - br, eg = data[k + 1] - bg, eb = data[k + 2] - bb;
        if (er * er + eg * eg + eb * eb < tolF2) data[k + 3] = 0;
      }
    }
    return true;
  }

  function prepOutfit(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height;
        if (Math.max(w, h) > 1600) {
          var k = 1600 / Math.max(w, h);
          w = Math.round(w * k); h = Math.round(h * k);
        }
        var c = document.createElement('canvas');
        c.width = w; c.height = h;
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.imageSmoothingEnabled = false;
        x.drawImage(img, 0, 0, w, h);
        var imgData = x.getImageData(0, 0, w, h);
        keyOut(imgData.data, w, h);
        x.putImageData(imgData, 0, 0);
        var d = imgData.data;
        var minX = w, minY = h, maxX = -1, maxY = -1, xx, yy, a;
        for (yy = 0; yy < h; yy++) {
          for (xx = 0; xx < w; xx++) {
            a = d[(yy * w + xx) * 4 + 3];
            if (a > 16) {
              if (xx < minX) minX = xx;
              if (xx > maxX) maxX = xx;
              if (yy < minY) minY = yy;
              if (yy > maxY) maxY = yy;
            }
          }
        }
        if (maxX < 0) { cb(null); return; }
        var bw = maxX - minX + 1, bh = maxY - minY + 1;
        var ow = Math.max(1, Math.round(bw * (OUTFIT_H / bh)));
        var oc = document.createElement('canvas');
        oc.width = ow; oc.height = OUTFIT_H;
        var ox = oc.getContext('2d');
        if (!ox) { cb(null); return; }
        ox.imageSmoothingEnabled = false;
        ox.drawImage(c, minX, minY, bw, bh, 0, 0, ow, OUTFIT_H);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(oc.toDataURL('image/png'));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  function addOutfitFile(file) {
    if (!file) return;
    if (outfits.length >= 8) { say(LINES.wardrobeFull); return; }
    prepOutfit(file, function (data) {
      if (!data) { say(LINES.wardrobeFail); return; }
      var o = { id: 'o' + Date.now().toString(36), name: 'لبس ' + (outfits.length + 1), data: data };
      outfits.push(o);
      var saved = saveOutfits();
      worn = o.id;
      store(KEY_WORN, worn);
      applyWorn();
      renderWardrobe();
      say(saved ? LINES.wardrobeAdd : LINES.wardrobeFail, null, 6000);
    });
  }

  /* ---------- الأزرار ---------- */
  function on(id, fn) {
    var el = $(id);
    if (el) el.addEventListener('click', function (ev) { ev.stopPropagation(); fn(); });
  }

  on('btnCoffee', drinkCoffee);
  on('btnTea', drinkTea);
  on('btnStudy', toggleFocus);
  on('btnMusic', toggleDj);
  on('btnMovie', startMovie);
  on('btnHug', hug);
  on('btnGame', startGame);
  on('btnSleep', toggleSleep);

  on('bgBtn', function () { if (bgInput) bgInput.click(); });
  on('bgClear', clearBg);
on('djExit', exitDj);
on('djMic', toggleDjMic);
on('wardrobeBtn', openWardrobe);
on('wardrobeClose', closeWardrobe);
on('outfitAdd', function () { if (outfitInput) outfitInput.click(); });
on('btnSyringe', syringe);

  if (wardrobe) {
    wardrobe.addEventListener('click', function (ev) {
      if (ev.target === wardrobe) { closeWardrobe(); }
    });
  }

  if (outfitInput) {
    outfitInput.addEventListener('change', function () {
      var f = outfitInput.files && outfitInput.files[0];
      addOutfitFile(f);
      try { outfitInput.value = ''; } catch (e) {}
    });
  }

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
      if (djOn) { exitDj(); return; }
      if (worn === 'diaa') { diaaSay(true); return; }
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

  window.addEventListener('resize', function () { if (djOn) sizeDj(); });
  window.addEventListener('orientationchange', function () { if (djOn) setTimeout(sizeDj, 350); });

  /* ---------- البداية ---------- */
  var savedBg = load(KEY_BG);
  if (savedBg) applyBg(savedBg);

  loadOutfits();
  refreshPose();
  say(LINES.greet, [{ label: 'تمام', act: hideBubble }], 12000);
})();
