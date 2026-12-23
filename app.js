/* Aplikasi belajar Bahasa Indonesia untuk PAUD */
"use strict";

  /* ===== DATA ===== */
  var LETTERS = [
    { l: "A", word: "Apel", emoji: "🍎" },
    { l: "B", word: "Bola", emoji: "⚽" },
    { l: "C", word: "Cicak", emoji: "🦎" },
    { l: "D", word: "Domba", emoji: "🐑" },
    { l: "E", word: "Elang", emoji: "🦅" },
    { l: "F", word: "Foto", emoji: "📷" },
    { l: "G", word: "Gajah", emoji: "🐘" },
    { l: "H", word: "Harimau", emoji: "🐯" },
    { l: "I", word: "Ikan", emoji: "🐟" },
    { l: "J", word: "Jeruk", emoji: "🍊" },
    { l: "K", word: "Kucing", emoji: "🐱" },
    { l: "L", word: "Lampu", emoji: "💡" },
    { l: "M", word: "Mobil", emoji: "🚗" },
    { l: "N", word: "Nasi", emoji: "🍚" },
    { l: "O", word: "Obat", emoji: "💊" },
    { l: "P", word: "Pisang", emoji: "🍌" },
    { l: "Q", word: "Qari", emoji: "📖" },
    { l: "R", word: "Roti", emoji: "🍞" },
    { l: "S", word: "Sapi", emoji: "🐄" },
    { l: "T", word: "Topi", emoji: "🎩" },
    { l: "U", word: "Ular", emoji: "🐍" },
    { l: "V", word: "Vas", emoji: "🏺" },
    { l: "W", word: "Wortel", emoji: "🥕" },
    { l: "X", word: "Xilofon", emoji: "🎵" },
    { l: "Y", word: "Yoyo", emoji: "🪀" },
    { l: "Z", word: "Zebra", emoji: "🦓" }
  ];

  var CONSONANTS = ["b", "c", "d", "k", "l", "m", "p", "s", "t"];
  var VOWELS = ["a", "i", "u", "e", "o"];

  var WORDS = [
    { word: "Ibu", emoji: "👩" },
    { word: "Ayah", emoji: "👨" },
    { word: "Bola", emoji: "⚽" },
    { word: "Buku", emoji: "📚" },
    { word: "Kursi", emoji: "🪑" },
    { word: "Pintu", emoji: "🚪" },
    { word: "Sepatu", emoji: "👟" },
    { word: "Topi", emoji: "🧢" },
    { word: "Payung", emoji: "☂️" },
    { word: "Bunga", emoji: "🌸" },
    { word: "Pohon", emoji: "🌳" },
    { word: "Matahari", emoji: "☀️" },
    { word: "Bulan", emoji: "🌙" },
    { word: "Bintang", emoji: "⭐" },
    { word: "Kucing", emoji: "🐱" },
    { word: "Anjing", emoji: "🐶" },
    { word: "Ikan", emoji: "🐟" },
    { word: "Burung", emoji: "🐦" },
    { word: "Mobil", emoji: "🚗" },
    { word: "Sepeda", emoji: "🚲" },
    { word: "Nasi", emoji: "🍚" },
    { word: "Roti", emoji: "🍞" },
    { word: "Susu", emoji: "🥛" },
    { word: "Air", emoji: "💧" },
    { word: "Apel", emoji: "🍎" },
    { word: "Pisang", emoji: "🍌" },
    { word: "Jeruk", emoji: "🍊" },
    { word: "Semangka", emoji: "🍉" }
  ];

  var TOTAL_QUIZ = 10;

  /* Tebak-tebakan anak. pics = gambar petunjuk, correct = jawaban benar. */
  var RIDDLES = [
    {
      question: "Pisang sama pisang. Jadi apa?",
      pics: ["🍌", "🍌"],
      correct: "Dua pisang",
      options: [
        { name: "Satu pisang", emoji: "🍌" },
        { name: "Dua pisang", emoji: "🍌🍌" },
        { name: "Tiga pisang", emoji: "🍌🍌🍌" }
      ]
    },
    {
      question: "Kucing sama kucing. Jadi apa?",
      pics: ["🐱", "🐱"],
      correct: "Dua kucing",
      options: [
        { name: "Satu kucing", emoji: "🐱" },
        { name: "Dua kucing", emoji: "🐱🐱" },
        { name: "Tiga kucing", emoji: "🐱🐱🐱" }
      ]
    },
    {
      question: "Aku kuning dan panjang. Monyet suka makan aku. Siapa aku?",
      correct: "Pisang",
      options: [
        { name: "Apel", emoji: "🍎" },
        { name: "Pisang", emoji: "🍌" },
        { name: "Jeruk", emoji: "🍊" }
      ]
    },
    {
      question: "Aku punya belalai panjang dan telinga lebar. Siapa aku?",
      correct: "Gajah",
      options: [
        { name: "Gajah", emoji: "🐘" },
        { name: "Kucing", emoji: "🐱" },
        { name: "Kelinci", emoji: "🐰" }
      ]
    },
    {
      question: "Aku bulat dan bisa memantul. Aku dipakai untuk bermain. Siapa aku?",
      correct: "Bola",
      options: [
        { name: "Buku", emoji: "📚" },
        { name: "Bola", emoji: "⚽" },
        { name: "Topi", emoji: "🧢" }
      ]
    },
    {
      question: "Aku bersinar di langit malam. Aku ditemani bintang-bintang. Siapa aku?",
      correct: "Bulan",
      options: [
        { name: "Matahari", emoji: "☀️" },
        { name: "Bulan", emoji: "🌙" },
        { name: "Pelangi", emoji: "🌈" }
      ]
    },
    {
      question: "Aku binatang kecil berwarna hijau. Aku suka melompat. Siapa aku?",
      correct: "Katak",
      options: [
        { name: "Ikan", emoji: "🐟" },
        { name: "Burung", emoji: "🐦" },
        { name: "Katak", emoji: "🐸" }
      ]
    },
    {
      question: "Aku dipakai di kepala. Aku melindungi kepala dari panas. Siapa aku?",
      correct: "Topi",
      options: [
        { name: "Sepatu", emoji: "👟" },
        { name: "Topi", emoji: "🧢" },
        { name: "Payung", emoji: "☂️" }
      ]
    }
  ];

  var TOTAL_RIDDLES = RIDDLES.length;

  /* Gambar untuk puzzle susun. */
  var PUZZLES = [
    { word: "Apel", emoji: "🍎" },
    { word: "Pisang", emoji: "🍌" },
    { word: "Kucing", emoji: "🐱" },
    { word: "Kupu-kupu", emoji: "🦋" },
    { word: "Mobil", emoji: "🚗" },
    { word: "Pelangi", emoji: "🌈" },
    { word: "Gajah", emoji: "🐘" },
    { word: "Semangka", emoji: "🍉" }
  ];

  /* Lagu anak. Notasi angka: 1-7 = do-si, tanda + = oktaf tinggi, tanda - = oktaf rendah. Format token: "nada:ketuk". */
  var SONGS = [
    {
      title: "Balonku",
      emoji: "🎈",
      beat: 0.5,
      lines: [
        { text: "Balonku ada lima", notes: "3:1 4:1 5:1 1+:0.5 5:0.5 3:1 5:1" },
        { text: "Rupa-rupa warnanya", notes: "2:1 3:1 4:1 2:0.5 5:0.5 4:1 3:1" },
        { text: "Hijau kuning kelabu", notes: "3:1 3:1 6:1 6:1 7:0.5 1+:0.5 5:1" },
        { text: "Merah muda dan biru", notes: "3:1 4:1 5:1 4:0.5 3:0.5 2:1 1:1" },
        { text: "Meletus balon hijau, dor!", notes: "3:1 4:1 5:1 1+:0.5 5:0.5 3:0.5 5:0.5 1+:1" },
        { text: "Hatiku sangat kacau", notes: "2:1 3:1 4:1 2:0.5 5:0.5 4:1 3:1" },
        { text: "Balonku tinggal empat", notes: "3:1 3:1 6:1 6:1 7:0.5 1+:0.5 5:1" },
        { text: "Kupegang erat-erat", notes: "2:1 2:1 5:1 4:0.5 3:0.5 2:0.5 1:1" }
      ]
    },
    {
      title: "Pelangi",
      emoji: "🌈",
      beat: 0.55,
      lines: [
        { text: "Pelangi, pelangi", notes: "5:1 3:1 3:1 3:1 3:0.5 3:0.5" },
        { text: "Alangkah indahmu", notes: "3:0.5 2:0.5 1:1 7-:0.5 1:0.5 2:1" },
        { text: "Merah, kuning, hijau", notes: "5:1 4:1 4:1 4:0.5 3:0.5 2:1" },
        { text: "Di langit yang biru", notes: "4:1 3:0.5 2:0.5 1:1 2:0.5 3:0.5" },
        { text: "Pelukismu Agung, siapa gerangan", notes: "3:0.5 5:0.5 5:1 5:1 3:0.5 4:0.5 4:1 3:0.5 3:0.5 3:0.5 1:0.5 2:1.5" },
        { text: "Pelangi, pelangi, ciptaan Tuhan", notes: "5:1 1+:0.5 3:0.5 3:0.5 2:0.5 4:0.5 3:1 3:0.5 2:0.5 2:0.5 1:1" }
      ]
    },
    {
      title: "Naik ke Puncak Gunung",
      emoji: "⛰️",
      beat: 0.45,
      lines: [
        { text: "Naik, naik ke puncak gunung", notes: "5:0.5 1+:0.5 1+:0.5 1+:0.5 2+:0.5 3+:0.5 3+:0.5 3+:0.5 1+:1" },
        { text: "Tinggi, tinggi sekali", notes: "4+:0.5 3+:0.5 2+:0.5 7:0.5 1+:0.5 2+:0.5 1+:1" },
        { text: "Naik, naik ke puncak gunung", notes: "5:0.5 1+:0.5 1+:0.5 1+:0.5 3+:0.5 5+:0.5 5+:0.5 3+:0.5 1+:1" },
        { text: "Tinggi, tinggi sekali", notes: "3+:0.5 2+:0.5 1+:0.5 7:0.5 1+:0.5 2+:0.5 1+:1" },
        { text: "Kiri kanan kulihat saja", notes: "5:0.5 6:0.5 6:0.5 4:0.5 6:0.5 5:0.5 5:0.5 5:0.5 3:1" },
        { text: "Banyak pohon cemara", notes: "5:0.5 5:0.5 4:0.5 2:0.5 3:0.5 4:0.5 3:0.5 4:0.5 5:1.5" },
        { text: "Kiri kanan kulihat saja", notes: "5:0.5 6:0.5 6:0.5 4:0.5 6:0.5 5:0.5 5:0.5 5:0.5 3:1" },
        { text: "Banyak pohon cemara", notes: "5:0.5 5:0.5 4:0.5 2:0.5 3:0.5 2:0.5 1:1.5" }
      ]
    },
    {
      title: "Bangun Tidur",
      emoji: "🌅",
      beat: 0.45,
      lines: [
        { text: "Bangun tidur ku terus mandi", notes: "5:0.5 1+:0.5 3+:0.5 5+:0.5 6+:0.5 3+:0.5 5+:0.5 4+:0.5 2+:1" },
        { text: "Tidak lupa menggosok gigi", notes: "5:0.5 7:0.5 2+:0.5 4+:0.5 4+:0.5 6+:0.5 5+:0.5 4+:0.5 3+:1" },
        { text: "Habis mandi ku tolong ibu", notes: "5:0.5 1+:0.5 3+:0.5 5+:0.5 6+:0.5 3+:0.5 5+:0.5 4+:0.5 2+:1" },
        { text: "Membersihkan tempat tidurku", notes: "5:0.5 7:0.5 2+:0.5 4+:0.5 4+:0.5 6+:0.5 5+:0.5 7:0.5 1+:1.5" }
      ]
    },
    {
      title: "Lagu ABC",
      emoji: "🔤",
      beat: 0.5,
      lines: [
        { text: "A B C D E F G", notes: "1:1 1:1 5:1 5:1 6:1 6:1 5:2" },
        { text: "H I J K L M N O P", notes: "4:1 4:1 3:1 3:1 2:1 2:1 1:2" },
        { text: "Q R S T U V", notes: "5:1 5:1 4:1 4:1 3:1 3:1 2:2" },
        { text: "W X Y dan Z", notes: "5:1 5:1 4:1 4:1 3:1 3:1 2:2" },
        { text: "Sekarang aku tahu", notes: "1:1 1:1 5:1 5:1 6:1 6:1 5:2" },
        { text: "A B C D E F G", notes: "4:1 4:1 3:1 3:1 2:1 2:1 1:2" }
      ]
    }
  ];

  var NOTE_FREQ = { 1: 261.63, 2: 293.66, 3: 329.63, 4: 349.23, 5: 392.0, 6: 440.0, 7: 493.88 };

  /* Harakat untuk huruf hijaiyah. mark = tanda Arab, label = bunyi. */
  var HARAKATS = [
    { id: "fathah", name: "Fathah", mark: "\u064E", vowel: "a", tanwin: false, label: "a" },
    { id: "kasrah", name: "Kasrah", mark: "\u0650", vowel: "i", tanwin: false, label: "i" },
    { id: "dammah", name: "Dammah", mark: "\u064F", vowel: "u", tanwin: false, label: "u" },
    { id: "fathatain", name: "Fathatain", mark: "\u064B", vowel: "a", tanwin: true, label: "an" },
    { id: "kasratain", name: "Kasratain", mark: "\u064D", vowel: "i", tanwin: true, label: "in" },
    { id: "dammatain", name: "Dammatain", mark: "\u064C", vowel: "u", tanwin: true, label: "un" }
  ];

  var HIJAIYAH = [
    { ar: "ا", name: "Alif", lat: "" },
    { ar: "ب", name: "Ba", lat: "b" },
    { ar: "ت", name: "Ta", lat: "t" },
    { ar: "ث", name: "Tsa", lat: "ts" },
    { ar: "ج", name: "Jim", lat: "j" },
    { ar: "ح", name: "Ha", lat: "h" },
    { ar: "خ", name: "Kho", lat: "kh" },
    { ar: "د", name: "Dal", lat: "d" },
    { ar: "ذ", name: "Dzal", lat: "dz" },
    { ar: "ر", name: "Ra", lat: "r" },
    { ar: "ز", name: "Zai", lat: "z" },
    { ar: "س", name: "Sin", lat: "s" },
    { ar: "ش", name: "Syin", lat: "sy" },
    { ar: "ص", name: "Shad", lat: "sh" },
    { ar: "ض", name: "Dhad", lat: "dh" },
    { ar: "ط", name: "Tha", lat: "th" },
    { ar: "ظ", name: "Zha", lat: "zh" },
    { ar: "ع", name: "'Ain", lat: "'" },
    { ar: "غ", name: "Ghain", lat: "gh" },
    { ar: "ف", name: "Fa", lat: "f" },
    { ar: "ق", name: "Qaf", lat: "q" },
    { ar: "ك", name: "Kaf", lat: "k" },
    { ar: "ل", name: "Lam", lat: "l" },
    { ar: "م", name: "Mim", lat: "m" },
    { ar: "ن", name: "Nun", lat: "n" },
    { ar: "و", name: "Wau", lat: "w" },
    { ar: "ه", name: "Ha", lat: "h" },
    { ar: "ي", name: "Ya", lat: "y" }
  ];

  /* Menulis dan membaca. */
  var TULIS_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var TULIS_WORDS = ["IBU", "AYAH", "BOLA", "BUKU", "SUSU", "TOPI", "KAKI", "ROTI"];
  var BACA_SENTENCES = [
    { words: ["Ibu", "makan", "nasi"], emoji: "👩🍚" },
    { words: ["Ayah", "minum", "susu"], emoji: "👨🥛" },
    { words: ["Adik", "main", "bola"], emoji: "🧒⚽" },
    { words: ["Kakak", "baca", "buku"], emoji: "🧒📚" },
    { words: ["Kucing", "makan", "ikan"], emoji: "🐱🐟" },
    { words: ["Burung", "terbang", "tinggi"], emoji: "🐦☁️" },
    { words: ["Sapi", "makan", "rumput"], emoji: "🐄🌿" },
    { words: ["Aku", "sayang", "ibu"], emoji: "🥰👩" }
  ];

  /* ===== STATE ===== */
  var soundOn = true;
  var currentScreen = "home";
  var currentLetter = null;
  var quiz = { index: 0, score: 0, target: null, locked: false };
  var riddle = { index: 0, score: 0, current: null, locked: false };
  var puzzle = { current: null, slots: [0, 1, 2, 3], selected: null, done: false, pieces: [] };
  var harakat = { h: null, letter: null };
  var tulis = { mode: "huruf", item: "A", drawing: false, last: null };

  /* ===== ELEMEN ===== */
  var screens = document.querySelectorAll(".screen");
  var homeBtn = document.getElementById("homeBtn");
  var soundBtn = document.getElementById("soundBtn");
  var letterGrid = document.getElementById("letterGrid");
  var syllableList = document.getElementById("syllableList");
  var wordGrid = document.getElementById("wordGrid");
  var quizProgress = document.getElementById("quizProgress");
  var quizStars = document.getElementById("quizStars");
  var quizQuestion = document.getElementById("quizQuestion");
  var quizOptions = document.getElementById("quizOptions");
  var quizFeedback = document.getElementById("quizFeedback");
  var quizResult = document.getElementById("quizResult");
  var resultTitle = document.getElementById("resultTitle");
  var resultText = document.getElementById("resultText");
  var repeatBtn = document.getElementById("repeatBtn");
  var playAgainBtn = document.getElementById("playAgainBtn");
  var letterModal = document.getElementById("letterModal");
  var modalClose = document.getElementById("modalClose");
  var modalLetter = document.getElementById("modalLetter");
  var modalEmoji = document.getElementById("modalEmoji");
  var modalWord = document.getElementById("modalWord");
  var modalSpeak = document.getElementById("modalSpeak");
  var songChips = document.getElementById("songChips");
  var songEmoji = document.getElementById("songEmoji");
  var songTitle = document.getElementById("songTitle");
  var songLyrics = document.getElementById("songLyrics");
  var songPlayBtn = document.getElementById("songPlayBtn");
  var songStopBtn = document.getElementById("songStopBtn");
  var riddleProgress = document.getElementById("riddleProgress");
  var riddleBoard = document.getElementById("riddleBoard");
  var riddleClue = document.getElementById("riddleClue");
  var riddleStars = document.getElementById("riddleStars");
  var riddleQuestion = document.getElementById("riddleQuestion");
  var riddleOptions = document.getElementById("riddleOptions");
  var riddleFeedback = document.getElementById("riddleFeedback");
  var riddleResult = document.getElementById("riddleResult");
  var riddleResultTitle = document.getElementById("riddleResultTitle");
  var riddleResultText = document.getElementById("riddleResultText");
  var riddleRepeatBtn = document.getElementById("riddleRepeatBtn");
  var riddleAgainBtn = document.getElementById("riddleAgainBtn");
  var puzzleChips = document.getElementById("puzzleChips");
  var puzzleTarget = document.getElementById("puzzleTarget");
  var puzzleGrid = document.getElementById("puzzleGrid");
  var puzzleMessage = document.getElementById("puzzleMessage");
  var puzzleAgainBtn = document.getElementById("puzzleAgainBtn");
  var harakatChips = document.getElementById("harakatChips");
  var harakatBig = document.getElementById("harakatBig");
  var harakatLatin = document.getElementById("harakatLatin");
  var harakatCaption = document.getElementById("harakatCaption");
  var harakatSpeakBtn = document.getElementById("harakatSpeakBtn");
  var harakatGrid = document.getElementById("harakatGrid");
  var tulisModeChips = document.getElementById("tulisModeChips");
  var tulisBoard = document.getElementById("tulisBoard");
  var tulisChips = document.getElementById("tulisChips");
  var traceBox = document.getElementById("traceBox");
  var traceGuide = document.getElementById("traceGuide");
  var traceCanvas = document.getElementById("traceCanvas");
  var traceClearBtn = document.getElementById("traceClearBtn");
  var traceSpeakBtn = document.getElementById("traceSpeakBtn");
  var bacaBoard = document.getElementById("bacaBoard");
  var bacaList = document.getElementById("bacaList");

  /* ===== SUARA ===== */
  var audioCtx = null;
  var idVoice = null;

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    var voices = window.speechSynthesis.getVoices();
    idVoice =
      voices.find(function (v) { return v.lang && v.lang.toLowerCase() === "id-id"; }) ||
      voices.find(function (v) { return v.lang && v.lang.toLowerCase().indexOf("id") === 0; }) ||
      null;
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text, rate) {
    if (!soundOn || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "id-ID";
      u.rate = rate || 1;
      u.pitch = 1.15;
      if (idVoice) u.voice = idVoice;
      window.speechSynthesis.speak(u);
    } catch (e) {
      /* abaikan jika browser tidak mendukung */
    }
  }

  function stopSpeak() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function getAudio() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function tone(freq, start, duration, type) {
    var ctx = getAudio();
    if (!ctx || !soundOn) return;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    var t = ctx.currentTime + start;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  function playChime() {
    tone(523.25, 0, 0.18);
    tone(659.25, 0.12, 0.18);
    tone(783.99, 0.24, 0.3);
  }

  function playOops() {
    tone(220, 0, 0.18, "triangle");
    tone(180, 0.15, 0.25, "triangle");
  }

  function playPop() {
    tone(660, 0, 0.09);
  }

  /* ===== NAVIGASI ===== */
  function showScreen(name) {
    currentScreen = name;
    screens.forEach(function (s) {
      s.classList.toggle("active", s.id === "screen-" + name);
    });
    stopSpeak();
    stopSong();
    closeModal();
    window.scrollTo({ top: 0, behavior: "smooth" });
    homeBtn.style.visibility = name === "home" ? "hidden" : "visible";

    if (name === "letters") speak("Kenali huruf. Sentuh huruf yang kamu mau.");
    if (name === "songs") speak("Nyanyi yuk! Sentuh judul lagu yang kamu suka.");
    if (name === "syllables") speak("Suku kata. Sentuh suku kata, lalu dengarkan.");
    if (name === "words") speak("Kenali kata. Sentuh gambar, lalu dengarkan namanya.");
    if (name === "quiz") startQuiz();
    if (name === "riddles") startRiddles();
    if (name === "puzzle") speak("Puzzle. Sentuh dua keping untuk menukar gambar.");
    if (name === "harakat") speak("Mari kenali harakat. Pilih harakat, lalu sentuh huruf hijaiyah.");
    if (name === "tulisbaca") {
      resizeTrace();
      speak("Belajar menulis dan membaca. Pilih cara belajar.", 0.95);
    }
  }

  document.querySelectorAll("[data-go]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      getAudio(); /* siapkan audio setelah sentuhan pengguna */
      playPop();
      showScreen(btn.getAttribute("data-go"));
    });
  });

  homeBtn.addEventListener("click", function () {
    showScreen("home");
  });

  /* ===== TOMBOL SUARA ===== */
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.classList.toggle("off", !soundOn);
    soundBtn.innerHTML = soundOn ? "🔊 <span>Suara</span>" : "🔇 <span>Suara</span>";
    if (!soundOn) {
      stopSpeak();
      stopSong();
    } else {
      getAudio();
      speak("Suara dinyalakan.");
    }
  });

  /* ===== KENALI HURUF ===== */
  function buildLetters() {
    LETTERS.forEach(function (item) {
      var btn = document.createElement("button");
      btn.className = "letter-btn";
      btn.type = "button";
      btn.setAttribute("aria-label", "Huruf " + item.l + " untuk " + item.word);
      btn.innerHTML =
        '<span class="big">' + item.l + '</span>' +
        '<span class="mini" aria-hidden="true">' + item.emoji + "</span>";
      btn.addEventListener("click", function () {
        openLetter(item);
      });
      letterGrid.appendChild(btn);
    });
  }

  function openLetter(item) {
    currentLetter = item;
    modalLetter.textContent = item.l;
    modalEmoji.textContent = item.emoji;
    modalWord.textContent = item.word;
    letterModal.classList.remove("hidden");
    playPop();
    speak(item.l + ". " + item.l + " untuk " + item.word + ".");
  }

  function closeModal() {
    letterModal.classList.add("hidden");
  }

  modalClose.addEventListener("click", function () {
    closeModal();
    stopSpeak();
  });

  letterModal.addEventListener("click", function (e) {
    if (e.target === letterModal) {
      closeModal();
      stopSpeak();
    }
  });

  modalSpeak.addEventListener("click", function () {
    if (currentLetter) {
      speak(currentLetter.l + ". " + currentLetter.l + " untuk " + currentLetter.word + ".");
    }
  });

  /* ===== SUKU KATA ===== */
  function buildSyllables() {
    CONSONANTS.forEach(function (c) {
      var row = document.createElement("div");
      row.className = "syllable-row";

      var head = document.createElement("span");
      head.className = "syllable-head";
      head.textContent = c.toUpperCase();
      row.appendChild(head);

      var wrap = document.createElement("div");
      wrap.className = "syllable-buttons";

      VOWELS.forEach(function (v) {
        var syl = c + v;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "syllable-btn";
        btn.textContent = syl;
        btn.setAttribute("aria-label", "Suku kata " + syl);
        btn.addEventListener("click", function () {
          playPop();
          document.querySelectorAll(".syllable-btn.speaking").forEach(function (b) {
            b.classList.remove("speaking");
          });
          btn.classList.add("speaking");
          speak(syl, 0.85);
          setTimeout(function () { btn.classList.remove("speaking"); }, 1100);
        });
        wrap.appendChild(btn);
      });

      row.appendChild(wrap);
      syllableList.appendChild(row);
    });
  }

  /* ===== KENALI KATA ===== */
  function buildWords() {
    WORDS.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-card";
      btn.setAttribute("aria-label", item.word);
      btn.innerHTML =
        '<span class="word-emoji" aria-hidden="true">' + item.emoji + "</span>" +
        '<span class="word-name">' + item.word + "</span>";
      btn.addEventListener("click", function () {
        playPop();
        speak(item.word, 0.9);
      });
      wordGrid.appendChild(btn);
    });
  }

  /* ===== KUIS ===== */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function renderStars() {
    var html = "";
    for (var i = 0; i < TOTAL_QUIZ; i++) {
      if (i < quiz.score) {
        html += '<span class="star-on">⭐</span>';
      } else {
        html += "<span>☆</span>";
      }
    }
    quizStars.innerHTML = html;
  }

  function startQuiz() {
    quiz = { index: 0, score: 0, target: null, locked: false };
    quizResult.classList.add("hidden");
    document.querySelector(".quiz-board").classList.remove("hidden");
    renderStars();
    nextQuestion();
  }

  function nextQuestion() {
    quiz.locked = false;
    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";

    if (quiz.index >= TOTAL_QUIZ) {
      showResult();
      return;
    }

    quiz.index += 1;
    quizProgress.textContent = "Soal " + quiz.index + " dari " + TOTAL_QUIZ;

    var target = WORDS[Math.floor(Math.random() * WORDS.length)];
    var others = shuffle(WORDS.filter(function (w) { return w.word !== target.word; })).slice(0, 2);
    var options = shuffle([target].concat(others));
    quiz.target = target;

    quizQuestion.textContent = "Mana gambar " + target.word + "?";

    quizOptions.innerHTML = "";
    options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.setAttribute("aria-label", opt.word);
      btn.innerHTML =
        '<span class="opt-emoji" aria-hidden="true">' + opt.emoji + "</span>" +
        '<span class="opt-name">' + opt.word + "</span>";
      btn.addEventListener("click", function () {
        answer(btn, opt);
      });
      quizOptions.appendChild(btn);
    });

    setTimeout(function () {
      if (currentScreen === "quiz") speak("Mana gambar " + target.word + "?", 0.9);
    }, 350);
  }

  function answer(btn, opt) {
    if (quiz.locked) return;
    var target = quiz.target;

    if (opt.word === target.word) {
      quiz.locked = true;
      quiz.score += 1;
      btn.classList.add("correct", "show-name");
      playChime();
      renderStars();
      quizFeedback.textContent = "Hebat! Ini " + target.word + ".";
      quizFeedback.className = "quiz-feedback good";
      speak("Hebat! Ini " + target.word + ".", 0.95);
      quizOptions.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      setTimeout(function () {
        if (currentScreen === "quiz") nextQuestion();
      }, 1900);
    } else {
      btn.classList.add("wrong", "show-name");
      btn.disabled = true;
      playOops();
      quizFeedback.textContent = "Belum tepat. Coba lihat lagi ya.";
      quizFeedback.className = "quiz-feedback try";
      speak("Belum tepat. Coba lihat lagi ya.", 0.9);
      setTimeout(function () {
        if (currentScreen === "quiz" && !quiz.locked) {
          speak("Mana gambar " + target.word + "?", 0.9);
        }
      }, 1600);
    }
  }

  function showResult() {
    var board = document.querySelector("#screen-quiz .quiz-board");
    board.classList.add("hidden");
    quizResult.classList.remove("hidden");
    quizProgress.textContent = "Kuis selesai";

    var score = quiz.score;
    if (score >= 8) {
      resultTitle.textContent = "Kamu hebat sekali!";
    } else if (score >= 5) {
      resultTitle.textContent = "Bagus sekali!";
    } else {
      resultTitle.textContent = "Tetap semangat!";
    }
    resultText.textContent = "Kamu mendapat " + score + " bintang dari " + TOTAL_QUIZ + " soal.";
    playChime();
    setTimeout(function () { playChime(); }, 450);
    speak("Kuis selesai. Kamu mendapat " + score + " bintang. " + resultTitle.textContent, 0.95);
  }

  repeatBtn.addEventListener("click", function () {
    if (quiz.target) {
      speak("Mana gambar " + quiz.target.word + "?", 0.9);
    }
  });

  playAgainBtn.addEventListener("click", function () {
    playPop();
    startQuiz();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
