/* cantona - the little pixel doctor who lives on the shelf */
(function () {
  'use strict';

  var ART = {
    idle:   'cantona-base.png',
    blink:  'cantona-base.png',
    coat:   'cantona-coat.png',
    syringe:'cantona-syringe.png',
    diaa:   'diaa.png',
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
  var OUTFIT_H = 340;
  var pal = $('pal'), sectionBar = $('sectionBar'), peopleChip = $('peopleChip'),
      people = $('people'), peopleGrid = $('peopleGrid'),
      settingsBtn = $('settingsBtn'), editor = $('editor'), editorTabs = $('editorTabs'),
      editorBody = $('editorBody'), editorClose = $('editorClose'),
      markTitle = $('markTitle'), markTag = $('markTag');
  var KEY_SET = 'cantona.set.v2';

  /* ---------- التخزين: الصور والأصوات في IndexedDB، والإعدادات الصغيرة في localStorage ---------- */
  var DB = (function () {
    var openP = null;
    function open() {
      if (openP) return openP;
      openP = new Promise(function (res, rej) {
        var req;
        try { req = indexedDB.open('cantona', 1); } catch (e) { rej(e); return; }
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains('assets')) { db.createObjectStore('assets'); }
        };
        req.onsuccess = function () { res(req.result); };
        req.onerror = function () { rej(req.error); };
      });
      return openP;
    }
    function store(mode) {
      return open().then(function (db) { return db.transaction('assets', mode).objectStore('assets'); });
    }
    return {
      put: function (k, v) {
        return store('readwrite').then(function (st) {
          return new Promise(function (res) {
            var r = st.put(v, k);
            r.onsuccess = function () { res(true); };
            r.onerror = function () { res(false); };
          });
        }).catch(function () { return false; });
      },
      get: function (k) {
        return store('readonly').then(function (st) {
          return new Promise(function (res) {
            var r = st.get(k);
            r.onsuccess = function () { res(r.result || null); };
            r.onerror = function () { res(null); };
          });
        }).catch(function () { return null; });
      },
      del: function (k) {
        return store('readwrite').then(function (st) {
          return new Promise(function (res) {
            var r = st.delete(k);
            r.onsuccess = function () { res(true); };
            r.onerror = function () { res(false); };
          });
        }).catch(function () { return false; });
      },
      keys: function () {
        return store('readonly').then(function (st) {
          return new Promise(function (res) {
            var r = st.getAllKeys();
            r.onsuccess = function () { res(r.result || []); };
            r.onerror = function () { res([]); };
          });
        }).catch(function () { return []; });
      }
    };
  })();

  var ASSETS = {}, ASSET_KIND = {};

  function assetUrl(key) { return key ? (ASSETS[key] || '') : ''; }
  function newKey() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

  function putImage(dataUrl) {
    var key = newKey();
    ASSETS[key] = dataUrl;
    ASSET_KIND[key] = 'img';
    DB.put(key, { kind: 'img', data: dataUrl });
    return key;
  }

  function putAudio(blob) {
    var key = newKey();
    try { ASSETS[key] = URL.createObjectURL(blob); } catch (e) { ASSETS[key] = ''; }
    ASSET_KIND[key] = 'audio';
    DB.put(key, { kind: 'audio', data: blob });
    return key;
  }

  function dropAsset(key) {
    if (!key) return;
    if (ASSET_KIND[key] === 'audio' && ASSETS[key]) { try { URL.revokeObjectURL(ASSETS[key]); } catch (e) {} }
    delete ASSETS[key];
    delete ASSET_KIND[key];
    DB.del(key);
  }

  var SECTION_NAMES = { main: 'معايا', friends: 'الأصدقاء', soft: 'الحتة الطرية' };

  var DIAA_LINES = [
    'حبيب دين امي',
    'مفيش راجل بينزل استيفا',
    'معنديش عيادة انا بقعد على القهوة',
    'الأرض شبه الفطيرة',
    'انا نازل الدنيا عايش ساعتين محدش يصدع دماغي',
    'لو اكلت فراخ هحط الدبوس في طيرك'
  ];

  function diaaCharacter() {
    return {
      id: 'diaa', name: 'ضياء العوضي',
      img: null, imgSrc: 'diaa.png',
      sound: null, soundSrc: 'diaa.mp3',
      lines: DIAA_LINES.slice(),
      bg: null, solo: true, builtin: true, outfits: []
    };
  }

  function freshSettings() {
    return {
      v: 2,
      design: { title: 'cantona', tagline: 'future doctor with F grades', wallA: '#3e9a92', wallB: '#1f5f5a', accent: '#f0a04b', bgKey: null },
      sections: {
        main: { characters: [diaaCharacter()], outfits: [] },
        friends: { characters: [], outfits: [] },
        soft: { characters: [], outfits: [] }
      },
      active: 'main',
      cur: { main: null, friends: null, soft: null },
      worn: { main: 'base', friends: 'base', soft: 'base' }
    };
  }

  var S = freshSettings();

  var coffee = parseInt(load(KEY_COFFEE) || '0', 10) || 0;
  var mode = 'idle';        // idle | study | music | movie
  var mood = null;          // laugh | cry | angry
  var sleeping = false;
  var gameOn = false;
  var current = 'idle', currentSrc = '';
  var wornSprite = null;
  var BUILTIN_OUTFITS = [
    { id: 'coat', name: 'بالطو', src: 'cantona-coat.png' },
    { id: 'galabeyaWhite', name: 'الجلابية البيضا', src: 'galabeya-white-stand.png' },
    { id: 'galabeyaBlack', name: 'الجلابية السودا', src: 'galabeya-black-stand.png' }
  ];
  var actionSprite = null, actionTimer = null, lastPick = {}, charIdx = {}, charAudio = null;
  var poseTimer = null, lineTimer = null, moodTimer = null, modeTimer = null;
  var focusTick = null, focusLeft = 0, midSaid = false;

  coffeeCount.textContent = coffee;

  /* ---------- الصور ---------- */
  function pickLine(list, key) {
    if (!list || !list.length) return '';
    if (list.length === 1) return list[0];
    var i = Math.floor(Math.random() * list.length), n;
    for (n = 0; n < 8 && i === lastPick[key]; n++) { i = Math.floor(Math.random() * list.length); }
    lastPick[key] = i;
    return list[i];
  }

  function srcFor(name) {
    if (praySprite) return praySprite;
    if (actionSprite) return actionSprite;
    var c = activeChar();
    if (c && c.solo) { return charSprite() || ART.idle; }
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
    if (S.design.bgKey) { dropAsset(S.design.bgKey); S.design.bgKey = null; }
    saveSettings();
    applySceneBg();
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

  /* ---------- الدولاب والشخصيات ---------- */
  function activeSection() { return S.sections[S.active] || S.sections.main; }

  function findChar(id) {
    if (!id) return null;
    var list = activeSection().characters, i;
    for (i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
  }

  function activeChar() { return findChar(S.cur[S.active]); }

  function wornId() { return S.worn[S.active] || 'base'; }

  function outfitList() {
    var c = activeChar();
    if (c) { if (!c.outfits) c.outfits = []; return c.outfits; }
    return activeSection().outfits;
  }

  function findOutfit(id) {
    var i, list;
    if (!id || id === 'base') return null;
    if (!activeChar()) {
      for (i = 0; i < BUILTIN_OUTFITS.length; i++) { if (BUILTIN_OUTFITS[i].id === id) return BUILTIN_OUTFITS[i]; }
    }
    list = outfitList();
    for (i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
  }

  function outfitSrc(o) { return o ? (o.src || assetUrl(o.key) || '') : ''; }
  function charImg(c) { return c ? (assetUrl(c.img) || c.imgSrc || '') : ''; }
  function charSound(c) { return c ? (assetUrl(c.sound) || c.soundSrc || '') : ''; }

  function charOutfit(c) {
    var w = S.worn[S.active], list, i;
    if (!c || !w || w === 'base') return null;
    list = c.outfits || [];
    for (i = 0; i < list.length; i++) { if (list[i].id === w) return list[i]; }
    return null;
  }

  function baseSprite() { return outfitSrc(findOutfit(wornId())) || ART.idle; }

  function charSprite() {
    var c = activeChar();
    if (!c) return '';
    return outfitSrc(charOutfit(c)) || charImg(c);
  }

  function saveSettings() { return store(KEY_SET, JSON.stringify(S)); }

  /* ---------- الشاشة: مين واقف ومين لابس إيه ---------- */
  function applySceneBg() {
    var c = activeChar(), url = '';
    if (c && c.bg) { url = assetUrl(c.bg); }
    if (!url && S.design.bgKey) { url = assetUrl(S.design.bgKey); }
    if (url) {
      photo.style.backgroundImage = 'url("' + url + '")';
      document.body.classList.add('hasPhoto');
    } else {
      photo.style.backgroundImage = '';
      document.body.classList.remove('hasPhoto');
    }
    if (bgClear) { bgClear.hidden = !url; }
  }

  function applyScene() {
    var c = activeChar();
    wornSprite = c ? null : baseSprite();
    currentSrc = '';
    if (pal) {
      if (c) {
        pal.src = charSprite();
        pal.hidden = false;
        pet.hidden = !!c.solo;
        petWrap.classList.toggle('withPal', !c.solo);
      } else {
        pal.hidden = true;
        pal.removeAttribute('src');
        pet.hidden = false;
        petWrap.classList.remove('withPal');
      }
    }
    if (btnSyringe) { btnSyringe.hidden = !(c === null && wornId() === 'coat'); }
    applySceneBg();
    if (typeof catApply === 'function') { catApply(); }
    refreshPose();
  }

  /* ---------- الصوت ---------- */
  function playCharSound(c) {
    var src = charSound(c);
    if (!src) return;
    try {
      if (charAudio && charAudio.dataset && charAudio.dataset.src !== src) { charAudio.pause(); charAudio = null; }
      if (!charAudio) { charAudio = new Audio(src); charAudio.preload = 'auto'; charAudio.dataset.src = src; }
      try { charAudio.currentTime = 0; } catch (e) {}
      var pr = charAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function charLine(c, advance) {
    var list = (c && c.lines) || [];
    if (!list.length) { say(c.name + ' معندوش كلام لسه. ضيفله جمل من الإعدادات.', null, 6000); return; }
    var i = charIdx[c.id] || 0;
    say(list[i % list.length], null, 9000);
    if (advance) { charIdx[c.id] = (i + 1) % list.length; }
  }

  function charTap() {
    var c = activeChar();
    if (!c) return;
    charLine(c, true);
  }

  function selectChar(id) {
    var c = findChar(id);
    if (!c) { S.cur[S.active] = null; saveSettings(); applyScene(); renderSectionBar(); return; }
    S.cur[S.active] = c.id;
    if (wornId() !== 'base' && !charOutfit(c)) { S.worn[S.active] = 'base'; }
    charIdx[c.id] = 0;
    saveSettings();
    applyScene();
    renderSectionBar();
    playCharSound(c);
    charLine(c, true);
  }

  /* ---------- شريط الأقسام ---------- */
  function renderSectionBar() {
    if (!sectionBar) return;
    var i, b;
    for (i = 0; i < sectionBar.children.length; i++) {
      b = sectionBar.children[i];
      if (b.dataset && b.dataset.sec) { b.classList.toggle('on', b.dataset.sec === S.active); }
    }
    if (peopleChip) {
      peopleChip.textContent = 'مين معاك؟';
    }
  }

  /* ---------- قايمة الناس ---------- */
  function renderPeople() {
    if (!peopleGrid) return;
    peopleGrid.innerHTML = '';
    var list = activeSection().characters;
    var none = document.createElement('div');
    none.className = 'outfit' + (activeChar() ? '' : ' on');
    var nim = document.createElement('img');
    nim.src = ART.idle;
    nim.alt = '';
    var nsp = document.createElement('span');
    nsp.textContent = 'لوحده';
    none.appendChild(nim);
    none.appendChild(nsp);
    none.addEventListener('click', function (ev) { ev.stopPropagation(); selectChar(null); closePeople(); });
    peopleGrid.appendChild(none);

    if (S.active === 'main' && typeof catPeopleCard === 'function') {
      peopleGrid.appendChild(catPeopleCard());
    }

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'wardrobeHint';
      empty.textContent = 'مفيش حد في القسم ده لسه. ضيف من الإعدادات ⚙️.';
      peopleGrid.appendChild(empty);
      return;
    }

    list.forEach(function (c) {
      var card = document.createElement('div');
      card.className = 'outfit' + (S.cur[S.active] === c.id ? ' on' : '');
      var im = document.createElement('img');
      im.src = charImg(c);
      im.alt = '';
      var sp = document.createElement('span');
      sp.textContent = c.name || 'شخصية';
      card.appendChild(im);
      card.appendChild(sp);
      card.addEventListener('click', function (ev) {
        ev.stopPropagation();
        selectChar(c.id);
        closePeople();
      });
      peopleGrid.appendChild(card);
    });
  }

  function openPeople() {
    if (!people) return;
    people.hidden = false;
    renderPeople();
  }

  function closePeople() { if (people) { people.hidden = true; } }

  /* ---------- الدولاب ---------- */
  function renderWardrobe() {
    if (!outfitGrid) return;
    outfitGrid.innerHTML = '';
    var c = activeChar(), w = wornId(), i;

    var base = document.createElement('div');
    base.className = 'outfit' + (w === 'base' ? ' on' : '');
    var bim = document.createElement('img');
    bim.src = c ? charImg(c) : ART.idle;
    bim.alt = '';
    var bsp = document.createElement('span');
    bsp.textContent = c ? 'زي ما هو' : 'اللبس الأساسي';
    base.appendChild(bim);
    base.appendChild(bsp);
    base.addEventListener('click', function (ev) { ev.stopPropagation(); wearOutfit('base'); });
    outfitGrid.appendChild(base);

    if (!c) {
      BUILTIN_OUTFITS.forEach(function (o) {
        var pcard = document.createElement('div');
        pcard.className = 'outfit' + (w === o.id ? ' on' : '');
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
    }

    var mine = outfitList();
    for (i = 0; i < mine.length; i++) {
      (function (o) {
        var card = document.createElement('div');
        card.className = 'outfit' + (w === o.id ? ' on' : '');
        var im = document.createElement('img');
        im.src = outfitSrc(o);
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
      })(mine[i]);
    }

    if (wardrobePreviewImg) {
      wardrobePreviewImg.src = (c ? charSprite() : baseSprite()) || ART.idle;
    }
  }

  function wearOutfit(id) {
    if (id !== 'base' && !findOutfit(id)) return;
    if (id === wornId()) { say('ده اللي لابس أهو.', null, 4000); return; }
    S.worn[S.active] = id;
    saveSettings();
    applyScene();
    renderWardrobe();
    if (id === 'diaa') { return; }
    if (id === 'coat') { say('البالطو. دكتور ابن دكتور. جرب زرار الحقنة.', null, 6000); return; }
    say(id === 'base' ? LINES.wardrobeBase : pick(LINES.wardrobeWear), null, 5000);
  }

  function deleteOutfit(id) {
    var list = outfitList(), i;
    for (i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        dropAsset(list[i].key);
        list.splice(i, 1);
        break;
      }
    }
    if (wornId() === id) { S.worn[S.active] = 'base'; }
    saveSettings();
    applyScene();
    renderWardrobe();
  }

  function openWardrobe() {
    if (!wardrobe) return;
    wardrobe.hidden = false;
    renderWardrobe();
    say(LINES.wardrobeOpen, null, 5000);
  }

  function closeWardrobe() { if (wardrobe) { wardrobe.hidden = true; } }

  function addOutfitFile(file) {
    if (!file) return;
    var list = outfitList();
    if (list.length >= 8) { say(LINES.wardrobeFull); return; }
    prepOutfit(file, function (data) {
      if (!data) { say(LINES.wardrobeFail); return; }
      var o = { id: 'o' + Date.now().toString(36), name: 'لبس ' + (list.length + 1), key: putImage(data) };
      list.push(o);
      S.worn[S.active] = o.id;
      saveSettings();
      applyScene();
      renderWardrobe();
      say(LINES.wardrobeAdd, null, 6000);
    });
  }

  /* ---------- التصميم ---------- */
  function applyDesign() {
    var d = S.design || {};
    if (markTitle) { markTitle.textContent = d.title || 'cantona'; }
    if (markTag) { markTag.textContent = d.tagline || ''; }
    try { document.title = d.title || 'cantona'; } catch (e) {}
    var root = document.documentElement;
    if (root && root.style && root.style.setProperty) {
      root.style.setProperty('--wall-a', d.wallA || '#3e9a92');
      root.style.setProperty('--wall-b', d.wallB || '#1f5f5a');
      root.style.setProperty('--accent', d.accent || '#f0a04b');
    }
    applySceneBg();
  }

  /* ---------- الحقنة ---------- */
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
    if (activeChar() || wornId() !== 'coat') { return; }
    if (sleeping) { wake(); }
    showAction(ART.syringe, 6000);
    say(pickLine(LINES.syringe, 'syringe'), null, 6000);
  }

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


  /* ---------- الإعدادات: كل حاجة من جوه التطبيق ---------- */
  var editorTab = 'design', dressTarget = 'base';

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (txt != null) { n.textContent = txt; }
    return n;
  }

  function field(labelTxt, node) {
    var w = el('label', 'edField');
    w.appendChild(el('span', 'edLabel', labelTxt));
    w.appendChild(node);
    return w;
  }

  function textInput(value, placeholder) {
    var i = document.createElement('input');
    i.type = 'text';
    i.value = value || '';
    if (placeholder) { i.placeholder = placeholder; }
    return i;
  }

  function fileInput(accept) {
    var i = document.createElement('input');
    i.type = 'file';
    i.accept = accept || 'image/*';
    return i;
  }

  function button(txt, cls, fn) {
    var b = el('button', cls || 'edBtn', txt);
    b.addEventListener('click', function (ev) { ev.stopPropagation(); fn(ev); });
    return b;
  }

  function openEditor(tab) {
    if (!editor) return;
    editor.hidden = false;
    if (tab) { editorTab = tab; }
    renderEditor();
  }

  function closeEditor() { if (editor) { editor.hidden = true; } }

  function renderEditor() {
    if (!editorTabs || !editorBody) return;
    var i, b;
    for (i = 0; i < editorTabs.children.length; i++) {
      b = editorTabs.children[i];
      b.classList.toggle('on', b.dataset.tab === editorTab);
    }
    editorBody.innerHTML = '';
    if (editorTab === 'design') { renderDesignTab(); }
    else if (editorTab === 'chars') { renderCharsTab('main'); }
    else if (editorTab === 'friends') { renderCharsTab('friends'); }
    else if (editorTab === 'soft') { renderCharsTab('soft'); }
    else if (editorTab === 'dress') { renderDressTab(); }
    else if (editorTab === 'pray') { renderPrayTab(); }
    else if (editorTab === 'ai') { renderAiTab(); }
  }

  /* ---------- تبويب التصميم ---------- */
  function renderDesignTab() {
    var d = S.design;
    var title = textInput(d.title, 'cantona');
    var tag = textInput(d.tagline, 'future doctor with F grades');
    var wallA = document.createElement('input');
    wallA.type = 'color'; wallA.value = d.wallA || '#3e9a92';
    var wallB = document.createElement('input');
    wallB.type = 'color'; wallB.value = d.wallB || '#1f5f5a';
    var accent = document.createElement('input');
    accent.type = 'color'; accent.value = d.accent || '#f0a04b';

    function live() {
      d.title = title.value;
      d.tagline = tag.value;
      d.wallA = wallA.value;
      d.wallB = wallB.value;
      d.accent = accent.value;
      applyDesign();
    }
    [title, tag].forEach(function (n) { n.addEventListener('input', live); });
    [wallA, wallB, accent].forEach(function (n) { n.addEventListener('input', live); });

    editorBody.appendChild(field('الاسم', title));
    editorBody.appendChild(field('الجملة اللي تحته', tag));
    var colors = el('div', 'edRow');
    colors.appendChild(field('لون الخلفية', wallA));
    colors.appendChild(field('لون الخلفية التاني', wallB));
    colors.appendChild(field('لون الأزرار', accent));
    editorBody.appendChild(colors);

    var row = el('div', 'edRow');
    row.appendChild(button('غيّر صورة الخلفية', 'edBtn', function () { if (bgInput) { bgInput.click(); } }));
    row.appendChild(button('شيل صورة الخلفية', 'edBtn2', function () {
      if (d.bgKey) { dropAsset(d.bgKey); d.bgKey = null; }
      store(KEY_BG, '');
      saveSettings();
      applySceneBg();
    }));
    editorBody.appendChild(row);
    editorBody.appendChild(el('p', 'edHint', 'الألوان بتتغير على طول. اضغط «تمام» تحت لما تخلص.'));
  }

  /* ---------- تبويب الشخصيات (بيشتغل لكل قسم) ---------- */
  function renderCharsTab(secKey) {
    var sec = S.sections[secKey];
    editorBody.appendChild(el('h3', 'edH3', 'شخصيات: ' + SECTION_NAMES[secKey]));
    editorBody.appendChild(el('p', 'edHint', 'كل شخصية ليها صورة (خلفيتها خضرا أو شفافة)، وصوت لو حبيت، وجمل بتكتبها سطر سطر، وخلفية لو عايز. ولما تختارها بتقف معاك، وكل دوسة عليها بتقول الجملة اللي بعدها.'));

    if (secKey === 'main' && typeof catEditorBlock === 'function') {
      editorBody.appendChild(catEditorBlock());
    }

    if (!sec.characters.length) {
      editorBody.appendChild(el('p', 'edHint', 'مفيش شخصيات هنا لسه.'));
    }

    sec.characters.forEach(function (c) {
      var row = el('div', 'edItem');
      var im = document.createElement('img');
      im.src = charImg(c);
      im.alt = '';
      row.appendChild(im);
      var info = el('div', 'edItemInfo');
      info.appendChild(el('b', '', c.name || 'شخصية'));
      info.appendChild(el('span', 'edSub', (c.lines || []).length + ' جملة' + (charSound(c) ? ' · ليها صوت' : '')));
      row.appendChild(info);
      row.appendChild(button('تعديل', 'edBtn', function () { renderCharForm(secKey, c); }));
      if (typeof aiCharButton === 'function') { row.appendChild(aiCharButton(secKey, c)); }
      if (!c.builtin) {
        row.appendChild(button('امسح', 'edBtn2', function () {
          var i;
          for (i = 0; i < sec.characters.length; i++) {
            if (sec.characters[i].id === c.id) { sec.characters.splice(i, 1); break; }
          }
          (c.outfits || []).forEach(function (o) { dropAsset(o.key); });
          dropAsset(c.img); dropAsset(c.sound); dropAsset(c.bg);
          if (S.cur[secKey] === c.id) { S.cur[secKey] = null; }
          saveSettings(); applyScene(); renderSectionBar(); renderEditor();
        }));
      }
      editorBody.appendChild(row);
    });

    editorBody.appendChild(button('+ ضيف شخصية', 'outfitAdd', function () { renderCharForm(secKey, null); }));
  }

  function renderCharForm(secKey, c) {
    editorBody.innerHTML = '';
    var sec = S.sections[secKey];
    var isNew = !c;
    var draft = c ? JSON.parse(JSON.stringify(c)) : {
      id: 'c' + Date.now().toString(36), name: '', img: null, imgSrc: null,
      sound: null, soundSrc: null, lines: [], bg: null, solo: false, builtin: false, outfits: []
    };

    editorBody.appendChild(el('h3', 'edH3', isNew ? 'شخصية جديدة في ' + SECTION_NAMES[secKey] : 'تعديل: ' + (c.name || '')));

    var name = textInput(draft.name, 'اسم الشخصية');
    editorBody.appendChild(field('الاسم', name));

    var imgState = el('span', 'edSub', draft.img || draft.imgSrc ? 'في صورة' : 'مفيش صورة');
    var imgPick = fileInput('image/*');
    imgPick.addEventListener('change', function () {
      var f = imgPick.files && imgPick.files[0];
      if (!f) return;
      imgState.textContent = 'بنجهز الصورة...';
      prepCharImage(f, function (data) {
        if (!data) { imgState.textContent = 'الصورة دي مش طالعة، جرب تانية'; return; }
        if (draft.img) { dropAsset(draft.img); }
        draft.img = putImage(data);
        draft.imgSrc = null;
        imgState.textContent = 'الصورة اتظبطت';
      });
    });
    editorBody.appendChild(field('الصورة', imgPick));
    editorBody.appendChild(imgState);

    var sndState = el('span', 'edSub', draft.sound || draft.soundSrc ? 'في صوت' : 'مفيش صوت');
    var sndPick = fileInput('audio/*');
    sndPick.addEventListener('change', function () {
      var f = sndPick.files && sndPick.files[0];
      if (!f) return;
      if (draft.sound) { dropAsset(draft.sound); }
      draft.sound = putAudio(f);
      draft.soundSrc = null;
      sndState.textContent = 'الصوت اتضاف';
    });
    editorBody.appendChild(field('الصوت (اختياري)', sndPick));
    editorBody.appendChild(sndState);

    var lines = document.createElement('textarea');
    lines.rows = 6;
    lines.value = (draft.lines || []).join('\n');
    lines.placeholder = 'كل جملة في سطر';
    editorBody.appendChild(field('الجمل (كل جملة في سطر)', lines));

    var bgState = el('span', 'edSub', draft.bg ? 'في خلفية' : 'مفيش خلفية');
    var bgPick = fileInput('image/*');
    bgPick.addEventListener('change', function () {
      var f = bgPick.files && bgPick.files[0];
      if (!f) return;
      bgState.textContent = 'بنجهز الخلفية...';
      prepBackdrop(f, function (data) {
        if (!data) { bgState.textContent = 'الصورة دي مش طالعة'; return; }
        if (draft.bg) { dropAsset(draft.bg); }
        draft.bg = putImage(data);
        bgState.textContent = 'الخلفية اتظبطت';
      });
    });
    editorBody.appendChild(field('خلفية الشخصية (اختياري)', bgPick));
    editorBody.appendChild(bgState);

    var row = el('div', 'edRow');
    row.appendChild(button('حفظ', 'edBtn', function () {
      draft.name = (name.value || '').trim() || 'شخصية';
      draft.lines = (lines.value || '').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s.length; });
      if (isNew) { sec.characters.push(draft); }
      else {
        var i;
        for (i = 0; i < sec.characters.length; i++) {
          if (sec.characters[i].id === draft.id) { sec.characters[i] = draft; break; }
        }
      }
      saveSettings();
      if (S.active === secKey) { applyScene(); renderSectionBar(); }
      renderEditor();
    }));
    row.appendChild(button('رجوع', 'edBtn2', function () { renderEditor(); }));
    editorBody.appendChild(row);
  }

  /* ---------- تبويب اللبس ---------- */
  function renderDressTab() {
    var sec = activeSection();
    var c = activeChar();
    editorBody.appendChild(el('h3', 'edH3', 'اللبس في ' + SECTION_NAMES[S.active]));
    editorBody.appendChild(el('p', 'edHint', 'اللبس بيتبع الشخصية اللي واقفة دلوقتي. غيّر الشخصية من شريط الأقسام تحت، وبعدين ضيف لبسها من هنا أو من الدولاب.'));

    var who = el('div', 'edSub', c ? ('الشخصية الحالية: ' + c.name) : 'دلوقتي cantona لوحده');
    editorBody.appendChild(who);

    var grid = el('div', 'outfitGrid');
    var list = outfitList(), i;
    for (i = 0; i < list.length; i++) {
      (function (o) {
        var card = el('div', 'outfit');
        var im = document.createElement('img');
        im.src = outfitSrc(o);
        im.alt = '';
        var sp = el('span', '', o.name || 'لبس');
        var del = el('button', 'outfitDel', '\u00d7');
        del.addEventListener('click', function (ev) {
          ev.stopPropagation();
          dropAsset(o.key);
          list.splice(i, 1);
          if (wornId() === o.id) { S.worn[S.active] = 'base'; }
          saveSettings(); applyScene(); renderEditor();
        });
        card.appendChild(del);
        card.appendChild(im);
        card.appendChild(sp);
        editorBody.appendChild(grid);
        grid.appendChild(card);
      })(list[i]);
    }
    editorBody.appendChild(grid);
    if (!list.length) { editorBody.appendChild(el('p', 'edHint', 'مفيش لبس لسه للشخصية دي.')); }

    editorBody.appendChild(button('+ ضيف لبس من صورك', 'outfitAdd', function () {
      if (outfitInput) { outfitInput.click(); }
    }));
    if (sec.characters.length) {
      editorBody.appendChild(el('p', 'edHint', 'ملاحظة: «البالطو» و«حقنة» بتوع cantona نفسه، بيظهروا لما يكون لوحده.'));
    }
  }

  /* ---------- تجهيز صور الشخصيات والخلفيات ---------- */
  function prepCharImage(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (h > 700) { k = 700 / h; w = Math.round(w * k); h = 700; }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.imageSmoothingEnabled = false;
        x.drawImage(img, 0, 0, c.width, c.height);
        var data = x.getImageData(0, 0, c.width, c.height);
        keyOut(data.data, c.width, c.height);
        x.putImageData(data, 0, 0);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/png'));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  function prepBackdrop(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  /* ---------- ليو القط ---------- */
  var CAT_ART = {
    idle: 'cat-idle.png', tailup: 'cat-tailup.png', lookup: 'cat-lookup.png',
    happy: 'cat-happy.png', sleep: 'cat-sleep.png', crouch: 'cat-crouch.png',
    run: 'cat-run.png', jump: 'cat-jump.png', beg: 'cat-beg.png', wave: 'cat-wave.png',
    cry: 'cat-cry.png', angry: 'cat-angry.png', surprise: 'cat-surprise.png',
    eat: 'cat-eat.png', bowl: 'cat-bowl.png'
  };
  var CAT_HUNGER_MS = 12 * 60 * 1000;
  var CAT_CRY_GAP_MS = 120 * 1000;
  var CAT_MEOW = [
    'ليو جعان يا محمود. حطله الأكل.',
    'مياو. مياو. أنا مش لاقي حاجة آكلها.',
    'ليو قاعد جنب الطبق ومستني.'
  ];
  var CAT_FED = [
    'ليو أكل وشبع. شكرًا يا محمود.',
    'خلص الأكل. ليو رجع مبسوط.'
  ];
  var CAT_PET = ['مياو.', 'ليو بيحبك.', 'خرخرة... ليو مبسوط.'];

  var catAudio = null, catBusy = false, catLastCry = 0, catCryFlip = false, catPoseTimer = null, catHappyUntil = 0;

  function catState() {
    if (!S.cat) { S.cat = { on: true, fedAt: Date.now(), sound: null }; }
    if (typeof S.cat.on !== 'boolean') { S.cat.on = true; }
    if (!S.cat.fedAt) { S.cat.fedAt = Date.now(); }
    return S.cat;
  }

  function catHungry() { return (Date.now() - catState().fedAt) >= CAT_HUNGER_MS; }

  function catImg() { return $('cat'); }
  function catBowl() { return $('catBowl'); }

  function catPose(name) {
    var im = catImg();
    if (!im) return;
    var src = CAT_ART[name] || CAT_ART.idle;
    if (im.getAttribute('data-pose') === name) return;
    im.setAttribute('data-pose', name);
    im.src = src;
  }

  function catSoundSrc() { return assetUrl(catState().sound) || 'cat.mp3'; }

  function catPlay() {
    try {
      var src = catSoundSrc();
      if (catAudio && catAudio.dataset.src !== src) { catAudio.pause(); catAudio = null; }
      if (!catAudio) { catAudio = new Audio(src); catAudio.preload = 'auto'; catAudio.dataset.src = src; }
      try { catAudio.currentTime = 0; } catch (e) {}
      var pr = catAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function catSilence() { try { if (catAudio) { catAudio.pause(); } } catch (e) {} }

  function catVisible() { return catState().on && S.active === 'main'; }

  function catRefresh() {
    var im = catImg(), bowl = catBowl();
    if (!im) return;
    var show = catVisible();
    im.hidden = !show;
    if (bowl) { bowl.hidden = !show || catBusy || !catHungry(); }
    if (!show) { catSilence(); return; }
    if (catBusy) return;
    if (catHappyUntil && Date.now() < catHappyUntil) { catPose('happy'); return; }
    if (catHungry()) {
      catPose(catCryFlip ? 'surprise' : 'cry');
    } else {
      catPose('idle');
    }
  }

  function catApply() { catRefresh(); }

  function catTick() {
    if (!catVisible() || catBusy) return;
    if (!catHungry()) { catRefresh(); return; }
    catCryFlip = !catCryFlip;
    catPose(catCryFlip ? 'surprise' : 'cry');
    var now = Date.now();
    if (now - catLastCry >= CAT_CRY_GAP_MS) {
      catLastCry = now;
      catPlay();
      say(pick(CAT_MEOW), null, 5000);
    }
  }

  function catPet() {
    if (!catVisible() || catBusy) return;
    if (catHungry()) { catFeed(); return; }
    catPlay();
    catPose('happy');
    catHappyUntil = Date.now() + 1500;
    say(pick(CAT_PET), null, 3500);
    if (catPoseTimer) { clearTimeout(catPoseTimer); }
    catPoseTimer = setTimeout(function () { catPoseTimer = null; catHappyUntil = 0; if (!catBusy) { catRefresh(); } }, 1500);
  }

  function catFeed() {
    var im = catImg();
    if (!im || im.hidden || catBusy) return;
    catBusy = true;
    catSilence();
    catPose('run');
    var bowl = catBowl();
    if (bowl) { bowl.hidden = true; }
    setTimeout(function () {
      catPose('eat');
      setTimeout(function () {
        catPose('happy');
        catState().fedAt = Date.now();
        saveSettings();
        say(pick(CAT_FED), null, 4500);
        setTimeout(function () {
          catBusy = false;
          catRefresh();
        }, 900);
      }, 3400);
    }, 700);
  }

  /* كارت ليو في «مين معاك؟» */
  function catPeopleCard() {
    var on = catState().on;
    var card = document.createElement('div');
    card.className = 'outfit' + (on ? ' on' : '');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    var sp = document.createElement('span');
    sp.textContent = 'ليو';
    card.appendChild(im);
    card.appendChild(sp);
    card.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var c = catState();
      c.on = !c.on;
      saveSettings();
      catApply();
      closePeople();
      if (c.on) { catPlay(); say(pick(CAT_PET), null, 3500); }
    });
    return card;
  }

  /* بلوك ليو في تاب الشخصيات */
  function catEditorBlock() {
    var c = catState();
    var wrap = document.createElement('div');
    wrap.appendChild(el('h3', 'edH3', 'ليو القط'));
    wrap.appendChild(el('p', 'edHint', 'ليو بيقف معاك في «معايا». دوس عليه يطلع صوته ويبقى مبسوط، وبعد شوية بيجوع ويعيّط لحد ما تحطله الأكل. أول ما ياكل يسكت ويبقى مبسوط.'));
    var row = el('div', 'edItem');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    row.appendChild(im);
    var info = el('div', 'edItemInfo');
    info.appendChild(el('b', '', 'ليو'));
    info.appendChild(el('span', 'edSub', 'صوته' + (c.sound ? ' (مغيّر)' : ' (الأصلي)')));
    row.appendChild(info);
    wrap.appendChild(row);

    var sndPick = fileInput('audio/*');
    sndPick.addEventListener('change', function () {
      var f = sndPick.files && sndPick.files[0];
      if (!f) return;
      if (c.sound) { dropAsset(c.sound); }
      c.sound = putAudio(f);
      saveSettings();
      renderEditor();
    });
    wrap.appendChild(field('غيّر صوت ليو', sndPick));

    var btns = el('div', 'edRow');
    btns.appendChild(button(c.on ? 'شيل ليو من قدامك' : 'خلّي ليو معاك', 'edBtn', function () {
      var st = catState();
      st.on = !st.on;
      saveSettings();
      catApply();
      renderEditor();
    }));
    btns.appendChild(button('سمّع صوته', 'edBtn2', function () { catPlay(); }));
    wrap.appendChild(btns);
    return wrap;
  }

  function catBoot() {
    var im = catImg(), bowl = catBowl();
    catState();
    if (im) { im.addEventListener('click', function (ev) { ev.stopPropagation(); catPet(); }); }
    if (bowl) { bowl.addEventListener('click', function (ev) { ev.stopPropagation(); catFeed(); }); }
    setInterval(catTick, 15000);
    catApply();
    setTimeout(function () { if (catHungry()) { catLastCry = 0; catTick(); } }, 1500);
  }

  /* ---------- مواقيت الصلاة والتذكير ---------- */
  function dsin(d) { return Math.sin(d * Math.PI / 180); }
  function dcos(d) { return Math.cos(d * Math.PI / 180); }
  function dtan(d) { return Math.tan(d * Math.PI / 180); }
  function darcsin(x) { return Math.asin(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darccos(x) { return Math.acos(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darctan2(y, x) { return Math.atan2(y, x) * 180 / Math.PI; }
  function darccot(x) { return Math.atan(1 / x) * 180 / Math.PI; }
  function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
  function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }

  function julianDay(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPos(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: q / 15 - fixHour(RA) };
  }

  function tzHoursAt(date) { return -date.getTimezoneOffset() / 60; }

  function prayerTimes(date, lat, lng, params) {
    var y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
    var tz = tzHoursAt(new Date(y, m - 1, d, 12, 0, 0));
    var jd = julianDay(y, m, d) - lng / (15 * 24);
    var sp = sunPos(jd);
    var noon = fixHour(12 - sp.eqt - lng / 15);
    function T(angle) {
      var c = (-dsin(angle) - dsin(sp.decl) * dsin(lat)) / (dcos(sp.decl) * dcos(lat));
      return darccos(c) / 15;
    }
    var asrAngle = -darccot(params.asr + dtan(Math.abs(lat - sp.decl)));
    var out = {
      fajr: noon - T(params.fajr),
      sunrise: noon - T(0.833),
      dhuhr: noon,
      asr: noon + T(asrAngle),
      maghrib: noon + T(0.833),
      isha: noon + T(params.isha)
    };
    var res = {};
    Object.keys(out).forEach(function (k) { res[k] = fixHour(out[k] + tz); });
    return res;
  }

  var PRAY_NAMES = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  var PRAY_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var PRAY_PARAMS = { fajr: 19.5, isha: 17.5, asr: 1 };   // الهيئة المصرية العامة للمساحة
  var ADHANS = [
    { id: 'adhan-1.mp3', name: 'أذان ١' },
    { id: 'adhan-2.mp3', name: 'أذان ٢' },
    { id: 'adhan-3.mp3', name: 'أذان ٣' }
  ];

  var prayAudio = null, praySprite = null, prayFired = {}, prayTimer = null,
      nabiLast = 0, istighfarLast = 0, prayerCache = null, prayerCacheDay = '';

  function prayState() {
    if (!S.prayer) { S.prayer = {}; }
    var p = S.prayer;
    if (typeof p.on !== 'boolean') { p.on = true; }
    if (typeof p.sound !== 'boolean') { p.sound = true; }
    if (!p.adhan) { p.adhan = 'adhan-1.mp3'; }
    if (typeof p.nabi !== 'boolean') { p.nabi = true; }
    if (typeof p.istighfar !== 'boolean') { p.istighfar = true; }
    if (typeof p.lat !== 'number') { p.lat = 31.1387; }
    if (typeof p.lng !== 'number') { p.lng = 30.6470; }
    if (!p.city) { p.city = 'دسوق'; }
    if (typeof p.nabiEvery !== 'number') { p.nabiEvery = 60; }
    if (typeof p.istighfarEvery !== 'number') { p.istighfarEvery = 90; }
    return p;
  }

  function todayTimes() {
    var d = new Date();
    var key = d.toDateString();
    if (prayerCache && prayerCacheDay === key) { return prayerCache; }
    var p = prayState();
    prayerCache = prayerTimes(d, p.lat, p.lng, PRAY_PARAMS);
    prayerCacheDay = key;
    return prayerCache;
  }

  function hm(h) {
    var t = Math.round(h * 60);
    var hh = Math.floor(t / 60) % 24, mm = t % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function nextPrayer() {
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (t[k] > nowH + 1 / 60) { return { key: k, at: t[k] }; }
    }
    return { key: 'fajr', at: t.fajr + 24 };
  }

  function playAdhan() {
    var p = prayState();
    if (!p.sound) { return; }
    try {
      if (prayAudio) { prayAudio.pause(); }
      prayAudio = new Audio(p.adhan);
      prayAudio.volume = 1;
      var pr = prayAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function stopAdhan() { try { if (prayAudio) { prayAudio.pause(); prayAudio.currentTime = 0; } } catch (e) {} }

  function playNabiSound() {
    try {
      var a = new Audio('salat-alan-nabi.mp3');
      var pr = a.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function galabeyaPraySrc() {
    var w = wornId();
    if (w === 'galabeyaBlack') { return 'galabeya-black-pray.png'; }
    return 'galabeya-white-pray.png';
  }

  function startPrayer(name, key) {
    var p = prayState();
    praySprite = galabeyaPraySrc();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('وقت ' + name + ' يا محمود. قوم صلّي.', [{ label: 'صلّيت', act: endPrayer }], 60000);
    playAdhan();
    if (key) { prayFired[key] = true; }
  }

  function endPrayer() {
    praySprite = null;
    stopAdhan();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('ربنا يتقبل يا محمود.', null, 6000);
  }

  function prayTick() {
    var p = prayState();
    if (!p.on) { return; }
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (k === 'sunrise') { continue; }
      if (nowH >= t[k] && nowH < t[k] + 2 / 60 && !prayFired[k + prayerCacheDay]) {
        startPrayer(PRAY_NAMES[k], k + prayerCacheDay);
        return;
      }
    }
    if (p.nabi) {
      var gap = p.nabiEvery * 60 * 1000;
      if (!nabiLast) { nabiLast = Date.now(); }
      if (Date.now() - nabiLast >= gap) {
        nabiLast = Date.now();
        playNabiSound();
        say(pick(['صلّي على النبي ﷺ', 'صلّي على النبي يا محمود ﷺ', 'اللهم صلّ على محمد ﷺ']), null, 9000);
        return;
      }
    }
    if (p.istighfar) {
      var gap2 = p.istighfarEvery * 60 * 1000;
      if (!istighfarLast) { istighfarLast = Date.now(); }
      if (Date.now() - istighfarLast >= gap2) {
        istighfarLast = Date.now();
        say(pick(['استغفر الله', 'استغفر الله العظيم', 'استغفر الله واتوب إليه']), null, 9000);
      }
    }
  }

  function askLocation() {
    var p = prayState();
    if (!navigator.geolocation) { return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      p.lat = Math.round(pos.coords.latitude * 10000) / 10000;
      p.lng = Math.round(pos.coords.longitude * 10000) / 10000;
      prayerCache = null; prayerCacheDay = '';
      saveSettings();
      if (editor && !editor.hidden && editorTab === 'pray') { renderEditor(); }
      say('ظبطت المواقيت على مكانك الحالي.', null, 5000);
    }, function () {
      say('مقدرتش أعرف مكانك. المواقيت محسوبة على ' + prayState().city + '.', null, 6000);
    }, { timeout: 8000, maximumAge: 600000 });
  }

  /* ---------- تبويب الصلاة في الإعدادات ---------- */
  function renderPrayTab() {
    var p = prayState();
    editorBody.appendChild(el('h3', 'edH3', 'الصلاة والتذكير'));
    editorBody.appendChild(el('p', 'edHint', 'كانتونا بينبهك في وقت كل صلاة، وبيصلي بالجلابية. المواقيت محسوبة على مكانك.'));

    var onBtn = button(p.on ? 'التذكير شغال ✓' : 'التذكير مقفول', 'edBtn', function () {
      p.on = !p.on; saveSettings(); renderEditor();
    });
    var sndBtn = button(p.sound ? 'الأذان بصوت ✓' : 'الأذان من غير صوت', 'edBtn2', function () {
      p.sound = !p.sound; saveSettings(); renderEditor();
    });
    var row = el('div', 'edRow');
    row.appendChild(onBtn); row.appendChild(sndBtn);
    row.appendChild(button('حدّد مكاني', 'edBtn2', function () { askLocation(); }));
    editorBody.appendChild(row);

    var t = todayTimes();
    var list = el('div', 'prayTimes');
    PRAY_ORDER.forEach(function (k) {
      var item = el('div', 'prayTime');
      item.appendChild(el('b', '', PRAY_NAMES[k]));
      item.appendChild(el('span', '', hm(t[k])));
      list.appendChild(item);
    });
    editorBody.appendChild(list);
    editorBody.appendChild(el('p', 'edHint', 'المواقيت على ' + p.city + ' (' + p.lat.toFixed(2) + ', ' + p.lng.toFixed(2) + ').'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    ADHANS.forEach(function (a) {
      var o = document.createElement('option');
      o.value = a.id; o.textContent = a.name;
      if (p.adhan === a.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { p.adhan = sel.value; saveSettings(); playAdhan(); });
    editorBody.appendChild(field('صوت الأذان', sel));

    var r2 = el('div', 'edRow');
    r2.appendChild(button('جرّب الأذان والصلاة', 'edBtn', function () { startPrayer('الظهر', null); }));
    r2.appendChild(button('اسمع الصلاة على النبي', 'edBtn2', function () { playNabiSound(); say('صلّي على النبي ﷺ', null, 6000); }));
    editorBody.appendChild(r2);

    var r3 = el('div', 'edRow');
    r3.appendChild(button(p.nabi ? 'الصلاة على النبي كل ساعة ✓' : 'الصلاة على النبي مقفولة', 'edBtn2', function () {
      p.nabi = !p.nabi; saveSettings(); renderEditor();
    }));
    r3.appendChild(button(p.istighfar ? 'الاستغفار كل ساعة ونص ✓' : 'الاستغفار مقفول', 'edBtn2', function () {
      p.istighfar = !p.istighfar; saveSettings(); renderEditor();
    }));
    editorBody.appendChild(r3);

    var nb = textInput(String(p.nabiEvery), '60');
    nb.type = 'number';
    nb.addEventListener('change', function () { p.nabiEvery = Math.max(5, parseInt(nb.value, 10) || 60); saveSettings(); });
    var ib = textInput(String(p.istighfarEvery), '90');
    ib.type = 'number';
    ib.addEventListener('change', function () { p.istighfarEvery = Math.max(5, parseInt(ib.value, 10) || 90); saveSettings(); });
    var r4 = el('div', 'edRow');
    r4.appendChild(field('كل كام دقيقة: الصلاة على النبي', nb));
    r4.appendChild(field('كل كام دقيقة: الاستغفار', ib));
    editorBody.appendChild(r4);
  }

  function prayBoot() {
    prayState();
    nabiLast = Date.now();
    istighfarLast = Date.now();
    setInterval(prayTick, 20000);
    setTimeout(prayTick, 3000);
  }

  /* ---------- موديل الذكاء الاصطناعي ---------- */
  var AI_MODELS = [
    { id: 'gemini-flash-lite-latest', name: 'Flash Lite (الأسرع والأرخص، الافتراضي)' },
    { id: 'gemini-flash-latest', name: 'Flash (أقوى شوية وأبطأ)' },
    { id: 'gemini-pro-latest', name: 'Pro (الأذكى وأغلى)' }
  ];
  function aiModelOk(m) {
    var i;
    for (i = 0; i < AI_MODELS.length; i++) { if (AI_MODELS[i].id === m) { return true; } }
    return false;
  }
  var aiBusy = false;

  function aiState() {
    if (!S.ai) { S.ai = {}; }
    var a = S.ai;
    if (typeof a.on !== 'boolean') { a.on = false; }
    if (!aiModelOk(a.model)) { a.model = 'gemini-flash-lite-latest'; }
    if (typeof a.key !== 'string') { a.key = ''; }
    if (typeof a.about !== 'string') { a.about = ''; }
    return a;
  }

  function aiReady() { var a = aiState(); return a.on && a.key.length > 10; }

  function aiAsk(character, userText) {
    var a = aiState();
    var sys = 'انت ' + (character.name || 'شخصية') + '، صاحب محمود المصري. اتكلم بالعامية المصرية، ردودك قصيرة (سطر أو سطرين)، ودمك خفيف. متقولش انك موديل ذكاء اصطناعي.';
    if (a.about && a.about.trim()) {
      sys += '\n\nحاجات محمود كتبها عشان تعرفها عنه واستخدمها في كلامك من غير ما تقول انه قالهالك: ' + a.about.trim().slice(0, 4000);
    }
    var body = {
      systemInstruction: { parts: [{ text: sys }] },
      contents: [{ role: 'user', parts: [{ text: userText }] }],
      generationConfig: { maxOutputTokens: 120, temperature: 0.9 }
    };
    var ctl = null, to = null;
    try { ctl = new AbortController(); to = setTimeout(function () { ctl.abort(); }, 20000); } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + a.model + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { if (to) { clearTimeout(to); } return r.json(); }).then(function (j) {
      var t = '', parts = [], i;
      try { parts = j.candidates[0].content.parts || []; } catch (e) { parts = []; }
      for (i = 0; i < parts.length; i++) { if (parts[i] && parts[i].text) { t += parts[i].text; } }
      if (!t && j.error) { t = ''; }
      return (t || '').trim();
    });
  }

  function aiSpeak(c, prompt) {
    if (!aiReady() || !c || !c.ai || aiBusy) { return false; }
    aiBusy = true;
    aiAsk(c, prompt || 'قول حاجة لمحمود').then(function (txt) {
      aiBusy = false;
      if (txt) { say(txt, null, 12000); } else { charLine(c, true); }
    }).catch(function () {
      aiBusy = false;
      charLine(c, true);
    });
    return true;
  }

  function aiCharButton(secKey, c) {
    var b = button((c.ai ? 'الموديل ✓' : 'الموديل ✗'), 'edBtn2', function () {
      c.ai = !c.ai;
      saveSettings();
      renderEditor();
    });
    return b;
  }

  function renderAiTab() {
    var a = aiState();
    editorBody.appendChild(el('h3', 'edH3', 'موديل الذكاء الاصطناعي'));
    editorBody.appendChild(el('p', 'edHint', 'لما تشغّله، الشخصيات اللي عليها علامة ✓ بترد بكلام من الموديل بدل الجمل الثابتة. محتاج مفتاح من جوجل (مجاني) عشان يشتغل.'));

    editorBody.appendChild(button(a.on ? 'الموديل شغال على البرنامج كله ✓' : 'الموديل مقفول', 'edBtn', function () {
      a.on = !a.on; saveSettings(); renderEditor();
    }));

    var keyIn = textInput(a.key, 'الصق مفتاح جوجل هنا');
    keyIn.type = 'password';
    keyIn.addEventListener('change', function () { a.key = keyIn.value.trim(); saveSettings(); });
    editorBody.appendChild(field('مفتاح Google AI Studio', keyIn));

    var about = document.createElement('textarea');
    about.className = 'edAbout';
    about.rows = 5;
    about.placeholder = 'اكتب هنا أي حاجة عايز الموديل يعرفها عنك: اسمك، كلية إيه، بتحب إيه، بتكره إيه، امتحاناتك، أصحابك...';
    about.value = a.about || '';
    about.addEventListener('input', function () {
      a.about = about.value.slice(0, 4000);
      saveSettings();
    });
    editorBody.appendChild(field('الموديل يعرف عنك', about));
    editorBody.appendChild(el('p', 'edHint', 'الكلام ده بيتحفظ على الآيباد بس، وبيتبعت لجوجل مع كل رسالة عشان كانتونا يرد وهو فاهمك. سيبها فاضية لو مش عايز.'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    AI_MODELS.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m.id; o.textContent = m.name;
      if (a.model === m.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { a.model = sel.value; saveSettings(); });
    editorBody.appendChild(field('الموديل', sel));

    editorBody.appendChild(el('p', 'edHint', aiReady() ? 'المفتاح متسجل والشكل جاهز.' : 'لسه محتاج مفتاح. هاته من aistudio.google.com/apikey والصقه فوق.'));

    var row = el('div', 'edRow');
    row.appendChild(button('جرّب رد من الموديل', 'edBtn2', function () {
      var c = activeChar() || (activeSection().characters[0]);
      if (!aiReady()) { say('الموديل لسه مش متظبط. هات المفتاح من الإعدادات.', null, 6000); return; }
      if (!c) { say('مفيش شخصية واقفة أجرّب عليها.', null, 5000); return; }
      if (!c.ai) { c.ai = true; saveSettings(); }
      aiSpeak(c, 'قول لمحمود حاجة حلوة قصيرة');
    }));
    editorBody.appendChild(row);
  }

  var CANTONA = { name: 'كانتونة', ai: true };

  function aiCantona(text) {
    if (!aiReady()) { return false; }
    aiAsk(CANTONA, text).then(function (t) {
      if (t) { say(t, null, 14000); }
    }).catch(function () {});
    return true;
  }

  function aiPetTap() {
    if (!aiReady()) { return false; }
    return aiCantona('محمود لمسك دلوقتي. قوله حاجة قصيرة ولطيفة');
  }

  function aiApply() {
    var bar = $('chatBar');
    if (!bar) { return; }
    bar.hidden = !aiReady();
  }

  function aiBoot() {
    aiState();
    var bar = $('chatBar'), input = $('chatInput');
    if (bar && input) {
      bar.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var text = (input.value || '').trim();
        if (!text) { return; }
        input.value = '';
        if (!aiReady()) { say('الموديل لسه مش متظبط. حط المفتاح من الإعدادات.', null, 6000); return; }
        say('...', null, 14000);
        aiAsk(CANTONA, text).then(function (t) {
          say(t || 'معلش، مخي وقع. جرب تاني.', null, 14000);
        }).catch(function () {
          say('مش قادر أوصل للموديل دلوقتي.', null, 8000);
        });
      });
    }
    aiApply();
  }

  /* ---------- الملازم: PDF أو صور محاضرة، وكانتونة يجاوب منها ---------- */
  /* الملازم بتستخدم Flash (أقوى من Lite اللي البرنامج شغال عليه).
     لو Flash واقع، بننزل على اللي بعده ونقوله بصراحة. */
  var NOTES_MODELS = ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest'];
  var PDFJS_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  var NOTES_CTX = 45000;                        /* أقصى عدد حروف تتبعت للموديل في المرة */
  var NOTES_MAX_BYTES = 25 * 1024 * 1024;       /* أكتر من كده نقوله قسّمها */
  var NOTES_INLINE_BYTES = 12 * 1024 * 1024;    /* أقصى حجم يتبعت كملف للموديل */
  var NOTES_MAX_PHOTOS = 6;
  var notesDoc = null;   /* { kind:'pdf'|'photos', name, pages:[{n,text}], photos:[dataUrl], blob, chars } */
  var notesBusy = false;

  function notesState() {
    if (!S.notes) { S.notes = {}; }
    var n = S.notes;
    if (typeof n.key !== 'string') { n.key = ''; }
    if (typeof n.name !== 'string') { n.name = ''; }
    if (typeof n.kind !== 'string') { n.kind = ''; }
    if (typeof n.pages !== 'number') { n.pages = 0; }
    if (typeof n.chars !== 'number') { n.chars = 0; }
    if (typeof n.inline !== 'boolean') { n.inline = false; }
    return n;
  }

  function notesSay(txt) {
    var out = $('notesOut');
    if (!out) { return; }
    out.hidden = false;
    out.textContent = txt;
    out.scrollTop = 0;
  }

  function notesFoot(txt) {
    var out = $('notesOut');
    if (!out || !txt) { return; }
    var f = document.createElement('small');
    f.className = 'notesFoot';
    f.textContent = txt;
    out.appendChild(document.createTextNode('\n\n'));
    out.appendChild(f);
  }

  function notesRender() {
    var st = $('notesStatus'), n = notesState();
    if (!st) { return; }
    if (notesDoc && n.key) {
      var d = notesDoc, line;
      if (d.kind === 'photos') {
        line = (d.photos || []).length + ' صورة من المحاضرة';
      } else {
        line = (d.pages || []).length + ' صفحة';
        if (d.inline) { line += ' · ملزمة مصوّرة (هتتبعت للموديل زي ما هي)'; }
        else if ((d.chars || 0) < 300) { line += ' · مش لاقي نص فيها'; }
      }
      st.textContent = 'الملزمة الحالية: ' + (n.name || 'بدون اسم') + ' — ' + line;
    } else {
      st.textContent = 'مفيش ملزمة. اختار PDF من الآيباد أو صوّر صفحات المحاضرة.';
    }
    var clr = $('notesClear');
    if (clr) { clr.hidden = !n.key; }
  }

  /* ---------- قراءة الـ PDF ---------- */
  /* العامل بتاع pdf.js لازم يتحمّل كنص ويتعمل منه blob، لأن المتصفح بيرفض
     worker من نطاق تاني (زي CDN) */
  function notesWorker(cb) {
    if (window.__notesWorkerUrl) { cb(window.__notesWorkerUrl); return; }
    var done = false;
    function fin(url) { if (!done) { done = true; cb(url); } }
    setTimeout(function () { fin(PDFJS_WORKER); }, 12000);
    fetch(PDFJS_WORKER).then(function (r) { return r.text(); }).then(function (txt) {
      var url = PDFJS_WORKER;
      try { url = URL.createObjectURL(new Blob([txt], { type: 'application/javascript' })); } catch (e) {}
      window.__notesWorkerUrl = url;
      fin(url);
    }).catch(function () { fin(PDFJS_WORKER); });
  }

  function notesLoadPdfJs(cb) {
    if (window.pdfjsLib) {
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(null);
      });
      return;
    }
    var s = document.createElement('script'), done = false;
    s.src = PDFJS_SRC;
    s.onload = function () {
      if (done) { return; }
      done = true;
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(window.pdfjsLib ? null : 'bad');
      });
    };
    s.onerror = function () { if (!done) { done = true; cb('net'); } };
    document.head.appendChild(s);
    setTimeout(function () { if (!done) { done = true; cb('net'); } }, 20000);
  }

  function notesExtract(file, cb) {
    notesLoadPdfJs(function (err) {
      if (err) { cb(err); return; }
      var fr = new FileReader();
      fr.onerror = function () { cb('bad'); };
      fr.onload = function () {
        var doc;
        try {
          doc = window.pdfjsLib.getDocument({ data: new Uint8Array(fr.result), disableFontFace: true });
        } catch (e) { cb('bad'); return; }
        doc.promise.then(function (pdf) {
          var total = Math.min(pdf.numPages, 150), pages = [], i = 1;
          function step() {
            if (i > total) { cb(null, { pages: pages, numPages: pdf.numPages }); return; }
            pdf.getPage(i).then(function (p) {
              return p.getTextContent().then(function (tc) {
                var txt = (tc.items || []).map(function (it) { return it.str || ''; }).join(' ');
                pages.push({ n: i, text: txt.replace(/\s+/g, ' ').trim() });
              });
            }).catch(function () { pages.push({ n: i, text: '' }); }).then(function () { i++; step(); });
          }
          step();
        }).catch(function () { cb('bad'); });
      };
      fr.readAsArrayBuffer(file);
    });
  }

  function notesSave(rec) {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    var key = newKey();
    return DB.put(key, rec).then(function (ok) {
      if (!ok) { notesSay('مش قادر أحفظ الملزمة على الجهاز. جرّب تاني أو مساحة الجهاز بقت ضيقة.'); return false; }
      n.key = key;
      n.name = rec.name || '';
      n.kind = rec.kind;
      n.pages = (rec.pages || []).length || (rec.photos || []).length;
      n.chars = rec.chars || 0;
      n.inline = !!rec.inline;
      saveSettings();
      notesDoc = rec;
      notesRender();
      return true;
    });
  }

  function notesTakePdf(file) {
    var n = notesState(), mb;
    if (!file) { return; }
    if (file.size > NOTES_MAX_BYTES) {
      mb = Math.round(file.size / 1048576);
      notesSay('الملزمة دي ' + mb + ' ميجا، كبيرة أوي. قسّمها لجزئين وارفع الجزء اللي محتاجه، أو صوّر الصفحات اللي عايزها.');
      return;
    }
    notesSay('بقرا الملزمة...');
    notesExtract(file, function (err, res) {
      var pages = [], chars = 0, inline = false;
      if (err || !res) {
        if (file.size > NOTES_INLINE_BYTES) {
          notesSay('الملزمة دي مش مقروءة كملف، وحجمها كبير عشان تتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها.');
          return;
        }
        pages = []; inline = true;
      } else {
        pages = res.pages;
        chars = pages.reduce(function (s, p) { return s + (p.text || '').length; }, 0);
        if (chars < 300) {
          if (file.size > NOTES_INLINE_BYTES) {
            notesSay('الملزمة دي صور مش نص (سكانر)، وحجمها كبير أوي يتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها بالكاميرا وكانتونة هيقراها.');
            return;
          }
          inline = true;
        }
      }
      notesSave({ kind: 'pdf', name: file.name || 'ملزمة', pages: pages, chars: chars, inline: inline, blob: file }).then(function (ok) {
        if (!ok) { return; }
        var d = notesDoc;
        notesSay('الملزمة اتقرأت. ' + (d.pages.length ? d.pages.length + ' صفحة' : '') +
          (inline ? ' ودي ملزمة صور فهتتبعت للموديل زي ما هي وقت السؤال.' : '') +
          '\nاسأل كانتونة أي حاجة فيها، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
        say('الملزمة معايا. اسأل براحتك.', null, 6000);
      });
    });
  }

  function notesShrink(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onerror = function () { cb(null); };
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k = 1;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k));
        c.height = Math.max(1, Math.round(h * k));
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.src = url;
  }

  function notesTakePhotos(files) {
    var list = [].slice.call(files || []).slice(0, NOTES_MAX_PHOTOS);
    if (!list.length) { return; }
    notesSay('بجهّز الصور...');
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        if (!out.length) { notesSay('الصور دي مش طالعة. جرّب تاني.'); return; }
        notesSave({ kind: 'photos', name: list.length + ' صورة محاضرة', photos: out }).then(function (ok) {
          if (!ok) { return; }
          notesSay('الصور جاهزة (' + out.length + '). اسأل كانتونة من المحاضرة، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
          say('المحاضرة معايا. اسأل.', null, 6000);
        });
        return;
      }
      notesShrink(list[i], function (data) {
        if (data) { out.push(data); }
        i++; step();
      });
    }
    step();
  }

  function notesClearDoc() {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    n.key = ''; n.name = ''; n.kind = ''; n.pages = 0; n.chars = 0; n.inline = false;
    saveSettings();
    notesDoc = null;
    notesRender();
    notesSay('مسحت الملزمة من الجهاز.');
  }

  /* ---------- تجهيز الكلام اللي بيتبعت للموديل ---------- */
  function notesWords(q) {
    return (q || '').toLowerCase().replace(/[^\u0621-\u064aa-z0-9\s]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 2; });
  }

  function notesContext(question) {
    var pages = ((notesDoc && notesDoc.pages) || []).filter(function (p) { return (p.text || '').trim().length; });
    if (!pages.length) { return { text: '', used: 0, total: 0 }; }
    var total = pages.reduce(function (s, p) { return s + p.text.length; }, 0);
    if (total <= NOTES_CTX) {
      return {
        text: pages.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
        used: pages.length, total: pages.length
      };
    }
    var words = notesWords(question), scored = pages.map(function (p) {
      var t = p.text.toLowerCase(), sc = 0, i;
      words.forEach(function (w) {
        i = t.indexOf(w);
        while (i >= 0) { sc++; i = t.indexOf(w, i + 1); }
      });
      return { p: p, sc: sc };
    });
    scored.sort(function (a, b) { return b.sc - a.sc; });
    var chosen = [], len = 0;
    for (var k = 0; k < scored.length; k++) {
      if (chosen.length && scored[k].sc === 0) { break; }
      var chunk = '[صفحة ' + scored[k].p.n + '] ' + scored[k].p.text;
      if (chosen.length && len + chunk.length > NOTES_CTX) { break; }
      chosen.push(scored[k].p); len += chunk.length;
    }
    chosen.sort(function (a, b) { return a.n - b.n; });
    return {
      text: chosen.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
      used: chosen.length, total: pages.length
    };
  }

  function notesBlobBase64(blob) {
    return new Promise(function (res) {
      var fr = new FileReader();
      fr.onerror = function () { res(''); };
      fr.onload = function () {
        var s = String(fr.result || ''), i = s.indexOf(',');
        res(i >= 0 ? s.slice(i + 1) : '');
      };
      fr.readAsDataURL(blob);
    });
  }

  function notesInlineParts() {
    var d = notesDoc;
    if (!d) { return Promise.resolve([]); }
    if (d.kind === 'photos') {
      var parts = [];
      (d.photos || []).forEach(function (u) {
        var m = /^data:([^;]+);base64,(.+)$/.exec(u || '');
        if (m) { parts.push({ inline_data: { mime_type: m[1], data: m[2] } }); }
      });
      return Promise.resolve(parts);
    }
    if (!d.inline || !d.blob) { return Promise.resolve([]); }
    return notesBlobBase64(d.blob).then(function (b) {
      return b ? [{ inline_data: { mime_type: 'application/pdf', data: b } }] : [];
    });
  }

  function notesErrorText(j, status) {
    var msg = '';
    try { msg = (j.error && (j.error.message || j.error.status)) || ''; } catch (e) { msg = ''; }
    if (status === 429 || /quota|rate/i.test(msg)) { return 'الحد المجاني للموديل خلص دلوقتي. استنى دقيقة وجرب تاني.'; }
    if (status === 403 || /api key|permission/i.test(msg)) { return 'المفتاح مش مقبول. راجع المفتاح من ⚙️ → الذكاء.'; }
    if (status === 400 && /token|too large|exceed/i.test(msg)) { return 'الملزمة كبيرة على الموديل في مرة واحدة. صوّر جزء منها أو ارفع جزء أصغر.'; }
    return 'الموديل رد بخطأ' + (msg ? ': ' + msg.slice(0, 120) : '') + '. جرب تاني.';
  }

  function notesTryModel(model, parts, maxTok, ms) {
    var a = aiState();
    var body = {
      systemInstruction: { parts: [{ text: 'انت مساعد مذاكرة لمحمود، طالب طب سنة أولى في جامعة كفر الشيخ. بتتكلم بالعامية المصرية، مختصر وواضح، ومبتألفش حاجة مش في الملزمة.' }] },
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { maxOutputTokens: maxTok, temperature: 0.3 }
    };
    var ctl = null, to = null;
    try {
      ctl = new AbortController();
      to = setTimeout(function () { ctl.abort(); }, ms || 22000);
    } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (to) { clearTimeout(to); }
      return r.json().then(function (j) { return { status: r.status, j: j }; });
    }).then(function (res) {
      var j = res.j || {}, t = '', ps = [], i;
      try { ps = j.candidates[0].content.parts || []; } catch (e) { ps = []; }
      for (i = 0; i < ps.length; i++) { if (ps[i] && ps[i].text) { t += ps[i].text; } }
      if (t) { return { text: t.trim(), model: model }; }
      var fin = '';
      try { fin = j.candidates[0].finishReason || ''; } catch (e) {}
      if (fin === 'MAX_TOKENS') { return { err: 'الرد اتقطع. جرب تسأل جزء أصغر من الملزمة.', hard: true }; }
      return { err: notesErrorText(j, res.status), hard: true };
    }).catch(function () {
      if (to) { clearTimeout(to); }
      return { err: 'timeout' };
    });
  }

  function notesCall(parts, maxTok) {
    var i = 0;
    function next() {
      if (i >= NOTES_MODELS.length) {
        return Promise.resolve({ err: 'موديلات جوجل كلها مش راضية ترد دلوقتي (الخدمة مشغولة). جرب تاني بعد دقيقة.' });
      }
      var m = NOTES_MODELS[i];
      i++;
      return notesTryModel(m, parts, maxTok, 22000).then(function (res) {
        if (res.text) { return res; }
        return next();
      });
    }
    return next();
  }

  function notesRun(kind, question) {
    var a = aiState();
    if (!a.on || !a.key || a.key.length < 10) {
      notesSay('الموديل مقفول أو مفيش مفتاح متسجل. شغّله من ⚙️ → الذكاء وحط المفتاح، وبعدها الملازم هتشتغل.');
      return;
    }
    if (!notesDoc || !notesState().key) {
      notesSay('مفيش ملزمة مرفوعة. اختار PDF أو صوّر المحاضرة الأول.');
      return;
    }
    if (notesBusy) { notesSay('استنى شوية، لسه بجاوب على اللي قبله.'); return; }

    var instr, maxTok;
    if (kind === 'quiz') {
      instr = 'اعمل 6 أسئلة اختيار من متعدد من الملزمة دي (أ، ب، ج، د) على شكل امتحان. متكتبش الإجابة تحت كل سؤال. بعد الأسئلة اكتب سطر «الإجابات» وتحته الإجابات الصح، وكل إجابة جانبها رقم صفحتها.';
      maxTok = 1400;
    } else if (kind === 'cards') {
      instr = 'اعمل 8 فلاش كاردز من الملزمة دي. كل واحدة بالشكل ده بالظبط:\nس: ...\nج: ... (صفحة N)\nمن غير أي كلام زيادة.';
      maxTok = 1400;
    } else {
      instr = 'جاوب سؤال محمود من الملزمة اللي معاك بس. لو الإجابة مش موجودة في الملزمة قول: «مش موجود في الملزمة» من غير تخمين. واذكر رقم الصفحة في آخر الإجابة كده: (صفحة 3).';
      maxTok = 700;
    }

    var ctx = notesContext(question || '');
    var useInline = !ctx.text;
    notesBusy = true;
    notesSay('بفكر...');

    var chain;
    if (useInline) {
      chain = notesInlineParts().then(function (iparts) {
        if (!iparts.length) { return { err: 'الملزمة دي مش فيها نص مقروء ومش قادر أبعت صورها. صوّر الصفحات بالكاميرا وجرب.' }; }
        var parts = [{ text: instr }].concat(iparts);
        if (question) { parts.push({ text: 'السؤال: ' + question }); }
        return notesCall(parts, maxTok);
      });
    } else {
      var head = instr + '\n\nالملزمة: «' + (notesState().name || 'ملزمة') + '»\n\n' + ctx.text;
      if (question) { head += '\n\nالسؤال: ' + question; }
      chain = notesCall([{ text: head }], maxTok);
    }

    chain.then(function (res) {
      notesBusy = false;
      if (res.err) { notesSay(res.err); return; }
      notesSay(res.text);
      if (res.model === 'gemini-flash-lite-latest') {
        notesFoot('موديل Flash كان مشغول دلوقتي، فالرد ده من Lite (أضعف شوية). جرّب تاني بعد شوية لو عايز رد أقوى.');
      }
      if (useInline) { notesFoot('رد من صور الملزمة نفسها، مش من نص مستخرج.'); }
      else if (ctx.used < ctx.total) {
        notesFoot('جاوبت من ' + ctx.used + ' صفحة من ' + ctx.total + ' (أقرب الصفحات لسؤالك) عشان الملزمة كبيرة.');
      }
      if (kind === 'ask') { say('الرد في الملزمة فوق ☝️', null, 7000); }
      else if (kind === 'quiz') { say('الأسئلة جاهزة. حل الأول وبعدين بص على الإجابات.', null, 8000); }
      else { say('الفلاش كاردز جاهزة.', null, 7000); }
    }).catch(function (e) {
      notesBusy = false;
      notesSay('مش قادر أوصل للموديل دلوقتي. اتأكد من النت وجرب تاني.');
    });
  }

  /* ---------- تشغيل الشاشة ---------- */
  function notesOpen() {
    var box = $('notes');
    if (!box) { return; }
    box.hidden = false;
    notesRender();
  }
  function notesClose() {
    var box = $('notes');
    if (box) { box.hidden = true; }
  }

  function notesBoot() {
    notesState();
    var btn = $('notesBtn'), box = $('notes'), closeBtn = $('notesClose');
    var pdfIn = $('notesPdfInput'), imgIn = $('notesImgInput');
    if (btn) { btn.addEventListener('click', function (ev) { ev.stopPropagation(); notesOpen(); }); }
    if (closeBtn) { closeBtn.addEventListener('click', function (ev) { ev.stopPropagation(); notesClose(); }); }
    if (box) { box.addEventListener('click', function (ev) { if (ev.target === box) { notesClose(); } }); }
    if (pdfIn) {
      pdfIn.addEventListener('change', function () {
        var f = pdfIn.files && pdfIn.files[0];
        pdfIn.value = '';
        if (f) { notesTakePdf(f); }
      });
    }
    if (imgIn) {
      imgIn.addEventListener('change', function () {
        var fs = imgIn.files;
        imgIn.value = '';
        if (fs && fs.length) { notesTakePhotos(fs); }
      });
    }
    var pickPdf = $('notesPickPdf'), pickImg = $('notesPickImg'), clr = $('notesClear');
    if (pickPdf && pdfIn) { pickPdf.addEventListener('click', function (ev) { ev.stopPropagation(); pdfIn.click(); }); }
    if (pickImg && imgIn) { pickImg.addEventListener('click', function (ev) { ev.stopPropagation(); imgIn.click(); }); }
    if (clr) { clr.addEventListener('click', function (ev) { ev.stopPropagation(); notesClearDoc(); }); }

    var askIn = $('notesAskInput'), askBtn = $('notesAskBtn');
    function doAsk() {
      var q = (askIn && askIn.value || '').trim();
      if (!q) { notesSay('اكتب سؤالك الأول.'); return; }
      if (askIn) { askIn.value = ''; }
      notesRun('ask', q);
    }
    if (askBtn) { askBtn.addEventListener('click', function (ev) { ev.stopPropagation(); doAsk(); }); }
    if (askIn) {
      askIn.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); doAsk(); }
      });
    }
    var quiz = $('notesQuiz'), cards = $('notesCards');
    if (quiz) { quiz.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('quiz', ''); }); }
    if (cards) { cards.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('cards', ''); }); }

    notesRender();
    if (notesState().key) {
      DB.get(notesState().key).then(function (v) {
        if (v) { notesDoc = v; notesRender(); }
      });
    }
  }
  /* notes build 2026-12-22b */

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
        if (S.design.bgKey) { dropAsset(S.design.bgKey); }
        S.design.bgKey = putImage(dataUrl);
        saveSettings();
        applySceneBg();
        say(pick(LINES.bgOk));
      });
      try { bgInput.value = ''; } catch (e) {}
    });
  }

  if (petWrap) {
    petWrap.addEventListener('click', function () {
      if (sleeping) { wake(); return; }
      if (gameOn) return;
      if (djOn) { exitDj(); return; }
      if (activeChar()) { charTap(); return; }
      if (typeof aiPetTap === 'function' && aiPetTap()) { return; }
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
  function loadSettings() {
    var raw = load(KEY_SET), v = null;
    if (raw) { try { v = JSON.parse(raw); } catch (e) { v = null; } }
    if (v && v.v === 2 && v.sections) { S = v; }

    S.design = S.design || {};
    ['main', 'friends', 'soft'].forEach(function (k) {
      if (!S.sections[k]) { S.sections[k] = { characters: [], outfits: [] }; }
      if (!S.sections[k].characters) { S.sections[k].characters = []; }
      if (!S.sections[k].outfits) { S.sections[k].outfits = []; }
      S.sections[k].characters.forEach(function (c) {
        if (!c.outfits) { c.outfits = []; }
        if (!c.lines) { c.lines = []; }
      });
    });
    if (!S.cur) { S.cur = { main: null, friends: null, soft: null }; }
    if (!S.worn) { S.worn = { main: 'base', friends: 'base', soft: 'base' }; }
    if (!S.active || !S.sections[S.active]) { S.active = 'main'; }

    var main = S.sections.main;
    var hasDiaa = false;
    main.characters.forEach(function (c) { if (c.id === 'diaa') { hasDiaa = true; } });
    if (!hasDiaa) { main.characters.unshift(diaaCharacter()); }

    Object.keys(S.cur).forEach(function (k) {
      var sec = S.sections[k];
      if (S.cur[k] && !sec.characters.some(function (c) { return c.id === S.cur[k]; })) { S.cur[k] = null; }
    });
  }

  function migrateOld() {
    var raw = load('cantona.outfits.v1');
    if (raw) {
      try {
        var arr = JSON.parse(raw) || [];
        arr.forEach(function (o) {
          if (o && o.data) {
            S.sections.main.outfits.push({
              id: o.id || ('o' + Date.now().toString(36)),
              name: o.name || 'لبس',
              key: putImage(o.data)
            });
          }
        });
      } catch (e) {}
      try {
        localStorage.removeItem('cantona.outfits.v1');
        localStorage.removeItem('cantona.worn.v1');
      } catch (e) {}
    }
    var bg = load(KEY_BG);
    if (bg && bg.indexOf('data:') === 0) {
      S.design.bgKey = putImage(bg);
      try { localStorage.removeItem(KEY_BG); } catch (e) {}
    }
  }

  function hydrateAssets() {
    return DB.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return DB.get(k).then(function (v) { return { k: k, v: v }; });
      }));
    }).then(function (rows) {
      rows.forEach(function (r) {
        var v = r.v;
        if (!v || !v.kind) { return; }
        if (v.kind === 'img') { ASSETS[r.k] = v.data; ASSET_KIND[r.k] = 'img'; }
        else if (v.kind === 'audio') {
          try { ASSETS[r.k] = URL.createObjectURL(v.data); } catch (e) { ASSETS[r.k] = ''; }
          ASSET_KIND[r.k] = 'audio';
        }
      });
    }).catch(function () {});
  }

  function switchSection(key) {
    if (!S.sections[key]) { return; }
    S.active = key;
    saveSettings();
    applyScene();
    renderSectionBar();
    renderWardrobe();
    closePeople();
    var c = activeChar();
    say(c ? ('قسم ' + SECTION_NAMES[key] + '. ' + c.name + ' معاك.') : ('قسم ' + SECTION_NAMES[key] + '.'), null, 5000);
  }

  function wireEditor() {
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function (ev) { ev.stopPropagation(); openEditor('design'); });
    }
    if (editorClose) {
      editorClose.addEventListener('click', function (ev) { ev.stopPropagation(); saveSettings(); closeEditor(); });
    }
    if (editorTabs) {
      [].slice.call(editorTabs.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          editorTab = b.dataset.tab;
          renderEditor();
        });
      });
    }
    if (sectionBar) {
      [].slice.call(sectionBar.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (b.dataset && b.dataset.sec) { switchSection(b.dataset.sec); }
        });
      });
    }
    if (peopleChip) {
      peopleChip.addEventListener('click', function (ev) { ev.stopPropagation(); openPeople(); });
    }
    var peopleCloseBtn = $('peopleClose');
    if (peopleCloseBtn) {
      peopleCloseBtn.addEventListener('click', function (ev) { ev.stopPropagation(); closePeople(); });
    }
    if (people) {
      people.addEventListener('click', function (ev) { if (ev.target === people) { closePeople(); } });
    }
    if (editor) {
      editor.addEventListener('click', function (ev) { if (ev.target === editor) { saveSettings(); closeEditor(); } });
    }
  }

  function boot() {
    loadSettings();
    if (!load(KEY_SET)) { migrateOld(); }
    wireEditor();
    applyDesign();
    renderSectionBar();
    applyScene();
    if (typeof catBoot === 'function') { catBoot(); }
    if (typeof prayBoot === 'function') { prayBoot(); }
    if (typeof aiBoot === 'function') { aiBoot(); }
    if (typeof notesBoot === 'function') { notesBoot(); }
    saveSettings();
    say(LINES.greet, [{ label: 'تمام', act: hideBubble }], 12000);
    hydrateAssets().then(function () {
      applyScene();
      renderWardrobe();
      renderSectionBar();
    });
  }

  boot();
})();

    var bgState = el('span', 'edSub', draft.bg ? 'في خلفية' : 'مفيش خلفية');
    var bgPick = fileInput('image/*');
    bgPick.addEventListener('change', function () {
      var f = bgPick.files && bgPick.files[0];
      if (!f) return;
      bgState.textContent = 'بنجهز الخلفية...';
      prepBackdrop(f, function (data) {
        if (!data) { bgState.textContent = 'الصورة دي مش طالعة'; return; }
        if (draft.bg) { dropAsset(draft.bg); }
        draft.bg = putImage(data);
        bgState.textContent = 'الخلفية اتظبطت';
      });
    });
    editorBody.appendChild(field('خلفية الشخصية (اختياري)', bgPick));
    editorBody.appendChild(bgState);

    var row = el('div', 'edRow');
    row.appendChild(button('حفظ', 'edBtn', function () {
      draft.name = (name.value || '').trim() || 'شخصية';
      draft.lines = (lines.value || '').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s.length; });
      if (isNew) { sec.characters.push(draft); }
      else {
        var i;
        for (i = 0; i < sec.characters.length; i++) {
          if (sec.characters[i].id === draft.id) { sec.characters[i] = draft; break; }
        }
      }
      saveSettings();
      if (S.active === secKey) { applyScene(); renderSectionBar(); }
      renderEditor();
    }));
    row.appendChild(button('رجوع', 'edBtn2', function () { renderEditor(); }));
    editorBody.appendChild(row);
  }

  /* ---------- تبويب اللبس ---------- */
  function renderDressTab() {
    var sec = activeSection();
    var c = activeChar();
    editorBody.appendChild(el('h3', 'edH3', 'اللبس في ' + SECTION_NAMES[S.active]));
    editorBody.appendChild(el('p', 'edHint', 'اللبس بيتبع الشخصية اللي واقفة دلوقتي. غيّر الشخصية من شريط الأقسام تحت، وبعدين ضيف لبسها من هنا أو من الدولاب.'));

    var who = el('div', 'edSub', c ? ('الشخصية الحالية: ' + c.name) : 'دلوقتي cantona لوحده');
    editorBody.appendChild(who);

    var grid = el('div', 'outfitGrid');
    var list = outfitList(), i;
    for (i = 0; i < list.length; i++) {
      (function (o) {
        var card = el('div', 'outfit');
        var im = document.createElement('img');
        im.src = outfitSrc(o);
        im.alt = '';
        var sp = el('span', '', o.name || 'لبس');
        var del = el('button', 'outfitDel', '\u00d7');
        del.addEventListener('click', function (ev) {
          ev.stopPropagation();
          dropAsset(o.key);
          list.splice(i, 1);
          if (wornId() === o.id) { S.worn[S.active] = 'base'; }
          saveSettings(); applyScene(); renderEditor();
        });
        card.appendChild(del);
        card.appendChild(im);
        card.appendChild(sp);
        editorBody.appendChild(grid);
        grid.appendChild(card);
      })(list[i]);
    }
    editorBody.appendChild(grid);
    if (!list.length) { editorBody.appendChild(el('p', 'edHint', 'مفيش لبس لسه للشخصية دي.')); }

    editorBody.appendChild(button('+ ضيف لبس من صورك', 'outfitAdd', function () {
      if (outfitInput) { outfitInput.click(); }
    }));
    if (sec.characters.length) {
      editorBody.appendChild(el('p', 'edHint', 'ملاحظة: «البالطو» و«حقنة» بتوع cantona نفسه، بيظهروا لما يكون لوحده.'));
    }
  }

  /* ---------- تجهيز صور الشخصيات والخلفيات ---------- */
  function prepCharImage(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (h > 700) { k = 700 / h; w = Math.round(w * k); h = 700; }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.imageSmoothingEnabled = false;
        x.drawImage(img, 0, 0, c.width, c.height);
        var data = x.getImageData(0, 0, c.width, c.height);
        keyOut(data.data, c.width, c.height);
        x.putImageData(data, 0, 0);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/png'));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  function prepBackdrop(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  /* ---------- ليو القط ---------- */
  var CAT_ART = {
    idle: 'cat-idle.png', tailup: 'cat-tailup.png', lookup: 'cat-lookup.png',
    happy: 'cat-happy.png', sleep: 'cat-sleep.png', crouch: 'cat-crouch.png',
    run: 'cat-run.png', jump: 'cat-jump.png', beg: 'cat-beg.png', wave: 'cat-wave.png',
    cry: 'cat-cry.png', angry: 'cat-angry.png', surprise: 'cat-surprise.png',
    eat: 'cat-eat.png', bowl: 'cat-bowl.png'
  };
  var CAT_HUNGER_MS = 12 * 60 * 1000;
  var CAT_CRY_GAP_MS = 120 * 1000;
  var CAT_MEOW = [
    'ليو جعان يا محمود. حطله الأكل.',
    'مياو. مياو. أنا مش لاقي حاجة آكلها.',
    'ليو قاعد جنب الطبق ومستني.'
  ];
  var CAT_FED = [
    'ليو أكل وشبع. شكرًا يا محمود.',
    'خلص الأكل. ليو رجع مبسوط.'
  ];
  var CAT_PET = ['مياو.', 'ليو بيحبك.', 'خرخرة... ليو مبسوط.'];

  var catAudio = null, catBusy = false, catLastCry = 0, catCryFlip = false, catPoseTimer = null, catHappyUntil = 0;

  function catState() {
    if (!S.cat) { S.cat = { on: true, fedAt: Date.now(), sound: null }; }
    if (typeof S.cat.on !== 'boolean') { S.cat.on = true; }
    if (!S.cat.fedAt) { S.cat.fedAt = Date.now(); }
    return S.cat;
  }

  function catHungry() { return (Date.now() - catState().fedAt) >= CAT_HUNGER_MS; }

  function catImg() { return $('cat'); }
  function catBowl() { return $('catBowl'); }

  function catPose(name) {
    var im = catImg();
    if (!im) return;
    var src = CAT_ART[name] || CAT_ART.idle;
    if (im.getAttribute('data-pose') === name) return;
    im.setAttribute('data-pose', name);
    im.src = src;
  }

  function catSoundSrc() { return assetUrl(catState().sound) || 'cat.mp3'; }

  function catPlay() {
    try {
      var src = catSoundSrc();
      if (catAudio && catAudio.dataset.src !== src) { catAudio.pause(); catAudio = null; }
      if (!catAudio) { catAudio = new Audio(src); catAudio.preload = 'auto'; catAudio.dataset.src = src; }
      try { catAudio.currentTime = 0; } catch (e) {}
      var pr = catAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function catSilence() { try { if (catAudio) { catAudio.pause(); } } catch (e) {} }

  function catVisible() { return catState().on && S.active === 'main'; }

  function catRefresh() {
    var im = catImg(), bowl = catBowl();
    if (!im) return;
    var show = catVisible();
    im.hidden = !show;
    if (bowl) { bowl.hidden = !show || catBusy || !catHungry(); }
    if (!show) { catSilence(); return; }
    if (catBusy) return;
    if (catHappyUntil && Date.now() < catHappyUntil) { catPose('happy'); return; }
    if (catHungry()) {
      catPose(catCryFlip ? 'surprise' : 'cry');
    } else {
      catPose('idle');
    }
  }

  function catApply() { catRefresh(); }

  function catTick() {
    if (!catVisible() || catBusy) return;
    if (!catHungry()) { catRefresh(); return; }
    catCryFlip = !catCryFlip;
    catPose(catCryFlip ? 'surprise' : 'cry');
    var now = Date.now();
    if (now - catLastCry >= CAT_CRY_GAP_MS) {
      catLastCry = now;
      catPlay();
      say(pick(CAT_MEOW), null, 5000);
    }
  }

  function catPet() {
    if (!catVisible() || catBusy) return;
    if (catHungry()) { catFeed(); return; }
    catPlay();
    catPose('happy');
    catHappyUntil = Date.now() + 1500;
    say(pick(CAT_PET), null, 3500);
    if (catPoseTimer) { clearTimeout(catPoseTimer); }
    catPoseTimer = setTimeout(function () { catPoseTimer = null; catHappyUntil = 0; if (!catBusy) { catRefresh(); } }, 1500);
  }

  function catFeed() {
    var im = catImg();
    if (!im || im.hidden || catBusy) return;
    catBusy = true;
    catSilence();
    catPose('run');
    var bowl = catBowl();
    if (bowl) { bowl.hidden = true; }
    setTimeout(function () {
      catPose('eat');
      setTimeout(function () {
        catPose('happy');
        catState().fedAt = Date.now();
        saveSettings();
        say(pick(CAT_FED), null, 4500);
        setTimeout(function () {
          catBusy = false;
          catRefresh();
        }, 900);
      }, 3400);
    }, 700);
  }

  /* كارت ليو في «مين معاك؟» */
  function catPeopleCard() {
    var on = catState().on;
    var card = document.createElement('div');
    card.className = 'outfit' + (on ? ' on' : '');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    var sp = document.createElement('span');
    sp.textContent = 'ليو';
    card.appendChild(im);
    card.appendChild(sp);
    card.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var c = catState();
      c.on = !c.on;
      saveSettings();
      catApply();
      closePeople();
      if (c.on) { catPlay(); say(pick(CAT_PET), null, 3500); }
    });
    return card;
  }

  /* بلوك ليو في تاب الشخصيات */
  function catEditorBlock() {
    var c = catState();
    var wrap = document.createElement('div');
    wrap.appendChild(el('h3', 'edH3', 'ليو القط'));
    wrap.appendChild(el('p', 'edHint', 'ليو بيقف معاك في «معايا». دوس عليه يطلع صوته ويبقى مبسوط، وبعد شوية بيجوع ويعيّط لحد ما تحطله الأكل. أول ما ياكل يسكت ويبقى مبسوط.'));
    var row = el('div', 'edItem');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    row.appendChild(im);
    var info = el('div', 'edItemInfo');
    info.appendChild(el('b', '', 'ليو'));
    info.appendChild(el('span', 'edSub', 'صوته' + (c.sound ? ' (مغيّر)' : ' (الأصلي)')));
    row.appendChild(info);
    wrap.appendChild(row);

    var sndPick = fileInput('audio/*');
    sndPick.addEventListener('change', function () {
      var f = sndPick.files && sndPick.files[0];
      if (!f) return;
      if (c.sound) { dropAsset(c.sound); }
      c.sound = putAudio(f);
      saveSettings();
      renderEditor();
    });
    wrap.appendChild(field('غيّر صوت ليو', sndPick));

    var btns = el('div', 'edRow');
    btns.appendChild(button(c.on ? 'شيل ليو من قدامك' : 'خلّي ليو معاك', 'edBtn', function () {
      var st = catState();
      st.on = !st.on;
      saveSettings();
      catApply();
      renderEditor();
    }));
    btns.appendChild(button('سمّع صوته', 'edBtn2', function () { catPlay(); }));
    wrap.appendChild(btns);
    return wrap;
  }

  function catBoot() {
    var im = catImg(), bowl = catBowl();
    catState();
    if (im) { im.addEventListener('click', function (ev) { ev.stopPropagation(); catPet(); }); }
    if (bowl) { bowl.addEventListener('click', function (ev) { ev.stopPropagation(); catFeed(); }); }
    setInterval(catTick, 15000);
    catApply();
    setTimeout(function () { if (catHungry()) { catLastCry = 0; catTick(); } }, 1500);
  }

  /* ---------- مواقيت الصلاة والتذكير ---------- */
  function dsin(d) { return Math.sin(d * Math.PI / 180); }
  function dcos(d) { return Math.cos(d * Math.PI / 180); }
  function dtan(d) { return Math.tan(d * Math.PI / 180); }
  function darcsin(x) { return Math.asin(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darccos(x) { return Math.acos(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darctan2(y, x) { return Math.atan2(y, x) * 180 / Math.PI; }
  function darccot(x) { return Math.atan(1 / x) * 180 / Math.PI; }
  function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
  function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }

  function julianDay(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPos(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: q / 15 - fixHour(RA) };
  }

  function tzHoursAt(date) { return -date.getTimezoneOffset() / 60; }

  function prayerTimes(date, lat, lng, params) {
    var y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
    var tz = tzHoursAt(new Date(y, m - 1, d, 12, 0, 0));
    var jd = julianDay(y, m, d) - lng / (15 * 24);
    var sp = sunPos(jd);
    var noon = fixHour(12 - sp.eqt - lng / 15);
    function T(angle) {
      var c = (-dsin(angle) - dsin(sp.decl) * dsin(lat)) / (dcos(sp.decl) * dcos(lat));
      return darccos(c) / 15;
    }
    var asrAngle = -darccot(params.asr + dtan(Math.abs(lat - sp.decl)));
    var out = {
      fajr: noon - T(params.fajr),
      sunrise: noon - T(0.833),
      dhuhr: noon,
      asr: noon + T(asrAngle),
      maghrib: noon + T(0.833),
      isha: noon + T(params.isha)
    };
    var res = {};
    Object.keys(out).forEach(function (k) { res[k] = fixHour(out[k] + tz); });
    return res;
  }

  var PRAY_NAMES = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  var PRAY_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var PRAY_PARAMS = { fajr: 19.5, isha: 17.5, asr: 1 };   // الهيئة المصرية العامة للمساحة
  var ADHANS = [
    { id: 'adhan-1.mp3', name: 'أذان ١' },
    { id: 'adhan-2.mp3', name: 'أذان ٢' },
    { id: 'adhan-3.mp3', name: 'أذان ٣' }
  ];

  var prayAudio = null, praySprite = null, prayFired = {}, prayTimer = null,
      nabiLast = 0, istighfarLast = 0, prayerCache = null, prayerCacheDay = '';

  function prayState() {
    if (!S.prayer) { S.prayer = {}; }
    var p = S.prayer;
    if (typeof p.on !== 'boolean') { p.on = true; }
    if (typeof p.sound !== 'boolean') { p.sound = true; }
    if (!p.adhan) { p.adhan = 'adhan-1.mp3'; }
    if (typeof p.nabi !== 'boolean') { p.nabi = true; }
    if (typeof p.istighfar !== 'boolean') { p.istighfar = true; }
    if (typeof p.lat !== 'number') { p.lat = 31.1387; }
    if (typeof p.lng !== 'number') { p.lng = 30.6470; }
    if (!p.city) { p.city = 'دسوق'; }
    if (typeof p.nabiEvery !== 'number') { p.nabiEvery = 60; }
    if (typeof p.istighfarEvery !== 'number') { p.istighfarEvery = 90; }
    return p;
  }

  function todayTimes() {
    var d = new Date();
    var key = d.toDateString();
    if (prayerCache && prayerCacheDay === key) { return prayerCache; }
    var p = prayState();
    prayerCache = prayerTimes(d, p.lat, p.lng, PRAY_PARAMS);
    prayerCacheDay = key;
    return prayerCache;
  }

  function hm(h) {
    var t = Math.round(h * 60);
    var hh = Math.floor(t / 60) % 24, mm = t % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function nextPrayer() {
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (t[k] > nowH + 1 / 60) { return { key: k, at: t[k] }; }
    }
    return { key: 'fajr', at: t.fajr + 24 };
  }

  function playAdhan() {
    var p = prayState();
    if (!p.sound) { return; }
    try {
      if (prayAudio) { prayAudio.pause(); }
      prayAudio = new Audio(p.adhan);
      prayAudio.volume = 1;
      var pr = prayAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function stopAdhan() { try { if (prayAudio) { prayAudio.pause(); prayAudio.currentTime = 0; } } catch (e) {} }

  function playNabiSound() {
    try {
      var a = new Audio('salat-alan-nabi.mp3');
      var pr = a.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function galabeyaPraySrc() {
    var w = wornId();
    if (w === 'galabeyaBlack') { return 'galabeya-black-pray.png'; }
    return 'galabeya-white-pray.png';
  }

  function startPrayer(name, key) {
    var p = prayState();
    praySprite = galabeyaPraySrc();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('وقت ' + name + ' يا محمود. قوم صلّي.', [{ label: 'صلّيت', act: endPrayer }], 60000);
    playAdhan();
    if (key) { prayFired[key] = true; }
  }

  function endPrayer() {
    praySprite = null;
    stopAdhan();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('ربنا يتقبل يا محمود.', null, 6000);
  }

  function prayTick() {
    var p = prayState();
    if (!p.on) { return; }
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (k === 'sunrise') { continue; }
      if (nowH >= t[k] && nowH < t[k] + 2 / 60 && !prayFired[k + prayerCacheDay]) {
        startPrayer(PRAY_NAMES[k], k + prayerCacheDay);
        return;
      }
    }
    if (p.nabi) {
      var gap = p.nabiEvery * 60 * 1000;
      if (!nabiLast) { nabiLast = Date.now(); }
      if (Date.now() - nabiLast >= gap) {
        nabiLast = Date.now();
        playNabiSound();
        say(pick(['صلّي على النبي ﷺ', 'صلّي على النبي يا محمود ﷺ', 'اللهم صلّ على محمد ﷺ']), null, 9000);
        return;
      }
    }
    if (p.istighfar) {
      var gap2 = p.istighfarEvery * 60 * 1000;
      if (!istighfarLast) { istighfarLast = Date.now(); }
      if (Date.now() - istighfarLast >= gap2) {
        istighfarLast = Date.now();
        say(pick(['استغفر الله', 'استغفر الله العظيم', 'استغفر الله واتوب إليه']), null, 9000);
      }
    }
  }

  function askLocation() {
    var p = prayState();
    if (!navigator.geolocation) { return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      p.lat = Math.round(pos.coords.latitude * 10000) / 10000;
      p.lng = Math.round(pos.coords.longitude * 10000) / 10000;
      prayerCache = null; prayerCacheDay = '';
      saveSettings();
      if (editor && !editor.hidden && editorTab === 'pray') { renderEditor(); }
      say('ظبطت المواقيت على مكانك الحالي.', null, 5000);
    }, function () {
      say('مقدرتش أعرف مكانك. المواقيت محسوبة على ' + prayState().city + '.', null, 6000);
    }, { timeout: 8000, maximumAge: 600000 });
  }

  /* ---------- تبويب الصلاة في الإعدادات ---------- */
  function renderPrayTab() {
    var p = prayState();
    editorBody.appendChild(el('h3', 'edH3', 'الصلاة والتذكير'));
    editorBody.appendChild(el('p', 'edHint', 'كانتونا بينبهك في وقت كل صلاة، وبيصلي بالجلابية. المواقيت محسوبة على مكانك.'));

    var onBtn = button(p.on ? 'التذكير شغال ✓' : 'التذكير مقفول', 'edBtn', function () {
      p.on = !p.on; saveSettings(); renderEditor();
    });
    var sndBtn = button(p.sound ? 'الأذان بصوت ✓' : 'الأذان من غير صوت', 'edBtn2', function () {
      p.sound = !p.sound; saveSettings(); renderEditor();
    });
    var row = el('div', 'edRow');
    row.appendChild(onBtn); row.appendChild(sndBtn);
    row.appendChild(button('حدّد مكاني', 'edBtn2', function () { askLocation(); }));
    editorBody.appendChild(row);

    var t = todayTimes();
    var list = el('div', 'prayTimes');
    PRAY_ORDER.forEach(function (k) {
      var item = el('div', 'prayTime');
      item.appendChild(el('b', '', PRAY_NAMES[k]));
      item.appendChild(el('span', '', hm(t[k])));
      list.appendChild(item);
    });
    editorBody.appendChild(list);
    editorBody.appendChild(el('p', 'edHint', 'المواقيت على ' + p.city + ' (' + p.lat.toFixed(2) + ', ' + p.lng.toFixed(2) + ').'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    ADHANS.forEach(function (a) {
      var o = document.createElement('option');
      o.value = a.id; o.textContent = a.name;
      if (p.adhan === a.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { p.adhan = sel.value; saveSettings(); playAdhan(); });
    editorBody.appendChild(field('صوت الأذان', sel));

    var r2 = el('div', 'edRow');
    r2.appendChild(button('جرّب الأذان والصلاة', 'edBtn', function () { startPrayer('الظهر', null); }));
    r2.appendChild(button('اسمع الصلاة على النبي', 'edBtn2', function () { playNabiSound(); say('صلّي على النبي ﷺ', null, 6000); }));
    editorBody.appendChild(r2);

    var r3 = el('div', 'edRow');
    r3.appendChild(button(p.nabi ? 'الصلاة على النبي كل ساعة ✓' : 'الصلاة على النبي مقفولة', 'edBtn2', function () {
      p.nabi = !p.nabi; saveSettings(); renderEditor();
    }));
    r3.appendChild(button(p.istighfar ? 'الاستغفار كل ساعة ونص ✓' : 'الاستغفار مقفول', 'edBtn2', function () {
      p.istighfar = !p.istighfar; saveSettings(); renderEditor();
    }));
    editorBody.appendChild(r3);

    var nb = textInput(String(p.nabiEvery), '60');
    nb.type = 'number';
    nb.addEventListener('change', function () { p.nabiEvery = Math.max(5, parseInt(nb.value, 10) || 60); saveSettings(); });
    var ib = textInput(String(p.istighfarEvery), '90');
    ib.type = 'number';
    ib.addEventListener('change', function () { p.istighfarEvery = Math.max(5, parseInt(ib.value, 10) || 90); saveSettings(); });
    var r4 = el('div', 'edRow');
    r4.appendChild(field('كل كام دقيقة: الصلاة على النبي', nb));
    r4.appendChild(field('كل كام دقيقة: الاستغفار', ib));
    editorBody.appendChild(r4);
  }

  function prayBoot() {
    prayState();
    nabiLast = Date.now();
    istighfarLast = Date.now();
    setInterval(prayTick, 20000);
    setTimeout(prayTick, 3000);
  }

  /* ---------- موديل الذكاء الاصطناعي ---------- */
  var AI_MODELS = [
    { id: 'gemini-flash-lite-latest', name: 'Flash Lite (الأسرع والأرخص، الافتراضي)' },
    { id: 'gemini-flash-latest', name: 'Flash (أقوى شوية وأبطأ)' },
    { id: 'gemini-pro-latest', name: 'Pro (الأذكى وأغلى)' }
  ];
  function aiModelOk(m) {
    var i;
    for (i = 0; i < AI_MODELS.length; i++) { if (AI_MODELS[i].id === m) { return true; } }
    return false;
  }
  var aiBusy = false;

  function aiState() {
    if (!S.ai) { S.ai = {}; }
    var a = S.ai;
    if (typeof a.on !== 'boolean') { a.on = false; }
    if (!aiModelOk(a.model)) { a.model = 'gemini-flash-lite-latest'; }
    if (typeof a.key !== 'string') { a.key = ''; }
    if (typeof a.about !== 'string') { a.about = ''; }
    return a;
  }

  function aiReady() { var a = aiState(); return a.on && a.key.length > 10; }

  function aiAsk(character, userText) {
    var a = aiState();
    var sys = 'انت ' + (character.name || 'شخصية') + '، صاحب محمود المصري. اتكلم بالعامية المصرية، ردودك قصيرة (سطر أو سطرين)، ودمك خفيف. متقولش انك موديل ذكاء اصطناعي.';
    if (a.about && a.about.trim()) {
      sys += '\n\nحاجات محمود كتبها عشان تعرفها عنه واستخدمها في كلامك من غير ما تقول انه قالهالك: ' + a.about.trim().slice(0, 4000);
    }
    var body = {
      systemInstruction: { parts: [{ text: sys }] },
      contents: [{ role: 'user', parts: [{ text: userText }] }],
      generationConfig: { maxOutputTokens: 120, temperature: 0.9 }
    };
    var ctl = null, to = null;
    try { ctl = new AbortController(); to = setTimeout(function () { ctl.abort(); }, 20000); } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + a.model + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { if (to) { clearTimeout(to); } return r.json(); }).then(function (j) {
      var t = '', parts = [], i;
      try { parts = j.candidates[0].content.parts || []; } catch (e) { parts = []; }
      for (i = 0; i < parts.length; i++) { if (parts[i] && parts[i].text) { t += parts[i].text; } }
      if (!t && j.error) { t = ''; }
      return (t || '').trim();
    });
  }

  function aiSpeak(c, prompt) {
    if (!aiReady() || !c || !c.ai || aiBusy) { return false; }
    aiBusy = true;
    aiAsk(c, prompt || 'قول حاجة لمحمود').then(function (txt) {
      aiBusy = false;
      if (txt) { say(txt, null, 12000); } else { charLine(c, true); }
    }).catch(function () {
      aiBusy = false;
      charLine(c, true);
    });
    return true;
  }

  function aiCharButton(secKey, c) {
    var b = button((c.ai ? 'الموديل ✓' : 'الموديل ✗'), 'edBtn2', function () {
      c.ai = !c.ai;
      saveSettings();
      renderEditor();
    });
    return b;
  }

  function renderAiTab() {
    var a = aiState();
    editorBody.appendChild(el('h3', 'edH3', 'موديل الذكاء الاصطناعي'));
    editorBody.appendChild(el('p', 'edHint', 'لما تشغّله، الشخصيات اللي عليها علامة ✓ بترد بكلام من الموديل بدل الجمل الثابتة. محتاج مفتاح من جوجل (مجاني) عشان يشتغل.'));

    editorBody.appendChild(button(a.on ? 'الموديل شغال على البرنامج كله ✓' : 'الموديل مقفول', 'edBtn', function () {
      a.on = !a.on; saveSettings(); renderEditor();
    }));

    var keyIn = textInput(a.key, 'الصق مفتاح جوجل هنا');
    keyIn.type = 'password';
    keyIn.addEventListener('change', function () { a.key = keyIn.value.trim(); saveSettings(); });
    editorBody.appendChild(field('مفتاح Google AI Studio', keyIn));

    var about = document.createElement('textarea');
    about.className = 'edAbout';
    about.rows = 5;
    about.placeholder = 'اكتب هنا أي حاجة عايز الموديل يعرفها عنك: اسمك، كلية إيه، بتحب إيه، بتكره إيه، امتحاناتك، أصحابك...';
    about.value = a.about || '';
    about.addEventListener('input', function () {
      a.about = about.value.slice(0, 4000);
      saveSettings();
    });
    editorBody.appendChild(field('الموديل يعرف عنك', about));
    editorBody.appendChild(el('p', 'edHint', 'الكلام ده بيتحفظ على الآيباد بس، وبيتبعت لجوجل مع كل رسالة عشان كانتونا يرد وهو فاهمك. سيبها فاضية لو مش عايز.'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    AI_MODELS.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m.id; o.textContent = m.name;
      if (a.model === m.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { a.model = sel.value; saveSettings(); });
    editorBody.appendChild(field('الموديل', sel));

    editorBody.appendChild(el('p', 'edHint', aiReady() ? 'المفتاح متسجل والشكل جاهز.' : 'لسه محتاج مفتاح. هاته من aistudio.google.com/apikey والصقه فوق.'));

    var row = el('div', 'edRow');
    row.appendChild(button('جرّب رد من الموديل', 'edBtn2', function () {
      var c = activeChar() || (activeSection().characters[0]);
      if (!aiReady()) { say('الموديل لسه مش متظبط. هات المفتاح من الإعدادات.', null, 6000); return; }
      if (!c) { say('مفيش شخصية واقفة أجرّب عليها.', null, 5000); return; }
      if (!c.ai) { c.ai = true; saveSettings(); }
      aiSpeak(c, 'قول لمحمود حاجة حلوة قصيرة');
    }));
    editorBody.appendChild(row);
  }

  var CANTONA = { name: 'كانتونة', ai: true };

  function aiCantona(text) {
    if (!aiReady()) { return false; }
    aiAsk(CANTONA, text).then(function (t) {
      if (t) { say(t, null, 14000); }
    }).catch(function () {});
    return true;
  }

  function aiPetTap() {
    if (!aiReady()) { return false; }
    return aiCantona('محمود لمسك دلوقتي. قوله حاجة قصيرة ولطيفة');
  }

  function aiApply() {
    var bar = $('chatBar');
    if (!bar) { return; }
    bar.hidden = !aiReady();
  }

  function aiBoot() {
    aiState();
    var bar = $('chatBar'), input = $('chatInput');
    if (bar && input) {
      bar.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var text = (input.value || '').trim();
        if (!text) { return; }
        input.value = '';
        if (!aiReady()) { say('الموديل لسه مش متظبط. حط المفتاح من الإعدادات.', null, 6000); return; }
        say('...', null, 14000);
        aiAsk(CANTONA, text).then(function (t) {
          say(t || 'معلش، مخي وقع. جرب تاني.', null, 14000);
        }).catch(function () {
          say('مش قادر أوصل للموديل دلوقتي.', null, 8000);
        });
      });
    }
    aiApply();
  }

  /* ---------- الملازم: PDF أو صور محاضرة، وكانتونة يجاوب منها ---------- */
  /* الملازم بتستخدم Flash (أقوى من Lite اللي البرنامج شغال عليه).
     لو Flash واقع، بننزل على اللي بعده ونقوله بصراحة. */
  var NOTES_MODELS = ['gemini-flash-latest', 'gemini-3.5-flash', 'gemini-flash-lite-latest'];
  var PDFJS_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  var NOTES_CTX = 45000;                        /* أقصى عدد حروف تتبعت للموديل في المرة */
  var NOTES_MAX_BYTES = 25 * 1024 * 1024;       /* أكتر من كده نقوله قسّمها */
  var NOTES_INLINE_BYTES = 12 * 1024 * 1024;    /* أقصى حجم يتبعت كملف للموديل */
  var NOTES_MAX_PHOTOS = 6;
  var notesDoc = null;   /* { kind:'pdf'|'photos', name, pages:[{n,text}], photos:[dataUrl], blob, chars } */
  var notesBusy = false;

  function notesState() {
    if (!S.notes) { S.notes = {}; }
    var n = S.notes;
    if (typeof n.key !== 'string') { n.key = ''; }
    if (typeof n.name !== 'string') { n.name = ''; }
    if (typeof n.kind !== 'string') { n.kind = ''; }
    if (typeof n.pages !== 'number') { n.pages = 0; }
    if (typeof n.chars !== 'number') { n.chars = 0; }
    if (typeof n.inline !== 'boolean') { n.inline = false; }
    return n;
  }

  function notesSay(txt) {
    var out = $('notesOut');
    if (!out) { return; }
    out.hidden = false;
    out.textContent = txt;
    out.scrollTop = 0;
  }

  function notesFoot(txt) {
    var out = $('notesOut');
    if (!out || !txt) { return; }
    var f = document.createElement('small');
    f.className = 'notesFoot';
    f.textContent = txt;
    out.appendChild(document.createTextNode('\n\n'));
    out.appendChild(f);
  }

  function notesRender() {
    var st = $('notesStatus'), n = notesState();
    if (!st) { return; }
    if (notesDoc && n.key) {
      var d = notesDoc, line;
      if (d.kind === 'photos') {
        line = (d.photos || []).length + ' صورة من المحاضرة';
      } else {
        line = (d.pages || []).length + ' صفحة';
        if (d.inline) { line += ' · ملزمة مصوّرة (هتتبعت للموديل زي ما هي)'; }
        else if ((d.chars || 0) < 300) { line += ' · مش لاقي نص فيها'; }
      }
      st.textContent = 'الملزمة الحالية: ' + (n.name || 'بدون اسم') + ' — ' + line;
    } else {
      st.textContent = 'مفيش ملزمة. اختار PDF من الآيباد أو صوّر صفحات المحاضرة.';
    }
    var clr = $('notesClear');
    if (clr) { clr.hidden = !n.key; }
  }

  /* ---------- قراءة الـ PDF ---------- */
  /* العامل بتاع pdf.js لازم يتحمّل كنص ويتعمل منه blob، لأن المتصفح بيرفض
     worker من نطاق تاني (زي CDN) */
  function notesWorker(cb) {
    if (window.__notesWorkerUrl) { cb(window.__notesWorkerUrl); return; }
    var done = false;
    function fin(url) { if (!done) { done = true; cb(url); } }
    setTimeout(function () { fin(PDFJS_WORKER); }, 12000);
    fetch(PDFJS_WORKER).then(function (r) { return r.text(); }).then(function (txt) {
      var url = PDFJS_WORKER;
      try { url = URL.createObjectURL(new Blob([txt], { type: 'application/javascript' })); } catch (e) {}
      window.__notesWorkerUrl = url;
      fin(url);
    }).catch(function () { fin(PDFJS_WORKER); });
  }

  function notesLoadPdfJs(cb) {
    if (window.pdfjsLib) {
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(null);
      });
      return;
    }
    var s = document.createElement('script'), done = false;
    s.src = PDFJS_SRC;
    s.onload = function () {
      if (done) { return; }
      done = true;
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(window.pdfjsLib ? null : 'bad');
      });
    };
    s.onerror = function () { if (!done) { done = true; cb('net'); } };
    document.head.appendChild(s);
    setTimeout(function () { if (!done) { done = true; cb('net'); } }, 20000);
  }

  function notesExtract(file, cb) {
    notesLoadPdfJs(function (err) {
      if (err) { cb(err); return; }
      var fr = new FileReader();
      fr.onerror = function () { cb('bad'); };
      fr.onload = function () {
        var doc;
        try {
          doc = window.pdfjsLib.getDocument({ data: new Uint8Array(fr.result), disableFontFace: true });
        } catch (e) { cb('bad'); return; }
        doc.promise.then(function (pdf) {
          var total = Math.min(pdf.numPages, 150), pages = [], i = 1;
          function step() {
            if (i > total) { cb(null, { pages: pages, numPages: pdf.numPages }); return; }
            pdf.getPage(i).then(function (p) {
              return p.getTextContent().then(function (tc) {
                var txt = (tc.items || []).map(function (it) { return it.str || ''; }).join(' ');
                pages.push({ n: i, text: txt.replace(/\s+/g, ' ').trim() });
              });
            }).catch(function () { pages.push({ n: i, text: '' }); }).then(function () { i++; step(); });
          }
          step();
        }).catch(function () { cb('bad'); });
      };
      fr.readAsArrayBuffer(file);
    });
  }

  function notesSave(rec) {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    var key = newKey();
    return DB.put(key, rec).then(function (ok) {
      if (!ok) { notesSay('مش قادر أحفظ الملزمة على الجهاز. جرّب تاني أو مساحة الجهاز بقت ضيقة.'); return false; }
      n.key = key;
      n.name = rec.name || '';
      n.kind = rec.kind;
      n.pages = (rec.pages || []).length || (rec.photos || []).length;
      n.chars = rec.chars || 0;
      n.inline = !!rec.inline;
      saveSettings();
      notesDoc = rec;
      notesRender();
      return true;
    });
  }

  function notesTakePdf(file) {
    var n = notesState(), mb;
    if (!file) { return; }
    if (file.size > NOTES_MAX_BYTES) {
      mb = Math.round(file.size / 1048576);
      notesSay('الملزمة دي ' + mb + ' ميجا، كبيرة أوي. قسّمها لجزئين وارفع الجزء اللي محتاجه، أو صوّر الصفحات اللي عايزها.');
      return;
    }
    notesSay('بقرا الملزمة...');
    notesExtract(file, function (err, res) {
      var pages = [], chars = 0, inline = false;
      if (err || !res) {
        if (file.size > NOTES_INLINE_BYTES) {
          notesSay('الملزمة دي مش مقروءة كملف، وحجمها كبير عشان تتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها.');
          return;
        }
        pages = []; inline = true;
      } else {
        pages = res.pages;
        chars = pages.reduce(function (s, p) { return s + (p.text || '').length; }, 0);
        if (chars < 300) {
          if (file.size > NOTES_INLINE_BYTES) {
            notesSay('الملزمة دي صور مش نص (سكانر)، وحجمها كبير أوي يتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها بالكاميرا وكانتونة هيقراها.');
            return;
          }
          inline = true;
        }
      }
      notesSave({ kind: 'pdf', name: file.name || 'ملزمة', pages: pages, chars: chars, inline: inline, blob: file }).then(function (ok) {
        if (!ok) { return; }
        var d = notesDoc;
        notesSay('الملزمة اتقرأت. ' + (d.pages.length ? d.pages.length + ' صفحة' : '') +
          (inline ? ' ودي ملزمة صور فهتتبعت للموديل زي ما هي وقت السؤال.' : '') +
          '\nاسأل كانتونة أي حاجة فيها، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
        say('الملزمة معايا. اسأل براحتك.', null, 6000);
      });
    });
  }

  function notesShrink(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onerror = function () { cb(null); };
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k = 1;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k));
        c.height = Math.max(1, Math.round(h * k));
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.src = url;
  }

  function notesTakePhotos(files) {
    var list = [].slice.call(files || []).slice(0, NOTES_MAX_PHOTOS);
    if (!list.length) { return; }
    notesSay('بجهّز الصور...');
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        if (!out.length) { notesSay('الصور دي مش طالعة. جرّب تاني.'); return; }
        notesSave({ kind: 'photos', name: list.length + ' صورة محاضرة', photos: out }).then(function (ok) {
          if (!ok) { return; }
          notesSay('الصور جاهزة (' + out.length + '). اسأل كانتونة من المحاضرة، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
          say('المحاضرة معايا. اسأل.', null, 6000);
        });
        return;
      }
      notesShrink(list[i], function (data) {
        if (data) { out.push(data); }
        i++; step();
      });
    }
    step();
  }

  function notesClearDoc() {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    n.key = ''; n.name = ''; n.kind = ''; n.pages = 0; n.chars = 0; n.inline = false;
    saveSettings();
    notesDoc = null;
    notesRender();
    notesSay('مسحت الملزمة من الجهاز.');
  }

  /* ---------- تجهيز الكلام اللي بيتبعت للموديل ---------- */
  function notesWords(q) {
    return (q || '').toLowerCase().replace(/[^\u0621-\u064aa-z0-9\s]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 2; });
  }

  function notesContext(question) {
    var pages = ((notesDoc && notesDoc.pages) || []).filter(function (p) { return (p.text || '').trim().length; });
    if (!pages.length) { return { text: '', used: 0, total: 0 }; }
    var total = pages.reduce(function (s, p) { return s + p.text.length; }, 0);
    if (total <= NOTES_CTX) {
      return {
        text: pages.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
        used: pages.length, total: pages.length
      };
    }
    var words = notesWords(question), scored = pages.map(function (p) {
      var t = p.text.toLowerCase(), sc = 0, i;
      words.forEach(function (w) {
        i = t.indexOf(w);
        while (i >= 0) { sc++; i = t.indexOf(w, i + 1); }
      });
      return { p: p, sc: sc };
    });
    scored.sort(function (a, b) { return b.sc - a.sc; });
    var chosen = [], len = 0;
    for (var k = 0; k < scored.length; k++) {
      if (chosen.length && scored[k].sc === 0) { break; }
      var chunk = '[صفحة ' + scored[k].p.n + '] ' + scored[k].p.text;
      if (chosen.length && len + chunk.length > NOTES_CTX) { break; }
      chosen.push(scored[k].p); len += chunk.length;
    }
    chosen.sort(function (a, b) { return a.n - b.n; });
    return {
      text: chosen.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
      used: chosen.length, total: pages.length
    };
  }

  function notesBlobBase64(blob) {
    return new Promise(function (res) {
      var fr = new FileReader();
      fr.onerror = function () { res(''); };
      fr.onload = function () {
        var s = String(fr.result || ''), i = s.indexOf(',');
        res(i >= 0 ? s.slice(i + 1) : '');
      };
      fr.readAsDataURL(blob);
    });
  }

  function notesInlineParts() {
    var d = notesDoc;
    if (!d) { return Promise.resolve([]); }
    if (d.kind === 'photos') {
      var parts = [];
      (d.photos || []).forEach(function (u) {
        var m = /^data:([^;]+);base64,(.+)$/.exec(u || '');
        if (m) { parts.push({ inline_data: { mime_type: m[1], data: m[2] } }); }
      });
      return Promise.resolve(parts);
    }
    if (!d.inline || !d.blob) { return Promise.resolve([]); }
    return notesBlobBase64(d.blob).then(function (b) {
      return b ? [{ inline_data: { mime_type: 'application/pdf', data: b } }] : [];
    });
  }

  function notesErrorText(j, status) {
    var msg = '';
    try { msg = (j.error && (j.error.message || j.error.status)) || ''; } catch (e) { msg = ''; }
    if (status === 429 || /quota|rate/i.test(msg)) { return 'الحد المجاني للموديل خلص دلوقتي. استنى دقيقة وجرب تاني.'; }
    if (status === 403 || /api key|permission/i.test(msg)) { return 'المفتاح مش مقبول. راجع المفتاح من ⚙️ → الذكاء.'; }
    if (status === 400 && /token|too large|exceed/i.test(msg)) { return 'الملزمة كبيرة على الموديل في مرة واحدة. صوّر جزء منها أو ارفع جزء أصغر.'; }
    return 'الموديل رد بخطأ' + (msg ? ': ' + msg.slice(0, 120) : '') + '. جرب تاني.';
  }

  function notesTryModel(model, parts, maxTok, ms) {
    var a = aiState();
    var body = {
      systemInstruction: { parts: [{ text: 'انت مساعد مذاكرة لمحمود، طالب طب سنة أولى في جامعة كفر الشيخ. بتتكلم بالعامية المصرية، مختصر وواضح، ومبتألفش حاجة مش في الملزمة.' }] },
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { maxOutputTokens: maxTok, temperature: 0.3 }
    };
    var ctl = null, to = null;
    try {
      ctl = new AbortController();
      to = setTimeout(function () { ctl.abort(); }, ms || 22000);
    } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (to) { clearTimeout(to); }
      return r.json().then(function (j) { return { status: r.status, j: j }; });
    }).then(function (res) {
      var j = res.j || {}, t = '', ps = [], i;
      try { ps = j.candidates[0].content.parts || []; } catch (e) { ps = []; }
      for (i = 0; i < ps.length; i++) { if (ps[i] && ps[i].text) { t += ps[i].text; } }
      if (t) { return { text: t.trim(), model: model }; }
      var fin = '';
      try { fin = j.candidates[0].finishReason || ''; } catch (e) {}
      if (fin === 'MAX_TOKENS') { return { err: 'الرد اتقطع. جرب تسأل جزء أصغر من الملزمة.', hard: true }; }
      return { err: notesErrorText(j, res.status), hard: true };
    }).catch(function () {
      if (to) { clearTimeout(to); }
      return { err: 'timeout' };
    });
  }

  function notesCall(parts, maxTok) {
    var i = 0;
    function next() {
      if (i >= NOTES_MODELS.length) {
        return Promise.resolve({ err: 'موديلات جوجل كلها مش راضية ترد دلوقتي (الخدمة مشغولة). جرب تاني بعد دقيقة.' });
      }
      var m = NOTES_MODELS[i];
      i++;
      return notesTryModel(m, parts, maxTok, 22000).then(function (res) {
        if (res.text) { return res; }
        return next();
      });
    }
    return next();
  }

  function notesRun(kind, question) {
    var a = aiState();
    if (!a.on || !a.key || a.key.length < 10) {
      notesSay('الموديل مقفول أو مفيش مفتاح متسجل. شغّله من ⚙️ → الذكاء وحط المفتاح، وبعدها الملازم هتشتغل.');
      return;
    }
    if (!notesDoc || !notesState().key) {
      notesSay('مفيش ملزمة مرفوعة. اختار PDF أو صوّر المحاضرة الأول.');
      return;
    }
    if (notesBusy) { notesSay('استنى شوية، لسه بجاوب على اللي قبله.'); return; }

    var instr, maxTok;
    if (kind === 'quiz') {
      instr = 'اعمل 6 أسئلة اختيار من متعدد من الملزمة دي (أ، ب، ج، د) على شكل امتحان. متكتبش الإجابة تحت كل سؤال. بعد الأسئلة اكتب سطر «الإجابات» وتحته الإجابات الصح، وكل إجابة جانبها رقم صفحتها.';
      maxTok = 1400;
    } else if (kind === 'cards') {
      instr = 'اعمل 8 فلاش كاردز من الملزمة دي. كل واحدة بالشكل ده بالظبط:\nس: ...\nج: ... (صفحة N)\nمن غير أي كلام زيادة.';
      maxTok = 1400;
    } else {
      instr = 'جاوب سؤال محمود من الملزمة اللي معاك بس. لو الإجابة مش موجودة في الملزمة قول: «مش موجود في الملزمة» من غير تخمين. واذكر رقم الصفحة في آخر الإجابة كده: (صفحة 3).';
      maxTok = 700;
    }

    var ctx = notesContext(question || '');
    var useInline = !ctx.text;
    notesBusy = true;
    notesSay('بفكر...');

    var chain;
    if (useInline) {
      chain = notesInlineParts().then(function (iparts) {
        if (!iparts.length) { return { err: 'الملزمة دي مش فيها نص مقروء ومش قادر أبعت صورها. صوّر الصفحات بالكاميرا وجرب.' }; }
        var parts = [{ text: instr }].concat(iparts);
        if (question) { parts.push({ text: 'السؤال: ' + question }); }
        return notesCall(parts, maxTok);
      });
    } else {
      var head = instr + '\n\nالملزمة: «' + (notesState().name || 'ملزمة') + '»\n\n' + ctx.text;
      if (question) { head += '\n\nالسؤال: ' + question; }
      chain = notesCall([{ text: head }], maxTok);
    }

    chain.then(function (res) {
      notesBusy = false;
      if (res.err) { notesSay(res.err); return; }
      notesSay(res.text);
      if (res.model === 'gemini-flash-lite-latest') {
        notesFoot('موديل Flash كان مشغول دلوقتي، فالرد ده من Lite (أضعف شوية). جرّب تاني بعد شوية لو عايز رد أقوى.');
      }
      if (useInline) { notesFoot('رد من صور الملزمة نفسها، مش من نص مستخرج.'); }
      else if (ctx.used < ctx.total) {
        notesFoot('جاوبت من ' + ctx.used + ' صفحة من ' + ctx.total + ' (أقرب الصفحات لسؤالك) عشان الملزمة كبيرة.');
      }
      if (kind === 'ask') { say('الرد في الملزمة فوق ☝️', null, 7000); }
      else if (kind === 'quiz') { say('الأسئلة جاهزة. حل الأول وبعدين بص على الإجابات.', null, 8000); }
      else { say('الفلاش كاردز جاهزة.', null, 7000); }
    }).catch(function (e) {
      notesBusy = false;
      notesSay('مش قادر أوصل للموديل دلوقتي. اتأكد من النت وجرب تاني.');
    });
  }

  /* ---------- تشغيل الشاشة ---------- */
  function notesOpen() {
    var box = $('notes');
    if (!box) { return; }
    box.hidden = false;
    notesRender();
  }
  function notesClose() {
    var box = $('notes');
    if (box) { box.hidden = true; }
  }

  function notesBoot() {
    notesState();
    var btn = $('notesBtn'), box = $('notes'), closeBtn = $('notesClose');
    var pdfIn = $('notesPdfInput'), imgIn = $('notesImgInput');
    if (btn) { btn.addEventListener('click', function (ev) { ev.stopPropagation(); notesOpen(); }); }
    if (closeBtn) { closeBtn.addEventListener('click', function (ev) { ev.stopPropagation(); notesClose(); }); }
    if (box) { box.addEventListener('click', function (ev) { if (ev.target === box) { notesClose(); } }); }
    if (pdfIn) {
      pdfIn.addEventListener('change', function () {
        var f = pdfIn.files && pdfIn.files[0];
        pdfIn.value = '';
        if (f) { notesTakePdf(f); }
      });
    }
    if (imgIn) {
      imgIn.addEventListener('change', function () {
        var fs = imgIn.files;
        imgIn.value = '';
        if (fs && fs.length) { notesTakePhotos(fs); }
      });
    }
    var pickPdf = $('notesPickPdf'), pickImg = $('notesPickImg'), clr = $('notesClear');
    if (pickPdf && pdfIn) { pickPdf.addEventListener('click', function (ev) { ev.stopPropagation(); pdfIn.click(); }); }
    if (pickImg && imgIn) { pickImg.addEventListener('click', function (ev) { ev.stopPropagation(); imgIn.click(); }); }
    if (clr) { clr.addEventListener('click', function (ev) { ev.stopPropagation(); notesClearDoc(); }); }

    var askIn = $('notesAskInput'), askBtn = $('notesAskBtn');
    function doAsk() {
      var q = (askIn && askIn.value || '').trim();
      if (!q) { notesSay('اكتب سؤالك الأول.'); return; }
      if (askIn) { askIn.value = ''; }
      notesRun('ask', q);
    }
    if (askBtn) { askBtn.addEventListener('click', function (ev) { ev.stopPropagation(); doAsk(); }); }
    if (askIn) {
      askIn.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); doAsk(); }
      });
    }
    var quiz = $('notesQuiz'), cards = $('notesCards');
    if (quiz) { quiz.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('quiz', ''); }); }
    if (cards) { cards.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('cards', ''); }); }

    notesRender();
    if (notesState().key) {
      DB.get(notesState().key).then(function (v) {
        if (v) { notesDoc = v; notesRender(); }
      });
    }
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
        if (S.design.bgKey) { dropAsset(S.design.bgKey); }
        S.design.bgKey = putImage(dataUrl);
        saveSettings();
        applySceneBg();
        say(pick(LINES.bgOk));
      });
      try { bgInput.value = ''; } catch (e) {}
    });
  }

  if (petWrap) {
    petWrap.addEventListener('click', function () {
      if (sleeping) { wake(); return; }
      if (gameOn) return;
      if (djOn) { exitDj(); return; }
      if (activeChar()) { charTap(); return; }
      if (typeof aiPetTap === 'function' && aiPetTap()) { return; }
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
  function loadSettings() {
    var raw = load(KEY_SET), v = null;
    if (raw) { try { v = JSON.parse(raw); } catch (e) { v = null; } }
    if (v && v.v === 2 && v.sections) { S = v; }

    S.design = S.design || {};
    ['main', 'friends', 'soft'].forEach(function (k) {
      if (!S.sections[k]) { S.sections[k] = { characters: [], outfits: [] }; }
      if (!S.sections[k].characters) { S.sections[k].characters = []; }
      if (!S.sections[k].outfits) { S.sections[k].outfits = []; }
      S.sections[k].characters.forEach(function (c) {
        if (!c.outfits) { c.outfits = []; }
        if (!c.lines) { c.lines = []; }
      });
    });
    if (!S.cur) { S.cur = { main: null, friends: null, soft: null }; }
    if (!S.worn) { S.worn = { main: 'base', friends: 'base', soft: 'base' }; }
    if (!S.active || !S.sections[S.active]) { S.active = 'main'; }

    var main = S.sections.main;
    var hasDiaa = false;
    main.characters.forEach(function (c) { if (c.id === 'diaa') { hasDiaa = true; } });
    if (!hasDiaa) { main.characters.unshift(diaaCharacter()); }

    Object.keys(S.cur).forEach(function (k) {
      var sec = S.sections[k];
      if (S.cur[k] && !sec.characters.some(function (c) { return c.id === S.cur[k]; })) { S.cur[k] = null; }
    });
  }

  function migrateOld() {
    var raw = load('cantona.outfits.v1');
    if (raw) {
      try {
        var arr = JSON.parse(raw) || [];
        arr.forEach(function (o) {
          if (o && o.data) {
            S.sections.main.outfits.push({
              id: o.id || ('o' + Date.now().toString(36)),
              name: o.name || 'لبس',
              key: putImage(o.data)
            });
          }
        });
      } catch (e) {}
      try {
        localStorage.removeItem('cantona.outfits.v1');
        localStorage.removeItem('cantona.worn.v1');
      } catch (e) {}
    }
    var bg = load(KEY_BG);
    if (bg && bg.indexOf('data:') === 0) {
      S.design.bgKey = putImage(bg);
      try { localStorage.removeItem(KEY_BG); } catch (e) {}
    }
  }

  function hydrateAssets() {
    return DB.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return DB.get(k).then(function (v) { return { k: k, v: v }; });
      }));
    }).then(function (rows) {
      rows.forEach(function (r) {
        var v = r.v;
        if (!v || !v.kind) { return; }
        if (v.kind === 'img') { ASSETS[r.k] = v.data; ASSET_KIND[r.k] = 'img'; }
        else if (v.kind === 'audio') {
          try { ASSETS[r.k] = URL.createObjectURL(v.data); } catch (e) { ASSETS[r.k] = ''; }
          ASSET_KIND[r.k] = 'audio';
        }
      });
    }).catch(function () {});
  }

  function switchSection(key) {
    if (!S.sections[key]) { return; }
    S.active = key;
    saveSettings();
    applyScene();
    renderSectionBar();
    renderWardrobe();
    closePeople();
    var c = activeChar();
    say(c ? ('قسم ' + SECTION_NAMES[key] + '. ' + c.name + ' معاك.') : ('قسم ' + SECTION_NAMES[key] + '.'), null, 5000);
  }

  function wireEditor() {
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function (ev) { ev.stopPropagation(); openEditor('design'); });
    }
    if (editorClose) {
      editorClose.addEventListener('click', function (ev) { ev.stopPropagation(); saveSettings(); closeEditor(); });
    }
    if (editorTabs) {
      [].slice.call(editorTabs.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          editorTab = b.dataset.tab;
          renderEditor();
        });
      });
    }
    if (sectionBar) {
      [].slice.call(sectionBar.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (b.dataset && b.dataset.sec) { switchSection(b.dataset.sec); }
        });
      });
    }
    if (peopleChip) {
      peopleChip.addEventListener('click', function (ev) { ev.stopPropagation(); openPeople(); });
    }
    var peopleCloseBtn = $('peopleClose');
    if (peopleCloseBtn) {
      peopleCloseBtn.addEventListener('click', function (ev) { ev.stopPropagation(); closePeople(); });
    }
    if (people) {
      people.addEventListener('click', function (ev) { if (ev.target === people) { closePeople(); } });
    }
    if (editor) {
      editor.addEventListener('click', function (ev) { if (ev.target === editor) { saveSettings(); closeEditor(); } });
    }
  }

  function boot() {
    loadSettings();
    if (!load(KEY_SET)) { migrateOld(); }
    wireEditor();
    applyDesign();
    renderSectionBar();
    applyScene();
    if (typeof catBoot === 'function') { catBoot(); }
    if (typeof prayBoot === 'function') { prayBoot(); }
    if (typeof aiBoot === 'function') { aiBoot(); }
    if (typeof notesBoot === 'function') { notesBoot(); }
    saveSettings();
    say(LINES.greet, [{ label: 'تمام', act: hideBubble }], 12000);
    hydrateAssets().then(function () {
      applyScene();
      renderWardrobe();
      renderSectionBar();
    });
  }

  boot();
})();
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
  var OUTFIT_H = 340;
  var pal = $('pal'), sectionBar = $('sectionBar'), peopleChip = $('peopleChip'),
      people = $('people'), peopleGrid = $('peopleGrid'),
      settingsBtn = $('settingsBtn'), editor = $('editor'), editorTabs = $('editorTabs'),
      editorBody = $('editorBody'), editorClose = $('editorClose'),
      markTitle = $('markTitle'), markTag = $('markTag');
  var KEY_SET = 'cantona.set.v2';

  /* ---------- التخزين: الصور والأصوات في IndexedDB، والإعدادات الصغيرة في localStorage ---------- */
  var DB = (function () {
    var openP = null;
    function open() {
      if (openP) return openP;
      openP = new Promise(function (res, rej) {
        var req;
        try { req = indexedDB.open('cantona', 1); } catch (e) { rej(e); return; }
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains('assets')) { db.createObjectStore('assets'); }
        };
        req.onsuccess = function () { res(req.result); };
        req.onerror = function () { rej(req.error); };
      });
      return openP;
    }
    function store(mode) {
      return open().then(function (db) { return db.transaction('assets', mode).objectStore('assets'); });
    }
    return {
      put: function (k, v) {
        return store('readwrite').then(function (st) {
          return new Promise(function (res) {
            var r = st.put(v, k);
            r.onsuccess = function () { res(true); };
            r.onerror = function () { res(false); };
          });
        }).catch(function () { return false; });
      },
      get: function (k) {
        return store('readonly').then(function (st) {
          return new Promise(function (res) {
            var r = st.get(k);
            r.onsuccess = function () { res(r.result || null); };
            r.onerror = function () { res(null); };
          });
        }).catch(function () { return null; });
      },
      del: function (k) {
        return store('readwrite').then(function (st) {
          return new Promise(function (res) {
            var r = st.delete(k);
            r.onsuccess = function () { res(true); };
            r.onerror = function () { res(false); };
          });
        }).catch(function () { return false; });
      },
      keys: function () {
        return store('readonly').then(function (st) {
          return new Promise(function (res) {
            var r = st.getAllKeys();
            r.onsuccess = function () { res(r.result || []); };
            r.onerror = function () { res([]); };
          });
        }).catch(function () { return []; });
      }
    };
  })();

  var ASSETS = {}, ASSET_KIND = {};

  function assetUrl(key) { return key ? (ASSETS[key] || '') : ''; }
  function newKey() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }

  function putImage(dataUrl) {
    var key = newKey();
    ASSETS[key] = dataUrl;
    ASSET_KIND[key] = 'img';
    DB.put(key, { kind: 'img', data: dataUrl });
    return key;
  }

  function putAudio(blob) {
    var key = newKey();
    try { ASSETS[key] = URL.createObjectURL(blob); } catch (e) { ASSETS[key] = ''; }
    ASSET_KIND[key] = 'audio';
    DB.put(key, { kind: 'audio', data: blob });
    return key;
  }

  function dropAsset(key) {
    if (!key) return;
    if (ASSET_KIND[key] === 'audio' && ASSETS[key]) { try { URL.revokeObjectURL(ASSETS[key]); } catch (e) {} }
    delete ASSETS[key];
    delete ASSET_KIND[key];
    DB.del(key);
  }

  var SECTION_NAMES = { main: 'معايا', friends: 'الأصدقاء', soft: 'الحتة الطرية' };

  var DIAA_LINES = [
    'حبيب دين امي',
    'مفيش راجل بينزل استيفا',
    'معنديش عيادة انا بقعد على القهوة',
    'الأرض شبه الفطيرة',
    'انا نازل الدنيا عايش ساعتين محدش يصدع دماغي',
    'لو اكلت فراخ هحط الدبوس في طيرك'
  ];

  function diaaCharacter() {
    return {
      id: 'diaa', name: 'ضياء العوضي',
      img: null, imgSrc: 'diaa.png',
      sound: null, soundSrc: 'diaa.mp3',
      lines: DIAA_LINES.slice(),
      bg: null, solo: true, builtin: true, outfits: []
    };
  }

  function freshSettings() {
    return {
      v: 2,
      design: { title: 'cantona', tagline: 'future doctor with F grades', wallA: '#3e9a92', wallB: '#1f5f5a', accent: '#f0a04b', bgKey: null },
      sections: {
        main: { characters: [diaaCharacter()], outfits: [] },
        friends: { characters: [], outfits: [] },
        soft: { characters: [], outfits: [] }
      },
      active: 'main',
      cur: { main: null, friends: null, soft: null },
      worn: { main: 'base', friends: 'base', soft: 'base' }
    };
  }

  var S = freshSettings();

  var coffee = parseInt(load(KEY_COFFEE) || '0', 10) || 0;
  var mode = 'idle';        // idle | study | music | movie
  var mood = null;          // laugh | cry | angry
  var sleeping = false;
  var gameOn = false;
  var current = 'idle', currentSrc = '';
  var wornSprite = null;
  var BUILTIN_OUTFITS = [
    { id: 'coat', name: 'بالطو', src: 'cantona-coat.png' },
    { id: 'galabeyaWhite', name: 'الجلابية البيضا', src: 'galabeya-white-stand.png' },
    { id: 'galabeyaBlack', name: 'الجلابية السودا', src: 'galabeya-black-stand.png' }
  ];
  var actionSprite = null, actionTimer = null, lastPick = {}, charIdx = {}, charAudio = null;
  var poseTimer = null, lineTimer = null, moodTimer = null, modeTimer = null;
  var focusTick = null, focusLeft = 0, midSaid = false;

  coffeeCount.textContent = coffee;

  /* ---------- الصور ---------- */
  function pickLine(list, key) {
    if (!list || !list.length) return '';
    if (list.length === 1) return list[0];
    var i = Math.floor(Math.random() * list.length), n;
    for (n = 0; n < 8 && i === lastPick[key]; n++) { i = Math.floor(Math.random() * list.length); }
    lastPick[key] = i;
    return list[i];
  }

  function srcFor(name) {
    if (praySprite) return praySprite;
    if (actionSprite) return actionSprite;
    var c = activeChar();
    if (c && c.solo) { return charSprite() || ART.idle; }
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
    if (S.design.bgKey) { dropAsset(S.design.bgKey); S.design.bgKey = null; }
    saveSettings();
    applySceneBg();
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

  /* ---------- الدولاب والشخصيات ---------- */
  function activeSection() { return S.sections[S.active] || S.sections.main; }

  function findChar(id) {
    if (!id) return null;
    var list = activeSection().characters, i;
    for (i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
  }

  function activeChar() { return findChar(S.cur[S.active]); }

  function wornId() { return S.worn[S.active] || 'base'; }

  function outfitList() {
    var c = activeChar();
    if (c) { if (!c.outfits) c.outfits = []; return c.outfits; }
    return activeSection().outfits;
  }

  function findOutfit(id) {
    var i, list;
    if (!id || id === 'base') return null;
    if (!activeChar()) {
      for (i = 0; i < BUILTIN_OUTFITS.length; i++) { if (BUILTIN_OUTFITS[i].id === id) return BUILTIN_OUTFITS[i]; }
    }
    list = outfitList();
    for (i = 0; i < list.length; i++) { if (list[i].id === id) return list[i]; }
    return null;
  }

  function outfitSrc(o) { return o ? (o.src || assetUrl(o.key) || '') : ''; }
  function charImg(c) { return c ? (assetUrl(c.img) || c.imgSrc || '') : ''; }
  function charSound(c) { return c ? (assetUrl(c.sound) || c.soundSrc || '') : ''; }

  function charOutfit(c) {
    var w = S.worn[S.active], list, i;
    if (!c || !w || w === 'base') return null;
    list = c.outfits || [];
    for (i = 0; i < list.length; i++) { if (list[i].id === w) return list[i]; }
    return null;
  }

  function baseSprite() { return outfitSrc(findOutfit(wornId())) || ART.idle; }

  function charSprite() {
    var c = activeChar();
    if (!c) return '';
    return outfitSrc(charOutfit(c)) || charImg(c);
  }

  function saveSettings() { return store(KEY_SET, JSON.stringify(S)); }

  /* ---------- الشاشة: مين واقف ومين لابس إيه ---------- */
  function applySceneBg() {
    var c = activeChar(), url = '';
    if (c && c.bg) { url = assetUrl(c.bg); }
    if (!url && S.design.bgKey) { url = assetUrl(S.design.bgKey); }
    if (url) {
      photo.style.backgroundImage = 'url("' + url + '")';
      document.body.classList.add('hasPhoto');
    } else {
      photo.style.backgroundImage = '';
      document.body.classList.remove('hasPhoto');
    }
    if (bgClear) { bgClear.hidden = !url; }
  }

  function applyScene() {
    var c = activeChar();
    wornSprite = c ? null : baseSprite();
    currentSrc = '';
    if (pal) {
      if (c) {
        pal.src = charSprite();
        pal.hidden = false;
        pet.hidden = !!c.solo;
        petWrap.classList.toggle('withPal', !c.solo);
      } else {
        pal.hidden = true;
        pal.removeAttribute('src');
        pet.hidden = false;
        petWrap.classList.remove('withPal');
      }
    }
    if (btnSyringe) { btnSyringe.hidden = !(c === null && wornId() === 'coat'); }
    applySceneBg();
    if (typeof catApply === 'function') { catApply(); }
    refreshPose();
  }

  /* ---------- الصوت ---------- */
  function playCharSound(c) {
    var src = charSound(c);
    if (!src) return;
    try {
      if (charAudio && charAudio.dataset && charAudio.dataset.src !== src) { charAudio.pause(); charAudio = null; }
      if (!charAudio) { charAudio = new Audio(src); charAudio.preload = 'auto'; charAudio.dataset.src = src; }
      try { charAudio.currentTime = 0; } catch (e) {}
      var pr = charAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function charLine(c, advance) {
    var list = (c && c.lines) || [];
    if (!list.length) { say(c.name + ' معندوش كلام لسه. ضيفله جمل من الإعدادات.', null, 6000); return; }
    var i = charIdx[c.id] || 0;
    say(list[i % list.length], null, 9000);
    if (advance) { charIdx[c.id] = (i + 1) % list.length; }
  }

  function charTap() {
    var c = activeChar();
    if (!c) return;
    charLine(c, true);
  }

  function selectChar(id) {
    var c = findChar(id);
    if (!c) { S.cur[S.active] = null; saveSettings(); applyScene(); renderSectionBar(); return; }
    S.cur[S.active] = c.id;
    if (wornId() !== 'base' && !charOutfit(c)) { S.worn[S.active] = 'base'; }
    charIdx[c.id] = 0;
    saveSettings();
    applyScene();
    renderSectionBar();
    playCharSound(c);
    charLine(c, true);
  }

  /* ---------- شريط الأقسام ---------- */
  function renderSectionBar() {
    if (!sectionBar) return;
    var i, b;
    for (i = 0; i < sectionBar.children.length; i++) {
      b = sectionBar.children[i];
      if (b.dataset && b.dataset.sec) { b.classList.toggle('on', b.dataset.sec === S.active); }
    }
    if (peopleChip) {
      peopleChip.textContent = 'مين معاك؟';
    }
  }

  /* ---------- قايمة الناس ---------- */
  function renderPeople() {
    if (!peopleGrid) return;
    peopleGrid.innerHTML = '';
    var list = activeSection().characters;
    var none = document.createElement('div');
    none.className = 'outfit' + (activeChar() ? '' : ' on');
    var nim = document.createElement('img');
    nim.src = ART.idle;
    nim.alt = '';
    var nsp = document.createElement('span');
    nsp.textContent = 'لوحده';
    none.appendChild(nim);
    none.appendChild(nsp);
    none.addEventListener('click', function (ev) { ev.stopPropagation(); selectChar(null); closePeople(); });
    peopleGrid.appendChild(none);

    if (S.active === 'main' && typeof catPeopleCard === 'function') {
      peopleGrid.appendChild(catPeopleCard());
    }

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'wardrobeHint';
      empty.textContent = 'مفيش حد في القسم ده لسه. ضيف من الإعدادات ⚙️.';
      peopleGrid.appendChild(empty);
      return;
    }

    list.forEach(function (c) {
      var card = document.createElement('div');
      card.className = 'outfit' + (S.cur[S.active] === c.id ? ' on' : '');
      var im = document.createElement('img');
      im.src = charImg(c);
      im.alt = '';
      var sp = document.createElement('span');
      sp.textContent = c.name || 'شخصية';
      card.appendChild(im);
      card.appendChild(sp);
      card.addEventListener('click', function (ev) {
        ev.stopPropagation();
        selectChar(c.id);
        closePeople();
      });
      peopleGrid.appendChild(card);
    });
  }

  function openPeople() {
    if (!people) return;
    people.hidden = false;
    renderPeople();
  }

  function closePeople() { if (people) { people.hidden = true; } }

  /* ---------- الدولاب ---------- */
  function renderWardrobe() {
    if (!outfitGrid) return;
    outfitGrid.innerHTML = '';
    var c = activeChar(), w = wornId(), i;

    var base = document.createElement('div');
    base.className = 'outfit' + (w === 'base' ? ' on' : '');
    var bim = document.createElement('img');
    bim.src = c ? charImg(c) : ART.idle;
    bim.alt = '';
    var bsp = document.createElement('span');
    bsp.textContent = c ? 'زي ما هو' : 'اللبس الأساسي';
    base.appendChild(bim);
    base.appendChild(bsp);
    base.addEventListener('click', function (ev) { ev.stopPropagation(); wearOutfit('base'); });
    outfitGrid.appendChild(base);

    if (!c) {
      BUILTIN_OUTFITS.forEach(function (o) {
        var pcard = document.createElement('div');
        pcard.className = 'outfit' + (w === o.id ? ' on' : '');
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
    }

    var mine = outfitList();
    for (i = 0; i < mine.length; i++) {
      (function (o) {
        var card = document.createElement('div');
        card.className = 'outfit' + (w === o.id ? ' on' : '');
        var im = document.createElement('img');
        im.src = outfitSrc(o);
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
      })(mine[i]);
    }

    if (wardrobePreviewImg) {
      wardrobePreviewImg.src = (c ? charSprite() : baseSprite()) || ART.idle;
    }
  }

  function wearOutfit(id) {
    if (id !== 'base' && !findOutfit(id)) return;
    if (id === wornId()) { say('ده اللي لابس أهو.', null, 4000); return; }
    S.worn[S.active] = id;
    saveSettings();
    applyScene();
    renderWardrobe();
    if (id === 'diaa') { return; }
    if (id === 'coat') { say('البالطو. دكتور ابن دكتور. جرب زرار الحقنة.', null, 6000); return; }
    say(id === 'base' ? LINES.wardrobeBase : pick(LINES.wardrobeWear), null, 5000);
  }

  function deleteOutfit(id) {
    var list = outfitList(), i;
    for (i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        dropAsset(list[i].key);
        list.splice(i, 1);
        break;
      }
    }
    if (wornId() === id) { S.worn[S.active] = 'base'; }
    saveSettings();
    applyScene();
    renderWardrobe();
  }

  function openWardrobe() {
    if (!wardrobe) return;
    wardrobe.hidden = false;
    renderWardrobe();
    say(LINES.wardrobeOpen, null, 5000);
  }

  function closeWardrobe() { if (wardrobe) { wardrobe.hidden = true; } }

  function addOutfitFile(file) {
    if (!file) return;
    var list = outfitList();
    if (list.length >= 8) { say(LINES.wardrobeFull); return; }
    prepOutfit(file, function (data) {
      if (!data) { say(LINES.wardrobeFail); return; }
      var o = { id: 'o' + Date.now().toString(36), name: 'لبس ' + (list.length + 1), key: putImage(data) };
      list.push(o);
      S.worn[S.active] = o.id;
      saveSettings();
      applyScene();
      renderWardrobe();
      say(LINES.wardrobeAdd, null, 6000);
    });
  }

  /* ---------- التصميم ---------- */
  function applyDesign() {
    var d = S.design || {};
    if (markTitle) { markTitle.textContent = d.title || 'cantona'; }
    if (markTag) { markTag.textContent = d.tagline || ''; }
    try { document.title = d.title || 'cantona'; } catch (e) {}
    var root = document.documentElement;
    if (root && root.style && root.style.setProperty) {
      root.style.setProperty('--wall-a', d.wallA || '#3e9a92');
      root.style.setProperty('--wall-b', d.wallB || '#1f5f5a');
      root.style.setProperty('--accent', d.accent || '#f0a04b');
    }
    applySceneBg();
  }

  /* ---------- الحقنة ---------- */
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
    if (activeChar() || wornId() !== 'coat') { return; }
    if (sleeping) { wake(); }
    showAction(ART.syringe, 6000);
    say(pickLine(LINES.syringe, 'syringe'), null, 6000);
  }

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


  /* ---------- الإعدادات: كل حاجة من جوه التطبيق ---------- */
  var editorTab = 'design', dressTarget = 'base';

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (txt != null) { n.textContent = txt; }
    return n;
  }

  function field(labelTxt, node) {
    var w = el('label', 'edField');
    w.appendChild(el('span', 'edLabel', labelTxt));
    w.appendChild(node);
    return w;
  }

  function textInput(value, placeholder) {
    var i = document.createElement('input');
    i.type = 'text';
    i.value = value || '';
    if (placeholder) { i.placeholder = placeholder; }
    return i;
  }

  function fileInput(accept) {
    var i = document.createElement('input');
    i.type = 'file';
    i.accept = accept || 'image/*';
    return i;
  }

  function button(txt, cls, fn) {
    var b = el('button', cls || 'edBtn', txt);
    b.addEventListener('click', function (ev) { ev.stopPropagation(); fn(ev); });
    return b;
  }

  function openEditor(tab) {
    if (!editor) return;
    editor.hidden = false;
    if (tab) { editorTab = tab; }
    renderEditor();
  }

  function closeEditor() { if (editor) { editor.hidden = true; } }

  function renderEditor() {
    if (!editorTabs || !editorBody) return;
    var i, b;
    for (i = 0; i < editorTabs.children.length; i++) {
      b = editorTabs.children[i];
      b.classList.toggle('on', b.dataset.tab === editorTab);
    }
    editorBody.innerHTML = '';
    if (editorTab === 'design') { renderDesignTab(); }
    else if (editorTab === 'chars') { renderCharsTab('main'); }
    else if (editorTab === 'friends') { renderCharsTab('friends'); }
    else if (editorTab === 'soft') { renderCharsTab('soft'); }
    else if (editorTab === 'dress') { renderDressTab(); }
    else if (editorTab === 'pray') { renderPrayTab(); }
    else if (editorTab === 'ai') { renderAiTab(); }
  }

  /* ---------- تبويب التصميم ---------- */
  function renderDesignTab() {
    var d = S.design;
    var title = textInput(d.title, 'cantona');
    var tag = textInput(d.tagline, 'future doctor with F grades');
    var wallA = document.createElement('input');
    wallA.type = 'color'; wallA.value = d.wallA || '#3e9a92';
    var wallB = document.createElement('input');
    wallB.type = 'color'; wallB.value = d.wallB || '#1f5f5a';
    var accent = document.createElement('input');
    accent.type = 'color'; accent.value = d.accent || '#f0a04b';

    function live() {
      d.title = title.value;
      d.tagline = tag.value;
      d.wallA = wallA.value;
      d.wallB = wallB.value;
      d.accent = accent.value;
      applyDesign();
    }
    [title, tag].forEach(function (n) { n.addEventListener('input', live); });
    [wallA, wallB, accent].forEach(function (n) { n.addEventListener('input', live); });

    editorBody.appendChild(field('الاسم', title));
    editorBody.appendChild(field('الجملة اللي تحته', tag));
    var colors = el('div', 'edRow');
    colors.appendChild(field('لون الخلفية', wallA));
    colors.appendChild(field('لون الخلفية التاني', wallB));
    colors.appendChild(field('لون الأزرار', accent));
    editorBody.appendChild(colors);

    var row = el('div', 'edRow');
    row.appendChild(button('غيّر صورة الخلفية', 'edBtn', function () { if (bgInput) { bgInput.click(); } }));
    row.appendChild(button('شيل صورة الخلفية', 'edBtn2', function () {
      if (d.bgKey) { dropAsset(d.bgKey); d.bgKey = null; }
      store(KEY_BG, '');
      saveSettings();
      applySceneBg();
    }));
    editorBody.appendChild(row);
    editorBody.appendChild(el('p', 'edHint', 'الألوان بتتغير على طول. اضغط «تمام» تحت لما تخلص.'));
  }

  /* ---------- تبويب الشخصيات (بيشتغل لكل قسم) ---------- */
  function renderCharsTab(secKey) {
    var sec = S.sections[secKey];
    editorBody.appendChild(el('h3', 'edH3', 'شخصيات: ' + SECTION_NAMES[secKey]));
    editorBody.appendChild(el('p', 'edHint', 'كل شخصية ليها صورة (خلفيتها خضرا أو شفافة)، وصوت لو حبيت، وجمل بتكتبها سطر سطر، وخلفية لو عايز. ولما تختارها بتقف معاك، وكل دوسة عليها بتقول الجملة اللي بعدها.'));

    if (secKey === 'main' && typeof catEditorBlock === 'function') {
      editorBody.appendChild(catEditorBlock());
    }

    if (!sec.characters.length) {
      editorBody.appendChild(el('p', 'edHint', 'مفيش شخصيات هنا لسه.'));
    }

    sec.characters.forEach(function (c) {
      var row = el('div', 'edItem');
      var im = document.createElement('img');
      im.src = charImg(c);
      im.alt = '';
      row.appendChild(im);
      var info = el('div', 'edItemInfo');
      info.appendChild(el('b', '', c.name || 'شخصية'));
      info.appendChild(el('span', 'edSub', (c.lines || []).length + ' جملة' + (charSound(c) ? ' · ليها صوت' : '')));
      row.appendChild(info);
      row.appendChild(button('تعديل', 'edBtn', function () { renderCharForm(secKey, c); }));
      if (typeof aiCharButton === 'function') { row.appendChild(aiCharButton(secKey, c)); }
      if (!c.builtin) {
        row.appendChild(button('امسح', 'edBtn2', function () {
          var i;
          for (i = 0; i < sec.characters.length; i++) {
            if (sec.characters[i].id === c.id) { sec.characters.splice(i, 1); break; }
          }
          (c.outfits || []).forEach(function (o) { dropAsset(o.key); });
          dropAsset(c.img); dropAsset(c.sound); dropAsset(c.bg);
          if (S.cur[secKey] === c.id) { S.cur[secKey] = null; }
          saveSettings(); applyScene(); renderSectionBar(); renderEditor();
        }));
      }
      editorBody.appendChild(row);
    });

    editorBody.appendChild(button('+ ضيف شخصية', 'outfitAdd', function () { renderCharForm(secKey, null); }));
  }

  function renderCharForm(secKey, c) {
    editorBody.innerHTML = '';
    var sec = S.sections[secKey];
    var isNew = !c;
    var draft = c ? JSON.parse(JSON.stringify(c)) : {
      id: 'c' + Date.now().toString(36), name: '', img: null, imgSrc: null,
      sound: null, soundSrc: null, lines: [], bg: null, solo: false, builtin: false, outfits: []
    };

    editorBody.appendChild(el('h3', 'edH3', isNew ? 'شخصية جديدة في ' + SECTION_NAMES[secKey] : 'تعديل: ' + (c.name || '')));

    var name = textInput(draft.name, 'اسم الشخصية');
    editorBody.appendChild(field('الاسم', name));

    var imgState = el('span', 'edSub', draft.img || draft.imgSrc ? 'في صورة' : 'مفيش صورة');
    var imgPick = fileInput('image/*');
    imgPick.addEventListener('change', function () {
      var f = imgPick.files && imgPick.files[0];
      if (!f) return;
      imgState.textContent = 'بنجهز الصورة...';
      prepCharImage(f, function (data) {
        if (!data) { imgState.textContent = 'الصورة دي مش طالعة، جرب تانية'; return; }
        if (draft.img) { dropAsset(draft.img); }
        draft.img = putImage(data);
        draft.imgSrc = null;
        imgState.textContent = 'الصورة اتظبطت';
      });
    });
    editorBody.appendChild(field('الصورة', imgPick));
    editorBody.appendChild(imgState);

    var sndState = el('span', 'edSub', draft.sound || draft.soundSrc ? 'في صوت' : 'مفيش صوت');
    var sndPick = fileInput('audio/*');
    sndPick.addEventListener('change', function () {
      var f = sndPick.files && sndPick.files[0];
      if (!f) return;
      if (draft.sound) { dropAsset(draft.sound); }
      draft.sound = putAudio(f);
      draft.soundSrc = null;
      sndState.textContent = 'الصوت اتضاف';
    });
    editorBody.appendChild(field('الصوت (اختياري)', sndPick));
    editorBody.appendChild(sndState);

    var lines = document.createElement('textarea');
    lines.rows = 6;
    lines.value = (draft.lines || []).join('\n');
    lines.placeholder = 'كل جملة في سطر';
    editorBody.appendChild(field('الجمل (كل جملة في سطر)', lines));

    var bgState = el('span', 'edSub', draft.bg ? 'في خلفية' : 'مفيش خلفية');
    var bgPick = fileInput('image/*');
    bgPick.addEventListener('change', function () {
      var f = bgPick.files && bgPick.files[0];
      if (!f) return;
      bgState.textContent = 'بنجهز الخلفية...';
      prepBackdrop(f, function (data) {
        if (!data) { bgState.textContent = 'الصورة دي مش طالعة'; return; }
        if (draft.bg) { dropAsset(draft.bg); }
        draft.bg = putImage(data);
        bgState.textContent = 'الخلفية اتظبطت';
      });
    });
    editorBody.appendChild(field('خلفية الشخصية (اختياري)', bgPick));
    editorBody.appendChild(bgState);

    var row = el('div', 'edRow');
    row.appendChild(button('حفظ', 'edBtn', function () {
      draft.name = (name.value || '').trim() || 'شخصية';
      draft.lines = (lines.value || '').split('\n').map(function (s) { return s.trim(); }).filter(function (s) { return s.length; });
      if (isNew) { sec.characters.push(draft); }
      else {
        var i;
        for (i = 0; i < sec.characters.length; i++) {
          if (sec.characters[i].id === draft.id) { sec.characters[i] = draft; break; }
        }
      }
      saveSettings();
      if (S.active === secKey) { applyScene(); renderSectionBar(); }
      renderEditor();
    }));
    row.appendChild(button('رجوع', 'edBtn2', function () { renderEditor(); }));
    editorBody.appendChild(row);
  }

  /* ---------- تبويب اللبس ---------- */
  function renderDressTab() {
    var sec = activeSection();
    var c = activeChar();
    editorBody.appendChild(el('h3', 'edH3', 'اللبس في ' + SECTION_NAMES[S.active]));
    editorBody.appendChild(el('p', 'edHint', 'اللبس بيتبع الشخصية اللي واقفة دلوقتي. غيّر الشخصية من شريط الأقسام تحت، وبعدين ضيف لبسها من هنا أو من الدولاب.'));

    var who = el('div', 'edSub', c ? ('الشخصية الحالية: ' + c.name) : 'دلوقتي cantona لوحده');
    editorBody.appendChild(who);

    var grid = el('div', 'outfitGrid');
    var list = outfitList(), i;
    for (i = 0; i < list.length; i++) {
      (function (o) {
        var card = el('div', 'outfit');
        var im = document.createElement('img');
        im.src = outfitSrc(o);
        im.alt = '';
        var sp = el('span', '', o.name || 'لبس');
        var del = el('button', 'outfitDel', '\u00d7');
        del.addEventListener('click', function (ev) {
          ev.stopPropagation();
          dropAsset(o.key);
          list.splice(i, 1);
          if (wornId() === o.id) { S.worn[S.active] = 'base'; }
          saveSettings(); applyScene(); renderEditor();
        });
        card.appendChild(del);
        card.appendChild(im);
        card.appendChild(sp);
        editorBody.appendChild(grid);
        grid.appendChild(card);
      })(list[i]);
    }
    editorBody.appendChild(grid);
    if (!list.length) { editorBody.appendChild(el('p', 'edHint', 'مفيش لبس لسه للشخصية دي.')); }

    editorBody.appendChild(button('+ ضيف لبس من صورك', 'outfitAdd', function () {
      if (outfitInput) { outfitInput.click(); }
    }));
    if (sec.characters.length) {
      editorBody.appendChild(el('p', 'edHint', 'ملاحظة: «البالطو» و«حقنة» بتوع cantona نفسه، بيظهروا لما يكون لوحده.'));
    }
  }

  /* ---------- تجهيز صور الشخصيات والخلفيات ---------- */
  function prepCharImage(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (h > 700) { k = 700 / h; w = Math.round(w * k); h = 700; }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.imageSmoothingEnabled = false;
        x.drawImage(img, 0, 0, c.width, c.height);
        var data = x.getImageData(0, 0, c.width, c.height);
        keyOut(data.data, c.width, c.height);
        x.putImageData(data, 0, 0);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/png'));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  function prepBackdrop(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); w = Math.round(w * k); h = Math.round(h * k); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, w); c.height = Math.max(1, h);
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.onerror = function () { cb(null); };
    img.src = url;
  }

  /* ---------- ليو القط ---------- */
  var CAT_ART = {
    idle: 'cat-idle.png', tailup: 'cat-tailup.png', lookup: 'cat-lookup.png',
    happy: 'cat-happy.png', sleep: 'cat-sleep.png', crouch: 'cat-crouch.png',
    run: 'cat-run.png', jump: 'cat-jump.png', beg: 'cat-beg.png', wave: 'cat-wave.png',
    cry: 'cat-cry.png', angry: 'cat-angry.png', surprise: 'cat-surprise.png',
    eat: 'cat-eat.png', bowl: 'cat-bowl.png'
  };
  var CAT_HUNGER_MS = 12 * 60 * 1000;
  var CAT_CRY_GAP_MS = 120 * 1000;
  var CAT_MEOW = [
    'ليو جعان يا محمود. حطله الأكل.',
    'مياو. مياو. أنا مش لاقي حاجة آكلها.',
    'ليو قاعد جنب الطبق ومستني.'
  ];
  var CAT_FED = [
    'ليو أكل وشبع. شكرًا يا محمود.',
    'خلص الأكل. ليو رجع مبسوط.'
  ];
  var CAT_PET = ['مياو.', 'ليو بيحبك.', 'خرخرة... ليو مبسوط.'];

  var catAudio = null, catBusy = false, catLastCry = 0, catCryFlip = false, catPoseTimer = null, catHappyUntil = 0;

  function catState() {
    if (!S.cat) { S.cat = { on: true, fedAt: Date.now(), sound: null }; }
    if (typeof S.cat.on !== 'boolean') { S.cat.on = true; }
    if (!S.cat.fedAt) { S.cat.fedAt = Date.now(); }
    return S.cat;
  }

  function catHungry() { return (Date.now() - catState().fedAt) >= CAT_HUNGER_MS; }

  function catImg() { return $('cat'); }
  function catBowl() { return $('catBowl'); }

  function catPose(name) {
    var im = catImg();
    if (!im) return;
    var src = CAT_ART[name] || CAT_ART.idle;
    if (im.getAttribute('data-pose') === name) return;
    im.setAttribute('data-pose', name);
    im.src = src;
  }

  function catSoundSrc() { return assetUrl(catState().sound) || 'cat.mp3'; }

  function catPlay() {
    try {
      var src = catSoundSrc();
      if (catAudio && catAudio.dataset.src !== src) { catAudio.pause(); catAudio = null; }
      if (!catAudio) { catAudio = new Audio(src); catAudio.preload = 'auto'; catAudio.dataset.src = src; }
      try { catAudio.currentTime = 0; } catch (e) {}
      var pr = catAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function catSilence() { try { if (catAudio) { catAudio.pause(); } } catch (e) {} }

  function catVisible() { return catState().on && S.active === 'main'; }

  function catRefresh() {
    var im = catImg(), bowl = catBowl();
    if (!im) return;
    var show = catVisible();
    im.hidden = !show;
    if (bowl) { bowl.hidden = !show || catBusy || !catHungry(); }
    if (!show) { catSilence(); return; }
    if (catBusy) return;
    if (catHappyUntil && Date.now() < catHappyUntil) { catPose('happy'); return; }
    if (catHungry()) {
      catPose(catCryFlip ? 'surprise' : 'cry');
    } else {
      catPose('idle');
    }
  }

  function catApply() { catRefresh(); }

  function catTick() {
    if (!catVisible() || catBusy) return;
    if (!catHungry()) { catRefresh(); return; }
    catCryFlip = !catCryFlip;
    catPose(catCryFlip ? 'surprise' : 'cry');
    var now = Date.now();
    if (now - catLastCry >= CAT_CRY_GAP_MS) {
      catLastCry = now;
      catPlay();
      say(pick(CAT_MEOW), null, 5000);
    }
  }

  function catPet() {
    if (!catVisible() || catBusy) return;
    if (catHungry()) { catFeed(); return; }
    catPlay();
    catPose('happy');
    catHappyUntil = Date.now() + 1500;
    say(pick(CAT_PET), null, 3500);
    if (catPoseTimer) { clearTimeout(catPoseTimer); }
    catPoseTimer = setTimeout(function () { catPoseTimer = null; catHappyUntil = 0; if (!catBusy) { catRefresh(); } }, 1500);
  }

  function catFeed() {
    var im = catImg();
    if (!im || im.hidden || catBusy) return;
    catBusy = true;
    catSilence();
    catPose('run');
    var bowl = catBowl();
    if (bowl) { bowl.hidden = true; }
    setTimeout(function () {
      catPose('eat');
      setTimeout(function () {
        catPose('happy');
        catState().fedAt = Date.now();
        saveSettings();
        say(pick(CAT_FED), null, 4500);
        setTimeout(function () {
          catBusy = false;
          catRefresh();
        }, 900);
      }, 3400);
    }, 700);
  }

  /* كارت ليو في «مين معاك؟» */
  function catPeopleCard() {
    var on = catState().on;
    var card = document.createElement('div');
    card.className = 'outfit' + (on ? ' on' : '');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    var sp = document.createElement('span');
    sp.textContent = 'ليو';
    card.appendChild(im);
    card.appendChild(sp);
    card.addEventListener('click', function (ev) {
      ev.stopPropagation();
      var c = catState();
      c.on = !c.on;
      saveSettings();
      catApply();
      closePeople();
      if (c.on) { catPlay(); say(pick(CAT_PET), null, 3500); }
    });
    return card;
  }

  /* بلوك ليو في تاب الشخصيات */
  function catEditorBlock() {
    var c = catState();
    var wrap = document.createElement('div');
    wrap.appendChild(el('h3', 'edH3', 'ليو القط'));
    wrap.appendChild(el('p', 'edHint', 'ليو بيقف معاك في «معايا». دوس عليه يطلع صوته ويبقى مبسوط، وبعد شوية بيجوع ويعيّط لحد ما تحطله الأكل. أول ما ياكل يسكت ويبقى مبسوط.'));
    var row = el('div', 'edItem');
    var im = document.createElement('img');
    im.src = 'cat-card.png';
    im.alt = '';
    row.appendChild(im);
    var info = el('div', 'edItemInfo');
    info.appendChild(el('b', '', 'ليو'));
    info.appendChild(el('span', 'edSub', 'صوته' + (c.sound ? ' (مغيّر)' : ' (الأصلي)')));
    row.appendChild(info);
    wrap.appendChild(row);

    var sndPick = fileInput('audio/*');
    sndPick.addEventListener('change', function () {
      var f = sndPick.files && sndPick.files[0];
      if (!f) return;
      if (c.sound) { dropAsset(c.sound); }
      c.sound = putAudio(f);
      saveSettings();
      renderEditor();
    });
    wrap.appendChild(field('غيّر صوت ليو', sndPick));

    var btns = el('div', 'edRow');
    btns.appendChild(button(c.on ? 'شيل ليو من قدامك' : 'خلّي ليو معاك', 'edBtn', function () {
      var st = catState();
      st.on = !st.on;
      saveSettings();
      catApply();
      renderEditor();
    }));
    btns.appendChild(button('سمّع صوته', 'edBtn2', function () { catPlay(); }));
    wrap.appendChild(btns);
    return wrap;
  }

  function catBoot() {
    var im = catImg(), bowl = catBowl();
    catState();
    if (im) { im.addEventListener('click', function (ev) { ev.stopPropagation(); catPet(); }); }
    if (bowl) { bowl.addEventListener('click', function (ev) { ev.stopPropagation(); catFeed(); }); }
    setInterval(catTick, 15000);
    catApply();
    setTimeout(function () { if (catHungry()) { catLastCry = 0; catTick(); } }, 1500);
  }

  /* ---------- مواقيت الصلاة والتذكير ---------- */
  function dsin(d) { return Math.sin(d * Math.PI / 180); }
  function dcos(d) { return Math.cos(d * Math.PI / 180); }
  function dtan(d) { return Math.tan(d * Math.PI / 180); }
  function darcsin(x) { return Math.asin(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darccos(x) { return Math.acos(Math.max(-1, Math.min(1, x))) * 180 / Math.PI; }
  function darctan2(y, x) { return Math.atan2(y, x) * 180 / Math.PI; }
  function darccot(x) { return Math.atan(1 / x) * 180 / Math.PI; }
  function fixAngle(a) { a = a - 360 * Math.floor(a / 360); return a < 0 ? a + 360 : a; }
  function fixHour(a) { a = a - 24 * Math.floor(a / 24); return a < 0 ? a + 24 : a; }

  function julianDay(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5;
  }

  function sunPos(jd) {
    var D = jd - 2451545.0;
    var g = fixAngle(357.529 + 0.98560028 * D);
    var q = fixAngle(280.459 + 0.98564736 * D);
    var L = fixAngle(q + 1.915 * dsin(g) + 0.020 * dsin(2 * g));
    var e = 23.439 - 0.00000036 * D;
    var RA = darctan2(dcos(e) * dsin(L), dcos(L)) / 15;
    return { decl: darcsin(dsin(e) * dsin(L)), eqt: q / 15 - fixHour(RA) };
  }

  function tzHoursAt(date) { return -date.getTimezoneOffset() / 60; }

  function prayerTimes(date, lat, lng, params) {
    var y = date.getFullYear(), m = date.getMonth() + 1, d = date.getDate();
    var tz = tzHoursAt(new Date(y, m - 1, d, 12, 0, 0));
    var jd = julianDay(y, m, d) - lng / (15 * 24);
    var sp = sunPos(jd);
    var noon = fixHour(12 - sp.eqt - lng / 15);
    function T(angle) {
      var c = (-dsin(angle) - dsin(sp.decl) * dsin(lat)) / (dcos(sp.decl) * dcos(lat));
      return darccos(c) / 15;
    }
    var asrAngle = -darccot(params.asr + dtan(Math.abs(lat - sp.decl)));
    var out = {
      fajr: noon - T(params.fajr),
      sunrise: noon - T(0.833),
      dhuhr: noon,
      asr: noon + T(asrAngle),
      maghrib: noon + T(0.833),
      isha: noon + T(params.isha)
    };
    var res = {};
    Object.keys(out).forEach(function (k) { res[k] = fixHour(out[k] + tz); });
    return res;
  }

  var PRAY_NAMES = { fajr: 'الفجر', sunrise: 'الشروق', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء' };
  var PRAY_ORDER = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  var PRAY_PARAMS = { fajr: 19.5, isha: 17.5, asr: 1 };   // الهيئة المصرية العامة للمساحة
  var ADHANS = [
    { id: 'adhan-1.mp3', name: 'أذان ١' },
    { id: 'adhan-2.mp3', name: 'أذان ٢' },
    { id: 'adhan-3.mp3', name: 'أذان ٣' }
  ];

  var prayAudio = null, praySprite = null, prayFired = {}, prayTimer = null,
      nabiLast = 0, istighfarLast = 0, prayerCache = null, prayerCacheDay = '';

  function prayState() {
    if (!S.prayer) { S.prayer = {}; }
    var p = S.prayer;
    if (typeof p.on !== 'boolean') { p.on = true; }
    if (typeof p.sound !== 'boolean') { p.sound = true; }
    if (!p.adhan) { p.adhan = 'adhan-1.mp3'; }
    if (typeof p.nabi !== 'boolean') { p.nabi = true; }
    if (typeof p.istighfar !== 'boolean') { p.istighfar = true; }
    if (typeof p.lat !== 'number') { p.lat = 31.1387; }
    if (typeof p.lng !== 'number') { p.lng = 30.6470; }
    if (!p.city) { p.city = 'دسوق'; }
    if (typeof p.nabiEvery !== 'number') { p.nabiEvery = 60; }
    if (typeof p.istighfarEvery !== 'number') { p.istighfarEvery = 90; }
    return p;
  }

  function todayTimes() {
    var d = new Date();
    var key = d.toDateString();
    if (prayerCache && prayerCacheDay === key) { return prayerCache; }
    var p = prayState();
    prayerCache = prayerTimes(d, p.lat, p.lng, PRAY_PARAMS);
    prayerCacheDay = key;
    return prayerCache;
  }

  function hm(h) {
    var t = Math.round(h * 60);
    var hh = Math.floor(t / 60) % 24, mm = t % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function nextPrayer() {
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (t[k] > nowH + 1 / 60) { return { key: k, at: t[k] }; }
    }
    return { key: 'fajr', at: t.fajr + 24 };
  }

  function playAdhan() {
    var p = prayState();
    if (!p.sound) { return; }
    try {
      if (prayAudio) { prayAudio.pause(); }
      prayAudio = new Audio(p.adhan);
      prayAudio.volume = 1;
      var pr = prayAudio.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function stopAdhan() { try { if (prayAudio) { prayAudio.pause(); prayAudio.currentTime = 0; } } catch (e) {} }

  function playNabiSound() {
    try {
      var a = new Audio('salat-alan-nabi.mp3');
      var pr = a.play();
      if (pr && pr.catch) { pr.catch(function () {}); }
    } catch (e) {}
  }

  function galabeyaPraySrc() {
    var w = wornId();
    if (w === 'galabeyaBlack') { return 'galabeya-black-pray.png'; }
    return 'galabeya-white-pray.png';
  }

  function startPrayer(name, key) {
    var p = prayState();
    praySprite = galabeyaPraySrc();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('وقت ' + name + ' يا محمود. قوم صلّي.', [{ label: 'صلّيت', act: endPrayer }], 60000);
    playAdhan();
    if (key) { prayFired[key] = true; }
  }

  function endPrayer() {
    praySprite = null;
    stopAdhan();
    if (typeof refreshPose === 'function') { refreshPose(); }
    say('ربنا يتقبل يا محمود.', null, 6000);
  }

  function prayTick() {
    var p = prayState();
    if (!p.on) { return; }
    var t = todayTimes(), now = new Date();
    var nowH = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
    var i, k;
    for (i = 0; i < PRAY_ORDER.length; i++) {
      k = PRAY_ORDER[i];
      if (k === 'sunrise') { continue; }
      if (nowH >= t[k] && nowH < t[k] + 2 / 60 && !prayFired[k + prayerCacheDay]) {
        startPrayer(PRAY_NAMES[k], k + prayerCacheDay);
        return;
      }
    }
    if (p.nabi) {
      var gap = p.nabiEvery * 60 * 1000;
      if (!nabiLast) { nabiLast = Date.now(); }
      if (Date.now() - nabiLast >= gap) {
        nabiLast = Date.now();
        playNabiSound();
        say(pick(['صلّي على النبي ﷺ', 'صلّي على النبي يا محمود ﷺ', 'اللهم صلّ على محمد ﷺ']), null, 9000);
        return;
      }
    }
    if (p.istighfar) {
      var gap2 = p.istighfarEvery * 60 * 1000;
      if (!istighfarLast) { istighfarLast = Date.now(); }
      if (Date.now() - istighfarLast >= gap2) {
        istighfarLast = Date.now();
        say(pick(['استغفر الله', 'استغفر الله العظيم', 'استغفر الله واتوب إليه']), null, 9000);
      }
    }
  }

  function askLocation() {
    var p = prayState();
    if (!navigator.geolocation) { return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      p.lat = Math.round(pos.coords.latitude * 10000) / 10000;
      p.lng = Math.round(pos.coords.longitude * 10000) / 10000;
      prayerCache = null; prayerCacheDay = '';
      saveSettings();
      if (editor && !editor.hidden && editorTab === 'pray') { renderEditor(); }
      say('ظبطت المواقيت على مكانك الحالي.', null, 5000);
    }, function () {
      say('مقدرتش أعرف مكانك. المواقيت محسوبة على ' + prayState().city + '.', null, 6000);
    }, { timeout: 8000, maximumAge: 600000 });
  }

  /* ---------- تبويب الصلاة في الإعدادات ---------- */
  function renderPrayTab() {
    var p = prayState();
    editorBody.appendChild(el('h3', 'edH3', 'الصلاة والتذكير'));
    editorBody.appendChild(el('p', 'edHint', 'كانتونا بينبهك في وقت كل صلاة، وبيصلي بالجلابية. المواقيت محسوبة على مكانك.'));

    var onBtn = button(p.on ? 'التذكير شغال ✓' : 'التذكير مقفول', 'edBtn', function () {
      p.on = !p.on; saveSettings(); renderEditor();
    });
    var sndBtn = button(p.sound ? 'الأذان بصوت ✓' : 'الأذان من غير صوت', 'edBtn2', function () {
      p.sound = !p.sound; saveSettings(); renderEditor();
    });
    var row = el('div', 'edRow');
    row.appendChild(onBtn); row.appendChild(sndBtn);
    row.appendChild(button('حدّد مكاني', 'edBtn2', function () { askLocation(); }));
    editorBody.appendChild(row);

    var t = todayTimes();
    var list = el('div', 'prayTimes');
    PRAY_ORDER.forEach(function (k) {
      var item = el('div', 'prayTime');
      item.appendChild(el('b', '', PRAY_NAMES[k]));
      item.appendChild(el('span', '', hm(t[k])));
      list.appendChild(item);
    });
    editorBody.appendChild(list);
    editorBody.appendChild(el('p', 'edHint', 'المواقيت على ' + p.city + ' (' + p.lat.toFixed(2) + ', ' + p.lng.toFixed(2) + ').'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    ADHANS.forEach(function (a) {
      var o = document.createElement('option');
      o.value = a.id; o.textContent = a.name;
      if (p.adhan === a.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { p.adhan = sel.value; saveSettings(); playAdhan(); });
    editorBody.appendChild(field('صوت الأذان', sel));

    var r2 = el('div', 'edRow');
    r2.appendChild(button('جرّب الأذان والصلاة', 'edBtn', function () { startPrayer('الظهر', null); }));
    r2.appendChild(button('اسمع الصلاة على النبي', 'edBtn2', function () { playNabiSound(); say('صلّي على النبي ﷺ', null, 6000); }));
    editorBody.appendChild(r2);

    var r3 = el('div', 'edRow');
    r3.appendChild(button(p.nabi ? 'الصلاة على النبي كل ساعة ✓' : 'الصلاة على النبي مقفولة', 'edBtn2', function () {
      p.nabi = !p.nabi; saveSettings(); renderEditor();
    }));
    r3.appendChild(button(p.istighfar ? 'الاستغفار كل ساعة ونص ✓' : 'الاستغفار مقفول', 'edBtn2', function () {
      p.istighfar = !p.istighfar; saveSettings(); renderEditor();
    }));
    editorBody.appendChild(r3);

    var nb = textInput(String(p.nabiEvery), '60');
    nb.type = 'number';
    nb.addEventListener('change', function () { p.nabiEvery = Math.max(5, parseInt(nb.value, 10) || 60); saveSettings(); });
    var ib = textInput(String(p.istighfarEvery), '90');
    ib.type = 'number';
    ib.addEventListener('change', function () { p.istighfarEvery = Math.max(5, parseInt(ib.value, 10) || 90); saveSettings(); });
    var r4 = el('div', 'edRow');
    r4.appendChild(field('كل كام دقيقة: الصلاة على النبي', nb));
    r4.appendChild(field('كل كام دقيقة: الاستغفار', ib));
    editorBody.appendChild(r4);
  }

  function prayBoot() {
    prayState();
    nabiLast = Date.now();
    istighfarLast = Date.now();
    setInterval(prayTick, 20000);
    setTimeout(prayTick, 3000);
  }

  /* ---------- موديل الذكاء الاصطناعي ---------- */
  var AI_MODELS = [
    { id: 'gemini-flash-lite-latest', name: 'Flash Lite (الأسرع والأرخص، الافتراضي)' },
    { id: 'gemini-flash-latest', name: 'Flash (أقوى شوية وأبطأ)' },
    { id: 'gemini-pro-latest', name: 'Pro (الأذكى وأغلى)' }
  ];
  function aiModelOk(m) {
    var i;
    for (i = 0; i < AI_MODELS.length; i++) { if (AI_MODELS[i].id === m) { return true; } }
    return false;
  }
  var aiBusy = false;

  function aiState() {
    if (!S.ai) { S.ai = {}; }
    var a = S.ai;
    if (typeof a.on !== 'boolean') { a.on = false; }
    if (!aiModelOk(a.model)) { a.model = 'gemini-flash-lite-latest'; }
    if (typeof a.key !== 'string') { a.key = ''; }
    if (typeof a.about !== 'string') { a.about = ''; }
    return a;
  }

  function aiReady() { var a = aiState(); return a.on && a.key.length > 10; }

  function aiAsk(character, userText) {
    var a = aiState();
    var sys = 'انت ' + (character.name || 'شخصية') + '، صاحب محمود المصري. اتكلم بالعامية المصرية، ردودك قصيرة (سطر أو سطرين)، ودمك خفيف. متقولش انك موديل ذكاء اصطناعي.';
    if (a.about && a.about.trim()) {
      sys += '\n\nحاجات محمود كتبها عشان تعرفها عنه واستخدمها في كلامك من غير ما تقول انه قالهالك: ' + a.about.trim().slice(0, 4000);
    }
    var body = {
      systemInstruction: { parts: [{ text: sys }] },
      contents: [{ role: 'user', parts: [{ text: userText }] }],
      generationConfig: { maxOutputTokens: 120, temperature: 0.9 }
    };
    var ctl = null, to = null;
    try { ctl = new AbortController(); to = setTimeout(function () { ctl.abort(); }, 20000); } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + a.model + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) { if (to) { clearTimeout(to); } return r.json(); }).then(function (j) {
      var t = '', parts = [], i;
      try { parts = j.candidates[0].content.parts || []; } catch (e) { parts = []; }
      for (i = 0; i < parts.length; i++) { if (parts[i] && parts[i].text) { t += parts[i].text; } }
      if (!t && j.error) { t = ''; }
      return (t || '').trim();
    });
  }

  function aiSpeak(c, prompt) {
    if (!aiReady() || !c || !c.ai || aiBusy) { return false; }
    aiBusy = true;
    aiAsk(c, prompt || 'قول حاجة لمحمود').then(function (txt) {
      aiBusy = false;
      if (txt) { say(txt, null, 12000); } else { charLine(c, true); }
    }).catch(function () {
      aiBusy = false;
      charLine(c, true);
    });
    return true;
  }

  function aiCharButton(secKey, c) {
    var b = button((c.ai ? 'الموديل ✓' : 'الموديل ✗'), 'edBtn2', function () {
      c.ai = !c.ai;
      saveSettings();
      renderEditor();
    });
    return b;
  }

  function renderAiTab() {
    var a = aiState();
    editorBody.appendChild(el('h3', 'edH3', 'موديل الذكاء الاصطناعي'));
    editorBody.appendChild(el('p', 'edHint', 'لما تشغّله، الشخصيات اللي عليها علامة ✓ بترد بكلام من الموديل بدل الجمل الثابتة. محتاج مفتاح من جوجل (مجاني) عشان يشتغل.'));

    editorBody.appendChild(button(a.on ? 'الموديل شغال على البرنامج كله ✓' : 'الموديل مقفول', 'edBtn', function () {
      a.on = !a.on; saveSettings(); renderEditor();
    }));

    var keyIn = textInput(a.key, 'الصق مفتاح جوجل هنا');
    keyIn.type = 'password';
    keyIn.addEventListener('change', function () { a.key = keyIn.value.trim(); saveSettings(); });
    editorBody.appendChild(field('مفتاح Google AI Studio', keyIn));

    var about = document.createElement('textarea');
    about.className = 'edAbout';
    about.rows = 5;
    about.placeholder = 'اكتب هنا أي حاجة عايز الموديل يعرفها عنك: اسمك، كلية إيه، بتحب إيه، بتكره إيه، امتحاناتك، أصحابك...';
    about.value = a.about || '';
    about.addEventListener('input', function () {
      a.about = about.value.slice(0, 4000);
      saveSettings();
    });
    editorBody.appendChild(field('الموديل يعرف عنك', about));
    editorBody.appendChild(el('p', 'edHint', 'الكلام ده بيتحفظ على الآيباد بس، وبيتبعت لجوجل مع كل رسالة عشان كانتونا يرد وهو فاهمك. سيبها فاضية لو مش عايز.'));

    var sel = document.createElement('select');
    sel.className = 'edSelect';
    AI_MODELS.forEach(function (m) {
      var o = document.createElement('option');
      o.value = m.id; o.textContent = m.name;
      if (a.model === m.id) { o.selected = true; }
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () { a.model = sel.value; saveSettings(); });
    editorBody.appendChild(field('الموديل', sel));

    editorBody.appendChild(el('p', 'edHint', aiReady() ? 'المفتاح متسجل والشكل جاهز.' : 'لسه محتاج مفتاح. هاته من aistudio.google.com/apikey والصقه فوق.'));

    var row = el('div', 'edRow');
    row.appendChild(button('جرّب رد من الموديل', 'edBtn2', function () {
      var c = activeChar() || (activeSection().characters[0]);
      if (!aiReady()) { say('الموديل لسه مش متظبط. هات المفتاح من الإعدادات.', null, 6000); return; }
      if (!c) { say('مفيش شخصية واقفة أجرّب عليها.', null, 5000); return; }
      if (!c.ai) { c.ai = true; saveSettings(); }
      aiSpeak(c, 'قول لمحمود حاجة حلوة قصيرة');
    }));
    editorBody.appendChild(row);
  }

  var CANTONA = { name: 'كانتونة', ai: true };

  function aiCantona(text) {
    if (!aiReady()) { return false; }
    aiAsk(CANTONA, text).then(function (t) {
      if (t) { say(t, null, 14000); }
    }).catch(function () {});
    return true;
  }

  function aiPetTap() {
    if (!aiReady()) { return false; }
    return aiCantona('محمود لمسك دلوقتي. قوله حاجة قصيرة ولطيفة');
  }

  function aiApply() {
    var bar = $('chatBar');
    if (!bar) { return; }
    bar.hidden = !aiReady();
  }

  function aiBoot() {
    aiState();
    var bar = $('chatBar'), input = $('chatInput');
    if (bar && input) {
      bar.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var text = (input.value || '').trim();
        if (!text) { return; }
        input.value = '';
        if (!aiReady()) { say('الموديل لسه مش متظبط. حط المفتاح من الإعدادات.', null, 6000); return; }
        say('...', null, 14000);
        aiAsk(CANTONA, text).then(function (t) {
          say(t || 'معلش، مخي وقع. جرب تاني.', null, 14000);
        }).catch(function () {
          say('مش قادر أوصل للموديل دلوقتي.', null, 8000);
        });
      });
    }
    aiApply();
  }

  /* ---------- الملازم: PDF أو صور محاضرة، وكانتونة يجاوب منها ---------- */
  var NOTES_MODEL = 'gemini-flash-latest';
  var PDFJS_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  var NOTES_CTX = 45000;                        /* أقصى عدد حروف تتبعت للموديل في المرة */
  var NOTES_MAX_BYTES = 25 * 1024 * 1024;       /* أكتر من كده نقوله قسّمها */
  var NOTES_INLINE_BYTES = 12 * 1024 * 1024;    /* أقصى حجم يتبعت كملف للموديل */
  var NOTES_MAX_PHOTOS = 6;
  var notesDoc = null;   /* { kind:'pdf'|'photos', name, pages:[{n,text}], photos:[dataUrl], blob, chars } */
  var notesBusy = false;

  function notesState() {
    if (!S.notes) { S.notes = {}; }
    var n = S.notes;
    if (typeof n.key !== 'string') { n.key = ''; }
    if (typeof n.name !== 'string') { n.name = ''; }
    if (typeof n.kind !== 'string') { n.kind = ''; }
    if (typeof n.pages !== 'number') { n.pages = 0; }
    if (typeof n.chars !== 'number') { n.chars = 0; }
    if (typeof n.inline !== 'boolean') { n.inline = false; }
    return n;
  }

  function notesSay(txt) {
    var out = $('notesOut');
    if (!out) { return; }
    out.hidden = false;
    out.textContent = txt;
    out.scrollTop = 0;
  }

  function notesFoot(txt) {
    var out = $('notesOut');
    if (!out || !txt) { return; }
    var f = document.createElement('small');
    f.className = 'notesFoot';
    f.textContent = txt;
    out.appendChild(document.createTextNode('\n\n'));
    out.appendChild(f);
  }

  function notesRender() {
    var st = $('notesStatus'), n = notesState();
    if (!st) { return; }
    if (notesDoc && n.key) {
      var d = notesDoc, line;
      if (d.kind === 'photos') {
        line = (d.photos || []).length + ' صورة من المحاضرة';
      } else {
        line = (d.pages || []).length + ' صفحة';
        if (d.inline) { line += ' · ملزمة مصوّرة (هتتبعت للموديل زي ما هي)'; }
        else if ((d.chars || 0) < 300) { line += ' · مش لاقي نص فيها'; }
      }
      st.textContent = 'الملزمة الحالية: ' + (n.name || 'بدون اسم') + ' — ' + line;
    } else {
      st.textContent = 'مفيش ملزمة. اختار PDF من الآيباد أو صوّر صفحات المحاضرة.';
    }
    var clr = $('notesClear');
    if (clr) { clr.hidden = !n.key; }
  }

  /* ---------- قراءة الـ PDF ---------- */
  /* العامل بتاع pdf.js لازم يتحمّل كنص ويتعمل منه blob، لأن المتصفح بيرفض
     worker من نطاق تاني (زي CDN) */
  function notesWorker(cb) {
    if (window.__notesWorkerUrl) { cb(window.__notesWorkerUrl); return; }
    var done = false;
    function fin(url) { if (!done) { done = true; cb(url); } }
    setTimeout(function () { fin(PDFJS_WORKER); }, 12000);
    fetch(PDFJS_WORKER).then(function (r) { return r.text(); }).then(function (txt) {
      var url = PDFJS_WORKER;
      try { url = URL.createObjectURL(new Blob([txt], { type: 'application/javascript' })); } catch (e) {}
      window.__notesWorkerUrl = url;
      fin(url);
    }).catch(function () { fin(PDFJS_WORKER); });
  }

  function notesLoadPdfJs(cb) {
    if (window.pdfjsLib) {
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(null);
      });
      return;
    }
    var s = document.createElement('script'), done = false;
    s.src = PDFJS_SRC;
    s.onload = function () {
      if (done) { return; }
      done = true;
      notesWorker(function (url) {
        try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = url; } catch (e) {}
        cb(window.pdfjsLib ? null : 'bad');
      });
    };
    s.onerror = function () { if (!done) { done = true; cb('net'); } };
    document.head.appendChild(s);
    setTimeout(function () { if (!done) { done = true; cb('net'); } }, 20000);
  }

  function notesExtract(file, cb) {
    notesLoadPdfJs(function (err) {
      if (err) { cb(err); return; }
      var fr = new FileReader();
      fr.onerror = function () { cb('bad'); };
      fr.onload = function () {
        var doc;
        try {
          doc = window.pdfjsLib.getDocument({ data: new Uint8Array(fr.result), disableFontFace: true });
        } catch (e) { cb('bad'); return; }
        doc.promise.then(function (pdf) {
          var total = Math.min(pdf.numPages, 150), pages = [], i = 1;
          function step() {
            if (i > total) { cb(null, { pages: pages, numPages: pdf.numPages }); return; }
            pdf.getPage(i).then(function (p) {
              return p.getTextContent().then(function (tc) {
                var txt = (tc.items || []).map(function (it) { return it.str || ''; }).join(' ');
                pages.push({ n: i, text: txt.replace(/\s+/g, ' ').trim() });
              });
            }).catch(function () { pages.push({ n: i, text: '' }); }).then(function () { i++; step(); });
          }
          step();
        }).catch(function () { cb('bad'); });
      };
      fr.readAsArrayBuffer(file);
    });
  }

  function notesSave(rec) {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    var key = newKey();
    return DB.put(key, rec).then(function (ok) {
      if (!ok) { notesSay('مش قادر أحفظ الملزمة على الجهاز. جرّب تاني أو مساحة الجهاز بقت ضيقة.'); return false; }
      n.key = key;
      n.name = rec.name || '';
      n.kind = rec.kind;
      n.pages = (rec.pages || []).length || (rec.photos || []).length;
      n.chars = rec.chars || 0;
      n.inline = !!rec.inline;
      saveSettings();
      notesDoc = rec;
      notesRender();
      return true;
    });
  }

  function notesTakePdf(file) {
    var n = notesState(), mb;
    if (!file) { return; }
    if (file.size > NOTES_MAX_BYTES) {
      mb = Math.round(file.size / 1048576);
      notesSay('الملزمة دي ' + mb + ' ميجا، كبيرة أوي. قسّمها لجزئين وارفع الجزء اللي محتاجه، أو صوّر الصفحات اللي عايزها.');
      return;
    }
    notesSay('بقرا الملزمة...');
    notesExtract(file, function (err, res) {
      var pages = [], chars = 0, inline = false;
      if (err || !res) {
        if (file.size > NOTES_INLINE_BYTES) {
          notesSay('الملزمة دي مش مقروءة كملف، وحجمها كبير عشان تتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها.');
          return;
        }
        pages = []; inline = true;
      } else {
        pages = res.pages;
        chars = pages.reduce(function (s, p) { return s + (p.text || '').length; }, 0);
        if (chars < 300) {
          if (file.size > NOTES_INLINE_BYTES) {
            notesSay('الملزمة دي صور مش نص (سكانر)، وحجمها كبير أوي يتبعت للموديل زي ما هي. صوّر الصفحات اللي محتاجها بالكاميرا وكانتونة هيقراها.');
            return;
          }
          inline = true;
        }
      }
      notesSave({ kind: 'pdf', name: file.name || 'ملزمة', pages: pages, chars: chars, inline: inline, blob: file }).then(function (ok) {
        if (!ok) { return; }
        var d = notesDoc;
        notesSay('الملزمة اتقرأت. ' + (d.pages.length ? d.pages.length + ' صفحة' : '') +
          (inline ? ' ودي ملزمة صور فهتتبعت للموديل زي ما هي وقت السؤال.' : '') +
          '\nاسأل كانتونة أي حاجة فيها، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
        say('الملزمة معايا. اسأل براحتك.', null, 6000);
      });
    });
  }

  function notesShrink(file, cb) {
    var url;
    try { url = URL.createObjectURL(file); } catch (e) { cb(null); return; }
    var img = new Image();
    img.onerror = function () { cb(null); };
    img.onload = function () {
      try {
        var w = img.width, h = img.height, k = 1;
        if (Math.max(w, h) > 1400) { k = 1400 / Math.max(w, h); }
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * k));
        c.height = Math.max(1, Math.round(h * k));
        var x = c.getContext('2d');
        if (!x) { cb(null); return; }
        x.drawImage(img, 0, 0, c.width, c.height);
        try { URL.revokeObjectURL(url); } catch (e) {}
        cb(c.toDataURL('image/jpeg', 0.82));
      } catch (e) { cb(null); }
    };
    img.src = url;
  }

  function notesTakePhotos(files) {
    var list = [].slice.call(files || []).slice(0, NOTES_MAX_PHOTOS);
    if (!list.length) { return; }
    notesSay('بجهّز الصور...');
    var out = [], i = 0;
    function step() {
      if (i >= list.length) {
        if (!out.length) { notesSay('الصور دي مش طالعة. جرّب تاني.'); return; }
        notesSave({ kind: 'photos', name: list.length + ' صورة محاضرة', photos: out }).then(function (ok) {
          if (!ok) { return; }
          notesSay('الصور جاهزة (' + out.length + '). اسأل كانتونة من المحاضرة، أو دوس «اعمل أسئلة» أو «فلاش كاردز».');
          say('المحاضرة معايا. اسأل.', null, 6000);
        });
        return;
      }
      notesShrink(list[i], function (data) {
        if (data) { out.push(data); }
        i++; step();
      });
    }
    step();
  }

  function notesClearDoc() {
    var n = notesState();
    if (n.key) { DB.del(n.key); }
    n.key = ''; n.name = ''; n.kind = ''; n.pages = 0; n.chars = 0; n.inline = false;
    saveSettings();
    notesDoc = null;
    notesRender();
    notesSay('مسحت الملزمة من الجهاز.');
  }

  /* ---------- تجهيز الكلام اللي بيتبعت للموديل ---------- */
  function notesWords(q) {
    return (q || '').toLowerCase().replace(/[^\u0621-\u064aa-z0-9\s]/g, ' ').split(/\s+/)
      .filter(function (w) { return w.length > 2; });
  }

  function notesContext(question) {
    var pages = ((notesDoc && notesDoc.pages) || []).filter(function (p) { return (p.text || '').trim().length; });
    if (!pages.length) { return { text: '', used: 0, total: 0 }; }
    var total = pages.reduce(function (s, p) { return s + p.text.length; }, 0);
    if (total <= NOTES_CTX) {
      return {
        text: pages.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
        used: pages.length, total: pages.length
      };
    }
    var words = notesWords(question), scored = pages.map(function (p) {
      var t = p.text.toLowerCase(), sc = 0, i;
      words.forEach(function (w) {
        i = t.indexOf(w);
        while (i >= 0) { sc++; i = t.indexOf(w, i + 1); }
      });
      return { p: p, sc: sc };
    });
    scored.sort(function (a, b) { return b.sc - a.sc; });
    var chosen = [], len = 0;
    for (var k = 0; k < scored.length; k++) {
      if (chosen.length && scored[k].sc === 0) { break; }
      var chunk = '[صفحة ' + scored[k].p.n + '] ' + scored[k].p.text;
      if (chosen.length && len + chunk.length > NOTES_CTX) { break; }
      chosen.push(scored[k].p); len += chunk.length;
    }
    chosen.sort(function (a, b) { return a.n - b.n; });
    return {
      text: chosen.map(function (p) { return '[صفحة ' + p.n + '] ' + p.text; }).join('\n\n'),
      used: chosen.length, total: pages.length
    };
  }

  function notesBlobBase64(blob) {
    return new Promise(function (res) {
      var fr = new FileReader();
      fr.onerror = function () { res(''); };
      fr.onload = function () {
        var s = String(fr.result || ''), i = s.indexOf(',');
        res(i >= 0 ? s.slice(i + 1) : '');
      };
      fr.readAsDataURL(blob);
    });
  }

  function notesInlineParts() {
    var d = notesDoc;
    if (!d) { return Promise.resolve([]); }
    if (d.kind === 'photos') {
      var parts = [];
      (d.photos || []).forEach(function (u) {
        var m = /^data:([^;]+);base64,(.+)$/.exec(u || '');
        if (m) { parts.push({ inline_data: { mime_type: m[1], data: m[2] } }); }
      });
      return Promise.resolve(parts);
    }
    if (!d.inline || !d.blob) { return Promise.resolve([]); }
    return notesBlobBase64(d.blob).then(function (b) {
      return b ? [{ inline_data: { mime_type: 'application/pdf', data: b } }] : [];
    });
  }

  function notesErrorText(j, status) {
    var msg = '';
    try { msg = (j.error && (j.error.message || j.error.status)) || ''; } catch (e) { msg = ''; }
    if (status === 429 || /quota|rate/i.test(msg)) { return 'الحد المجاني للموديل خلص دلوقتي. استنى دقيقة وجرب تاني.'; }
    if (status === 403 || /api key|permission/i.test(msg)) { return 'المفتاح مش مقبول. راجع المفتاح من ⚙️ → الذكاء.'; }
    if (status === 400 && /token|too large|exceed/i.test(msg)) { return 'الملزمة كبيرة على الموديل في مرة واحدة. صوّر جزء منها أو ارفع جزء أصغر.'; }
    return 'الموديل رد بخطأ' + (msg ? ': ' + msg.slice(0, 120) : '') + '. جرب تاني.';
  }

  function notesCall(parts, maxTok) {
    var a = aiState();
    var body = {
      systemInstruction: { parts: [{ text: 'انت مساعد مذاكرة لمحمود، طالب طب سنة أولى في جامعة كفر الشيخ. بتتكلم بالعامية المصرية، مختصر وواضح، ومبتألفش حاجة مش في الملزمة.' }] },
      contents: [{ role: 'user', parts: parts }],
      generationConfig: { maxOutputTokens: maxTok, temperature: 0.3 }
    };
    var ctl = null, to = null;
    try { ctl = new AbortController(); to = setTimeout(function () { ctl.abort(); }, 90000); } catch (e) {}
    return fetch('https://generativelanguage.googleapis.com/v1beta/models/' + NOTES_MODEL + ':generateContent?key=' + encodeURIComponent(a.key), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (to) { clearTimeout(to); }
      return r.json().then(function (j) { return { status: r.status, j: j }; });
    }).then(function (res) {
      var j = res.j || {}, t = '', parts2 = [], i;
      try { parts2 = j.candidates[0].content.parts || []; } catch (e) { parts2 = []; }
      for (i = 0; i < parts2.length; i++) { if (parts2[i] && parts2[i].text) { t += parts2[i].text; } }
      if (!t) {
        var blocked = '';
        try { blocked = j.candidates[0].finishReason || ''; } catch (e) {}
        if (blocked === 'MAX_TOKENS') { return { err: 'الرد اتقطع. جرب تسأل جزء أصغر من الملزمة.' }; }
        return { err: notesErrorText(j, res.status) };
      }
      return { text: t.trim() };
    });
  }

  function notesRun(kind, question) {
    var a = aiState();
    if (!a.on || !a.key || a.key.length < 10) {
      notesSay('الموديل مقفول أو مفيش مفتاح متسجل. شغّله من ⚙️ → الذكاء وحط المفتاح، وبعدها الملازم هتشتغل.');
      return;
    }
    if (!notesDoc || !notesState().key) {
      notesSay('مفيش ملزمة مرفوعة. اختار PDF أو صوّر المحاضرة الأول.');
      return;
    }
    if (notesBusy) { notesSay('استنى شوية، لسه بجاوب على اللي قبله.'); return; }

    var instr, maxTok;
    if (kind === 'quiz') {
      instr = 'اعمل 6 أسئلة اختيار من متعدد من الملزمة دي (أ، ب، ج، د) على شكل امتحان. متكتبش الإجابة تحت كل سؤال. بعد الأسئلة اكتب سطر «الإجابات» وتحته الإجابات الصح، وكل إجابة جانبها رقم صفحتها.';
      maxTok = 1400;
    } else if (kind === 'cards') {
      instr = 'اعمل 8 فلاش كاردز من الملزمة دي. كل واحدة بالشكل ده بالظبط:\nس: ...\nج: ... (صفحة N)\nمن غير أي كلام زيادة.';
      maxTok = 1400;
    } else {
      instr = 'جاوب سؤال محمود من الملزمة اللي معاك بس. لو الإجابة مش موجودة في الملزمة قول: «مش موجود في الملزمة» من غير تخمين. واذكر رقم الصفحة في آخر الإجابة كده: (صفحة 3).';
      maxTok = 700;
    }

    var ctx = notesContext(question || '');
    var useInline = !ctx.text;
    notesBusy = true;
    notesSay('بفكر...');

    var chain;
    if (useInline) {
      chain = notesInlineParts().then(function (iparts) {
        if (!iparts.length) { return { err: 'الملزمة دي مش فيها نص مقروء ومش قادر أبعت صورها. صوّر الصفحات بالكاميرا وجرب.' }; }
        var parts = [{ text: instr }].concat(iparts);
        if (question) { parts.push({ text: 'السؤال: ' + question }); }
        return notesCall(parts, maxTok);
      });
    } else {
      var head = instr + '\n\nالملزمة: «' + (notesState().name || 'ملزمة') + '»\n\n' + ctx.text;
      if (question) { head += '\n\nالسؤال: ' + question; }
      chain = notesCall([{ text: head }], maxTok);
    }

    chain.then(function (res) {
      notesBusy = false;
      if (res.err) { notesSay(res.err); return; }
      notesSay(res.text);
      if (useInline) { notesFoot('رد من صور الملزمة نفسها، مش من نص مستخرج.'); }
      else if (ctx.used < ctx.total) {
        notesFoot('جاوبت من ' + ctx.used + ' صفحة من ' + ctx.total + ' (أقرب الصفحات لسؤالك) عشان الملزمة كبيرة.');
      }
      if (kind === 'ask') { say('الرد في الملزمة فوق ☝️', null, 7000); }
      else if (kind === 'quiz') { say('الأسئلة جاهزة. حل الأول وبعدين بص على الإجابات.', null, 8000); }
      else { say('الفلاش كاردز جاهزة.', null, 7000); }
    }).catch(function (e) {
      notesBusy = false;
      notesSay('مش قادر أوصل للموديل دلوقتي. اتأكد من النت وجرب تاني.');
    });
  }

  /* ---------- تشغيل الشاشة ---------- */
  function notesOpen() {
    var box = $('notes');
    if (!box) { return; }
    box.hidden = false;
    notesRender();
  }
  function notesClose() {
    var box = $('notes');
    if (box) { box.hidden = true; }
  }

  function notesBoot() {
    notesState();
    var btn = $('notesBtn'), box = $('notes'), closeBtn = $('notesClose');
    var pdfIn = $('notesPdfInput'), imgIn = $('notesImgInput');
    if (btn) { btn.addEventListener('click', function (ev) { ev.stopPropagation(); notesOpen(); }); }
    if (closeBtn) { closeBtn.addEventListener('click', function (ev) { ev.stopPropagation(); notesClose(); }); }
    if (box) { box.addEventListener('click', function (ev) { if (ev.target === box) { notesClose(); } }); }
    if (pdfIn) {
      pdfIn.addEventListener('change', function () {
        var f = pdfIn.files && pdfIn.files[0];
        pdfIn.value = '';
        if (f) { notesTakePdf(f); }
      });
    }
    if (imgIn) {
      imgIn.addEventListener('change', function () {
        var fs = imgIn.files;
        imgIn.value = '';
        if (fs && fs.length) { notesTakePhotos(fs); }
      });
    }
    var pickPdf = $('notesPickPdf'), pickImg = $('notesPickImg'), clr = $('notesClear');
    if (pickPdf && pdfIn) { pickPdf.addEventListener('click', function (ev) { ev.stopPropagation(); pdfIn.click(); }); }
    if (pickImg && imgIn) { pickImg.addEventListener('click', function (ev) { ev.stopPropagation(); imgIn.click(); }); }
    if (clr) { clr.addEventListener('click', function (ev) { ev.stopPropagation(); notesClearDoc(); }); }

    var askIn = $('notesAskInput'), askBtn = $('notesAskBtn');
    function doAsk() {
      var q = (askIn && askIn.value || '').trim();
      if (!q) { notesSay('اكتب سؤالك الأول.'); return; }
      if (askIn) { askIn.value = ''; }
      notesRun('ask', q);
    }
    if (askBtn) { askBtn.addEventListener('click', function (ev) { ev.stopPropagation(); doAsk(); }); }
    if (askIn) {
      askIn.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') { ev.preventDefault(); doAsk(); }
      });
    }
    var quiz = $('notesQuiz'), cards = $('notesCards');
    if (quiz) { quiz.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('quiz', ''); }); }
    if (cards) { cards.addEventListener('click', function (ev) { ev.stopPropagation(); notesRun('cards', ''); }); }

    notesRender();
    if (notesState().key) {
      DB.get(notesState().key).then(function (v) {
        if (v) { notesDoc = v; notesRender(); }
      });
    }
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
        if (S.design.bgKey) { dropAsset(S.design.bgKey); }
        S.design.bgKey = putImage(dataUrl);
        saveSettings();
        applySceneBg();
        say(pick(LINES.bgOk));
      });
      try { bgInput.value = ''; } catch (e) {}
    });
  }

  if (petWrap) {
    petWrap.addEventListener('click', function () {
      if (sleeping) { wake(); return; }
      if (gameOn) return;
      if (djOn) { exitDj(); return; }
      if (activeChar()) { charTap(); return; }
      if (typeof aiPetTap === 'function' && aiPetTap()) { return; }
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
  function loadSettings() {
    var raw = load(KEY_SET), v = null;
    if (raw) { try { v = JSON.parse(raw); } catch (e) { v = null; } }
    if (v && v.v === 2 && v.sections) { S = v; }

    S.design = S.design || {};
    ['main', 'friends', 'soft'].forEach(function (k) {
      if (!S.sections[k]) { S.sections[k] = { characters: [], outfits: [] }; }
      if (!S.sections[k].characters) { S.sections[k].characters = []; }
      if (!S.sections[k].outfits) { S.sections[k].outfits = []; }
      S.sections[k].characters.forEach(function (c) {
        if (!c.outfits) { c.outfits = []; }
        if (!c.lines) { c.lines = []; }
      });
    });
    if (!S.cur) { S.cur = { main: null, friends: null, soft: null }; }
    if (!S.worn) { S.worn = { main: 'base', friends: 'base', soft: 'base' }; }
    if (!S.active || !S.sections[S.active]) { S.active = 'main'; }

    var main = S.sections.main;
    var hasDiaa = false;
    main.characters.forEach(function (c) { if (c.id === 'diaa') { hasDiaa = true; } });
    if (!hasDiaa) { main.characters.unshift(diaaCharacter()); }

    Object.keys(S.cur).forEach(function (k) {
      var sec = S.sections[k];
      if (S.cur[k] && !sec.characters.some(function (c) { return c.id === S.cur[k]; })) { S.cur[k] = null; }
    });
  }

  function migrateOld() {
    var raw = load('cantona.outfits.v1');
    if (raw) {
      try {
        var arr = JSON.parse(raw) || [];
        arr.forEach(function (o) {
          if (o && o.data) {
            S.sections.main.outfits.push({
              id: o.id || ('o' + Date.now().toString(36)),
              name: o.name || 'لبس',
              key: putImage(o.data)
            });
          }
        });
      } catch (e) {}
      try {
        localStorage.removeItem('cantona.outfits.v1');
        localStorage.removeItem('cantona.worn.v1');
      } catch (e) {}
    }
    var bg = load(KEY_BG);
    if (bg && bg.indexOf('data:') === 0) {
      S.design.bgKey = putImage(bg);
      try { localStorage.removeItem(KEY_BG); } catch (e) {}
    }
  }

  function hydrateAssets() {
    return DB.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return DB.get(k).then(function (v) { return { k: k, v: v }; });
      }));
    }).then(function (rows) {
      rows.forEach(function (r) {
        var v = r.v;
        if (!v || !v.kind) { return; }
        if (v.kind === 'img') { ASSETS[r.k] = v.data; ASSET_KIND[r.k] = 'img'; }
        else if (v.kind === 'audio') {
          try { ASSETS[r.k] = URL.createObjectURL(v.data); } catch (e) { ASSETS[r.k] = ''; }
          ASSET_KIND[r.k] = 'audio';
        }
      });
    }).catch(function () {});
  }

  function switchSection(key) {
    if (!S.sections[key]) { return; }
    S.active = key;
    saveSettings();
    applyScene();
    renderSectionBar();
    renderWardrobe();
    closePeople();
    var c = activeChar();
    say(c ? ('قسم ' + SECTION_NAMES[key] + '. ' + c.name + ' معاك.') : ('قسم ' + SECTION_NAMES[key] + '.'), null, 5000);
  }

  function wireEditor() {
    if (settingsBtn) {
      settingsBtn.addEventListener('click', function (ev) { ev.stopPropagation(); openEditor('design'); });
    }
    if (editorClose) {
      editorClose.addEventListener('click', function (ev) { ev.stopPropagation(); saveSettings(); closeEditor(); });
    }
    if (editorTabs) {
      [].slice.call(editorTabs.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          editorTab = b.dataset.tab;
          renderEditor();
        });
      });
    }
    if (sectionBar) {
      [].slice.call(sectionBar.children).forEach(function (b) {
        b.addEventListener('click', function (ev) {
          ev.stopPropagation();
          if (b.dataset && b.dataset.sec) { switchSection(b.dataset.sec); }
        });
      });
    }
    if (peopleChip) {
      peopleChip.addEventListener('click', function (ev) { ev.stopPropagation(); openPeople(); });
    }
    var peopleCloseBtn = $('peopleClose');
    if (peopleCloseBtn) {
      peopleCloseBtn.addEventListener('click', function (ev) { ev.stopPropagation(); closePeople(); });
    }
    if (people) {
      people.addEventListener('click', function (ev) { if (ev.target === people) { closePeople(); } });
    }
    if (editor) {
      editor.addEventListener('click', function (ev) { if (ev.target === editor) { saveSettings(); closeEditor(); } });
    }
  }

  function boot() {
    loadSettings();
    if (!load(KEY_SET)) { migrateOld(); }
    wireEditor();
    applyDesign();
    renderSectionBar();
    applyScene();
    if (typeof catBoot === 'function') { catBoot(); }
    if (typeof prayBoot === 'function') { prayBoot(); }
    if (typeof aiBoot === 'function') { aiBoot(); }
    if (typeof notesBoot === 'function') { notesBoot(); }
    saveSettings();
    say(LINES.greet, [{ label: 'تمام', act: hideBubble }], 12000);
    hydrateAssets().then(function () {
      applyScene();
      renderWardrobe();
      renderSectionBar();
    });
  }

  boot();
})();
