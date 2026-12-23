"use strict";

  /* ===== TEBAK-TEBAKAN ===== */
  function renderRiddleStars() {
    var html = "";
    for (var i = 0; i < TOTAL_RIDDLES; i++) {
      html += i < riddle.score ? '<span class="star-on">⭐</span>' : "<span>☆</span>";
    }
    riddleStars.innerHTML = html;
  }

  function startRiddles() {
    riddle = { index: 0, score: 0, current: null, locked: false };
    riddleResult.classList.add("hidden");
    riddleBoard.classList.remove("hidden");
    renderRiddleStars();
    nextRiddle();
    setTimeout(function () {
      if (currentScreen === "riddles") speak("Tebak-tebakan. Dengarkan soalnya, lalu pilih jawaban yang benar.");
    }, 250);
  }

  function nextRiddle() {
    riddle.locked = false;
    riddleFeedback.textContent = "";
    riddleFeedback.className = "quiz-feedback";

    if (riddle.index >= TOTAL_RIDDLES) {
      showRiddleResult();
      return;
    }

    riddle.index += 1;
    riddleProgress.textContent = "Soal " + riddle.index + " dari " + TOTAL_RIDDLES;

    var current = RIDDLES[riddle.index - 1];
    riddle.current = current;

    riddleQuestion.textContent = current.question;

    if (current.pics && current.pics.length) {
      riddleClue.innerHTML =
        '<span class="clue-emoji">' + current.pics[0] + "</span>" +
        '<span class="clue-word">sama</span>' +
        '<span class="clue-emoji">' + current.pics[1] + "</span>";
    } else {
      riddleClue.innerHTML = '<span class="clue-emoji">❓</span>';
    }

    riddleOptions.innerHTML = "";
    shuffle(current.options).forEach(function (opt) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.setAttribute("aria-label", opt.name);
      btn.innerHTML =
        '<span class="opt-emoji" aria-hidden="true">' + opt.emoji + "</span>" +
        '<span class="opt-name">' + opt.name + "</span>";
      btn.addEventListener("click", function () {
        answerRiddle(btn, opt);
      });
      riddleOptions.appendChild(btn);
    });

    setTimeout(function () {
      if (currentScreen === "riddles" && !riddle.locked && riddle.current === current) {
        speak(current.question, 0.9);
      }
    }, 350);
  }

  function answerRiddle(btn, opt) {
    if (riddle.locked) return;
    var current = riddle.current;

    if (opt.name === current.correct) {
      riddle.locked = true;
      riddle.score += 1;
      btn.classList.add("correct", "show-name");
      playChime();
      renderRiddleStars();
      riddleFeedback.textContent = "Hebat! Jawabannya " + current.correct + ".";
      riddleFeedback.className = "quiz-feedback good";
      speak("Hebat! Jawabannya " + current.correct + ".", 0.95);
      riddleOptions.querySelectorAll("button").forEach(function (b) { b.disabled = true; });
      setTimeout(function () {
        if (currentScreen === "riddles") nextRiddle();
      }, 2100);
    } else {
      btn.classList.add("wrong", "show-name");
      btn.disabled = true;
      playOops();
      riddleFeedback.textContent = "Belum tepat. Coba pilih lagi ya.";
      riddleFeedback.className = "quiz-feedback try";
      speak("Belum tepat. Coba pilih lagi ya.", 0.9);
      setTimeout(function () {
        if (currentScreen === "riddles" && !riddle.locked && riddle.current === current) {
          speak(current.question, 0.9);
        }
      }, 1700);
    }
  }

  function showRiddleResult() {
    riddleBoard.classList.add("hidden");
    riddleResult.classList.remove("hidden");
    riddleProgress.textContent = "Tebak-tebakan selesai";

    var score = riddle.score;
    if (score >= 7) {
      riddleResultTitle.textContent = "Kamu hebat sekali!";
    } else if (score >= 4) {
      riddleResultTitle.textContent = "Bagus sekali!";
    } else {
      riddleResultTitle.textContent = "Tetap semangat!";
    }
    riddleResultText.textContent = "Kamu mendapat " + score + " bintang dari " + TOTAL_RIDDLES + " soal.";
    playChime();
    setTimeout(function () { playChime(); }, 450);
    speak("Tebak-tebakan selesai. Kamu mendapat " + score + " bintang. " + riddleResultTitle.textContent, 0.95);
  }

  riddleRepeatBtn.addEventListener("click", function () {
    if (riddle.current) {
      speak(riddle.current.question, 0.9);
    }
  });

  riddleAgainBtn.addEventListener("click", function () {
    playPop();
    startRiddles();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ===== PUZZLE ===== */
  function puzzlePieceSize() {
    return window.innerWidth <= 640 ? 96 : 132;
  }

  function drawPuzzlePiece(canvas, tileId) {
    if (!canvas || !puzzle.current) return;
    var size = puzzlePieceSize();
    var dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#f6f9ee";
    ctx.fillRect(0, 0, size, size);

    var col = tileId % 2;
    var row = Math.floor(tileId / 2);
    ctx.font = Math.round(size * 1.75) + "px 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(puzzle.current.emoji, size / 2 - col * size, size / 2 + size * 0.04 - row * size);
  }

  function redrawPuzzle() {
    puzzle.pieces.forEach(function (btn, slot) {
      drawPuzzlePiece(btn.querySelector("canvas"), puzzle.slots[slot]);
    });
  }

  function shuffleFour() {
    var order;
    do {
      order = shuffle([0, 1, 2, 3]);
    } while (order[0] === 0 && order[1] === 1 && order[2] === 2 && order[3] === 3);
    return order;
  }

  function markPuzzleChip(item) {
    puzzleChips.querySelectorAll(".song-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-word") === item.word);
    });
  }

  function selectPuzzle(item, announce) {
    puzzle.current = item;
    markPuzzleChip(item);
    puzzleTarget.textContent = item.emoji + " " + item.word;
    startPuzzle();
    if (announce) speak("Susun gambar " + item.word + ".", 0.9);
  }

  function startPuzzle() {
    puzzle.slots = shuffleFour();
    puzzle.selected = null;
    puzzle.done = false;
    puzzleGrid.classList.remove("done");
    puzzleMessage.textContent = "";
    puzzleMessage.className = "quiz-feedback";
    puzzleAgainBtn.classList.add("hidden");
    puzzle.pieces.forEach(function (btn, slot) {
      btn.classList.remove("selected");
      btn.disabled = false;
      btn.setAttribute("aria-label", "Keping puzzle " + (slot + 1));
    });
    redrawPuzzle();
  }

  function tapPuzzlePiece(slot) {
    if (puzzle.done) return;
    playPop();

    if (puzzle.selected === null) {
      puzzle.selected = slot;
      puzzle.pieces[slot].classList.add("selected");
      speak("Keping dipilih. Pilih keping lain untuk menukar.");
      return;
    }

    if (puzzle.selected === slot) {
      puzzle.selected = null;
      puzzle.pieces[slot].classList.remove("selected");
      return;
    }

    var other = puzzle.selected;
    puzzle.pieces[other].classList.remove("selected");
    var tmp = puzzle.slots[other];
    puzzle.slots[other] = puzzle.slots[slot];
    puzzle.slots[slot] = tmp;
    puzzle.selected = null;
    redrawPuzzle();

    var solved = true;
    for (var i = 0; i < 4; i++) {
      if (puzzle.slots[i] !== i) solved = false;
    }
    if (solved) finishPuzzle();
  }

  function finishPuzzle() {
    puzzle.done = true;
    puzzleGrid.classList.add("done");
    puzzleMessage.textContent = "🎉 Hebat! Kamu berhasil menyusun " + puzzle.current.word + ".";
    puzzleMessage.className = "quiz-feedback good";
    puzzleAgainBtn.classList.remove("hidden");
    playChime();
    setTimeout(function () {
      if (currentScreen === "puzzle") speak("Hebat! Kamu berhasil menyusun " + puzzle.current.word + ".", 0.95);
    }, 500);
  }

  function initPuzzle() {
    for (var i = 0; i < 4; i++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "puzzle-piece";
      btn.setAttribute("aria-label", "Keping puzzle " + (i + 1));
      var canvas = document.createElement("canvas");
      btn.appendChild(canvas);
      (function (slot) {
        btn.addEventListener("click", function () {
          tapPuzzlePiece(slot);
        });
      })(i);
      puzzleGrid.appendChild(btn);
      puzzle.pieces.push(btn);
    }

    PUZZLES.forEach(function (item) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "song-chip";
      chip.setAttribute("data-word", item.word);
      chip.textContent = item.emoji + " " + item.word;
      chip.addEventListener("click", function () {
        getAudio();
        playPop();
        selectPuzzle(item, true);
      });
      puzzleChips.appendChild(chip);
    });

    puzzleAgainBtn.addEventListener("click", function () {
      playPop();
      startPuzzle();
    });

    window.addEventListener("resize", function () {
      if (puzzle.current) redrawPuzzle();
    });

    selectPuzzle(PUZZLES[0], false);
  }
