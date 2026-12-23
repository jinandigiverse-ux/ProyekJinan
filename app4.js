"use strict";

  /* ===== NYANYI YUK ===== */
  var songState = { current: null, playing: false, timeouts: [], oscillators: [] };

  function parseNotes(str) {
    return str.split(" ").map(function (token) {
      var parts = token.split(":");
      var m = parts[0].match(/^(\d)([+-]?)$/);
      var shift = m[2] === "+" ? 1 : m[2] === "-" ? -1 : 0;
      return {
        freq: NOTE_FREQ[Number(m[1])] * Math.pow(2, shift),
        beats: Number(parts[1])
      };
    });
  }

  function playMelodyNote(freq, when, dur) {
    if (!soundOn) return;
    var ctx = getAudio();
    if (!ctx) return;
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.exponentialRampToValueAtTime(0.16, when + 0.03);
    gain.gain.setValueAtTime(0.16, when + dur * 0.75);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(when);
    osc.stop(when + dur + 0.05);
    songState.oscillators.push(osc);
  }

  function renderLyrics(song) {
    songLyrics.innerHTML = "";
    song.lines.forEach(function (line) {
      var el = document.createElement("div");
      el.className = "song-line";
      el.textContent = line.text;
      songLyrics.appendChild(el);
    });
  }

  function markActiveChip(song) {
    songChips.querySelectorAll(".song-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-title") === song.title);
    });
  }

  function stopSong() {
    songState.timeouts.forEach(function (id) { clearTimeout(id); });
    songState.timeouts = [];
    songState.oscillators.forEach(function (osc) {
      try { osc.stop(); } catch (e) {}
    });
    songState.oscillators = [];
    songState.playing = false;
    if (songLyrics) {
      songLyrics.querySelectorAll(".song-line.active").forEach(function (el) {
        el.classList.remove("active");
      });
    }
    if (songPlayBtn) {
      songPlayBtn.textContent = "▶ Putar lagu";
    }
  }

  function playSong(song) {
    stopSong();
    songState.current = song;
    markActiveChip(song);
    songEmoji.textContent = song.emoji;
    songTitle.textContent = song.title;
    renderLyrics(song);
    songState.playing = true;
    songPlayBtn.textContent = "🔁 Putar ulang";

    var ctx = getAudio();
    var beatSec = song.beat || 0.5;
    var leadIn = 0.25;
    var startTime = ctx ? ctx.currentTime + leadIn : 0;
    var lineEls = songLyrics.querySelectorAll(".song-line");
    var cursor = 0;

    song.lines.forEach(function (line, i) {
      var notes = parseNotes(line.notes);
      var lineBeats = 0;
      notes.forEach(function (note) {
        if (ctx) {
          playMelodyNote(note.freq, startTime + (cursor + lineBeats) * beatSec, note.beats * beatSec * 0.95);
        }
        lineBeats += note.beats;
      });

      var onId = setTimeout(function () {
        if (lineEls[i]) lineEls[i].classList.add("active");
      }, (leadIn + cursor * beatSec) * 1000);
      var offId = setTimeout(function () {
        if (lineEls[i]) lineEls[i].classList.remove("active");
      }, (leadIn + (cursor + lineBeats) * beatSec) * 1000);
      songState.timeouts.push(onId, offId);
      cursor += lineBeats;
    });

    var endId = setTimeout(function () {
      stopSong();
    }, (leadIn + cursor * beatSec + 0.4) * 1000);
    songState.timeouts.push(endId);
  }

  function selectSong(song, autoplay) {
    stopSong();
    songState.current = song;
    markActiveChip(song);
    songEmoji.textContent = song.emoji;
    songTitle.textContent = song.title;
    renderLyrics(song);
    if (autoplay) {
      playSong(song);
    }
  }

  function initSongs() {
    SONGS.forEach(function (song) {
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "song-chip";
      chip.setAttribute("data-title", song.title);
      chip.textContent = song.emoji + " " + song.title;
      chip.addEventListener("click", function () {
        getAudio();
        playPop();
        selectSong(song, true);
      });
      songChips.appendChild(chip);
    });

    songPlayBtn.addEventListener("click", function () {
      getAudio();
      if (songState.current) {
        playSong(songState.current);
      }
    });

    songStopBtn.addEventListener("click", function () {
      stopSong();
      if (songState.current) {
        songEmoji.textContent = songState.current.emoji;
      }
    });

    selectSong(SONGS[0], false);
  }

  /* ===== INISIALISASI ===== */
  buildLetters();
  buildSyllables();
  buildWords();
  initSongs();
  initPuzzle();
  initHarakat();
  initTulisBaca();
  homeBtn.style.visibility = "hidden";
