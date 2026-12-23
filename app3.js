"use strict";

  /* ===== TULIS & BACA ===== */
  var traceCtx = null;

  function traceFont(size) {
    return '700 ' + size + 'px "Comic Sans MS", "Segoe UI", system-ui, sans-serif';
  }

  function fitGuide() {
    var rect = traceBox.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var text = traceGuide.textContent || "";
    var size;
    if (traceGuide.classList.contains("word")) {
      var measure = document.createElement("canvas").getContext("2d");
      size = Math.floor(rect.height * 0.5);
      measure.font = traceFont(size);
      while (size > 20 && measure.measureText(text).width > rect.width * 0.86) {
        size -= 2;
        measure.font = traceFont(size);
      }
    } else {
      size = Math.floor(rect.height * 0.68);
    }
    traceGuide.style.fontSize = size + "px";
  }

  function resizeTrace() {
    var rect = traceBox.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var dpr = window.devicePixelRatio || 1;
    traceCanvas.width = Math.round(rect.width * dpr);
    traceCanvas.height = Math.round(rect.height * dpr);
    traceCtx = traceCanvas.getContext("2d");
    if (traceCtx) {
      traceCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      traceCtx.lineCap = "round";
      traceCtx.lineJoin = "round";
      traceCtx.strokeStyle = "#5c8532";
      traceCtx.fillStyle = "#5c8532";
      traceCtx.lineWidth = Math.max(10, Math.min(18, rect.height * 0.07));
    }
    fitGuide();
  }

  function clearTrace() {
    if (!traceCtx) return;
    traceCtx.save();
    traceCtx.setTransform(1, 0, 0, 1, 0, 0);
    traceCtx.clearRect(0, 0, traceCanvas.width, traceCanvas.height);
    traceCtx.restore();
  }

  function tracePoint(e) {
    var r = traceCanvas.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function markTulisChip(item) {
    tulisChips.querySelectorAll(".tulis-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-item") === item);
    });
  }

  function selectTulisItem(item) {
    tulis.item = item;
    traceGuide.textContent = item;
    traceGuide.classList.toggle("word", tulis.mode === "kata");
    markTulisChip(item);
    fitGuide();
    clearTrace();
  }

  function buildTulisChips() {
    tulisChips.innerHTML = "";
    var items = tulis.mode === "kata" ? TULIS_WORDS : TULIS_LETTERS;
    items.forEach(function (item) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "song-chip tulis-chip";
      chip.setAttribute("data-item", item);
      chip.textContent = item;
      chip.addEventListener("click", function () {
        playPop();
        selectTulisItem(item);
        speak(tulis.mode === "kata" ? "Tulis kata " + item.toLowerCase() + "." : "Tulis huruf " + item + ".", 0.9);
      });
      tulisChips.appendChild(chip);
    });
  }

  function setTulisMode(mode, announce) {
    tulis.mode = mode;
    tulisModeChips.querySelectorAll(".song-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-mode") === mode);
    });

    if (mode === "baca") {
      tulisBoard.classList.add("hidden");
      bacaBoard.classList.remove("hidden");
      if (announce) speak("Ayo membaca. Sentuh kata, lalu dengarkan. Lalu sentuh baca kalimat.", 0.95);
      return;
    }

    bacaBoard.classList.add("hidden");
    tulisBoard.classList.remove("hidden");
    buildTulisChips();
    resizeTrace();
    selectTulisItem(mode === "kata" ? TULIS_WORDS[0] : TULIS_LETTERS[0]);
    if (announce) {
      speak(mode === "kata" ? "Menulis kata. Pilih kata yang mau ditulis." : "Menulis huruf. Pilih huruf yang mau ditulis.", 0.95);
    }
  }

  function buildBaca() {
    BACA_SENTENCES.forEach(function (s) {
      var card = document.createElement("div");
      card.className = "baca-card";

      var emoji = document.createElement("span");
      emoji.className = "baca-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = s.emoji;
      card.appendChild(emoji);

      var wordsWrap = document.createElement("div");
      wordsWrap.className = "baca-words";
      s.words.forEach(function (w) {
        var wb = document.createElement("button");
        wb.type = "button";
        wb.className = "baca-word";
        wb.textContent = w;
        wb.addEventListener("click", function () {
          playPop();
          bacaList.querySelectorAll(".baca-word.speaking").forEach(function (b) {
            b.classList.remove("speaking");
          });
          wb.classList.add("speaking");
          speak(w, 0.8);
          setTimeout(function () { wb.classList.remove("speaking"); }, 1100);
        });
        wordsWrap.appendChild(wb);
      });
      card.appendChild(wordsWrap);

      var allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "listen-btn baca-all";
      allBtn.textContent = "🔊 Baca kalimat";
      allBtn.addEventListener("click", function () {
        playPop();
        speak(s.words.join(" ") + ".", 0.8);
      });
      card.appendChild(allBtn);

      bacaList.appendChild(card);
    });
  }

  function initTulisBaca() {
    tulisModeChips.querySelectorAll(".song-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        getAudio();
        playPop();
        setTulisMode(chip.getAttribute("data-mode"), true);
      });
    });

    traceClearBtn.addEventListener("click", function () {
      playPop();
      clearTrace();
    });

    traceSpeakBtn.addEventListener("click", function () {
      playPop();
      if (tulis.item) {
        speak(tulis.mode === "kata" ? tulis.item.toLowerCase() : tulis.item, 0.8);
      }
    });

    traceCanvas.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      if (!traceCtx) return;
      tulis.drawing = true;
      try { traceCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      var p = tracePoint(e);
      tulis.last = { x: p.x + 0.01, y: p.y + 0.01 };
      traceCtx.beginPath();
      traceCtx.arc(p.x, p.y, traceCtx.lineWidth / 2, 0, Math.PI * 2);
      traceCtx.fill();
    });

    traceCanvas.addEventListener("pointermove", function (e) {
      if (!tulis.drawing || !traceCtx) return;
      e.preventDefault();
      var p = tracePoint(e);
      traceCtx.beginPath();
      traceCtx.moveTo(tulis.last.x, tulis.last.y);
      traceCtx.lineTo(p.x, p.y);
      traceCtx.stroke();
      tulis.last = p;
    });

    function stopDrawing() {
      tulis.drawing = false;
      tulis.last = null;
    }
    traceCanvas.addEventListener("pointerup", stopDrawing);
    traceCanvas.addEventListener("pointercancel", stopDrawing);

    window.addEventListener("resize", function () {
      if (currentScreen === "tulisbaca" && tulis.mode !== "baca") resizeTrace();
    });

    buildBaca();
    buildTulisChips();
    selectTulisItem("A");
  }

  /* ===== MARI KENALI HARAKAT ===== */
  function harakatSound(letter, h) {
    return (letter.lat + h.vowel + (h.tanwin ? "n" : "")).toLowerCase();
  }

  function harakatText(letter, h) {
    return harakatSound(letter, h).replace("'", "’");
  }

  function markHarakatChip(h) {
    harakatChips.querySelectorAll(".song-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-h") === h.id);
    });
  }

  function showHarakatLetter(letter, announce) {
    harakat.letter = letter;
    var h = harakat.h;
    var sound = harakatSound(letter, h);
    harakatBig.textContent = letter.ar + h.mark;
    harakatLatin.textContent = harakatText(letter, h);
    harakatCaption.textContent = letter.name + " dengan " + h.name.toLowerCase();
    harakatGrid.querySelectorAll(".harakat-btn").forEach(function (btn) {
      btn.classList.toggle("selected", btn.getAttribute("data-ar") === letter.ar);
    });
    if (announce) speak(sound, 0.85);
  }

  function buildHarakatGrid() {
    var h = harakat.h;
    harakatGrid.innerHTML = "";
    HIJAIYAH.forEach(function (letter) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "harakat-btn";
      btn.setAttribute("data-ar", letter.ar);
      btn.setAttribute("aria-label", letter.name + " " + harakatText(letter, h));
      btn.innerHTML =
        '<span class="ar" lang="ar" dir="rtl">' + letter.ar + h.mark + "</span>" +
        '<span class="lat">' + harakatText(letter, h) + "</span>";
      btn.addEventListener("click", function () {
        playPop();
        showHarakatLetter(letter, true);
      });
      harakatGrid.appendChild(btn);
    });
  }

  function selectHarakat(h, announce) {
    harakat.h = h;
    markHarakatChip(h);
    var letter = harakat.letter || HIJAIYAH[0];
    buildHarakatGrid();
    showHarakatLetter(letter, false);
    if (announce) speak(h.name + ". Bunyi " + h.label + ".", 0.9);
  }

  function initHarakat() {
    HARAKATS.forEach(function (h) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "song-chip";
      chip.setAttribute("data-h", h.id);
      chip.textContent = h.name + " (" + h.label + ")";
      chip.addEventListener("click", function () {
        getAudio();
        playPop();
        selectHarakat(h, true);
      });
      harakatChips.appendChild(chip);
    });

    harakatSpeakBtn.addEventListener("click", function () {
      if (harakat.letter && harakat.h) {
        speak(harakatSound(harakat.letter, harakat.h), 0.85);
      }
    });

    harakat.letter = HIJAIYAH[0];
    selectHarakat(HARAKATS[0], false);
  }
