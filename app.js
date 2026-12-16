(function () {
  "use strict";

  // Google Sheet (Excel) Web App URL — connected to user's Google Sheet
  const GOOGLE_SHEET_WEBAPP_URL =
    "https://script.google.com/macros/s/AKfycbwQldxw4YxudIe6obTQGIEiLacRkpdyJi7QSkTcrfT9_jWVQRwNPGG4wK5qClEP98oI/exec";

  // Custom Wedding Song — place your MP3 file inside the "music" folder as "song.mp3"
  const CUSTOM_SONG_URL = "./music/song.mp3";

  // 1. Initialize 3D Wedding Card Scene (with automatic CDN + CSS 3D fallback)
  const webglHost = document.getElementById("webgl-container");
  const presetBtns = document.querySelectorAll("[data-camera-preset]");
  const btnOpenPrimary = document.getElementById("btnOpenCardPrimary");
  const btnAutoSpin = document.getElementById("btnAutoSpin");

  function syncPresetButtons(activeKey) {
    presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.cameraPreset === activeKey);
    });
  }

  function mountScene() {
    if (typeof window.initWedding3DScene !== "function") return null;
    return window.initWedding3DScene(webglHost, {
      lang: "en",
      onToggleOpen(isOpen) {
        syncPresetButtons(isOpen ? "inside" : "cover");
      },
    });
  }

  let scene3d = mountScene();

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  if (typeof window.THREE === "undefined") {
    loadExternalScript(
      "https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"
    )
      .then(() =>
        loadExternalScript(
          "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"
        ).catch(() => {})
      )
      .then(() => {
        if (typeof window.THREE !== "undefined") {
          const wasOpen = scene3d && scene3d.isOpen ? scene3d.isOpen() : false;
          if (scene3d && typeof scene3d.dispose === "function") {
            scene3d.dispose();
          }
          scene3d = mountScene();
          if (scene3d && wasOpen) {
            scene3d.setOpen(true);
          }
        }
      })
      .catch(() => {
        // Keep interactive CSS 3D fallback card active
      });
  }

  // 3D Card Toolbar Controls
  presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.cameraPreset;
      syncPresetButtons(preset);
      if (scene3d) {
        scene3d.setPreset(preset);
      }
    });
  });

  if (btnOpenPrimary) {
    btnOpenPrimary.addEventListener("click", () => {
      if (!scene3d) return;
      const openNow = scene3d.toggleOpen();
      syncPresetButtons(openNow ? "inside" : "cover");
    });
  }

  if (btnAutoSpin) {
    let spinning = false;
    btnAutoSpin.addEventListener("click", () => {
      spinning = !spinning;
      btnAutoSpin.classList.toggle("is-active", spinning);
      btnAutoSpin.setAttribute("aria-pressed", String(spinning));
      if (scene3d) {
        scene3d.setAutoSpin(spinning);
      }
    });
  }

  // 2. Page-by-Page 3D Turn Book Engine
  const pages = Array.from(document.querySelectorAll(".book-page"));
  const pageTabs = Array.from(document.querySelectorAll(".page-tab"));
  const dockDotsHost = document.getElementById("dockDots");
  const btnPrevPage = document.getElementById("btnPrevPage");
  const btnNextPage = document.getElementById("btnNextPage");
  const pageCounterLabel = document.getElementById("pageCounterLabel");
  const btnStartReading = document.getElementById("btnStartReading");
  const viewModeBtn = document.getElementById("viewModeBtn");
  const viewModeLabel = document.getElementById("viewModeLabel");
  const bookContainer = document.getElementById("bookContainer");

  let currentPage = 0;
  let isTurning = false;
  let isScrollMode = false;
  const TURN_MS = 720;

  // Build bottom indicator dots
  const dockDots = pages.map((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dock-dot" + (idx === 0 ? " is-active" : "");
    dot.setAttribute("aria-label", `Go to Page ${idx + 1}`);
    dot.addEventListener("click", () => goToPage(idx));
    if (dockDotsHost) dockDotsHost.appendChild(dot);
    return dot;
  });

  function updatePageIndicators(idx) {
    pageTabs.forEach((tab) => {
      const target = Number(tab.getAttribute("data-goto-page"));
      const active = target === idx;
      tab.classList.toggle("is-active", active);
      if (active && typeof tab.scrollIntoView === "function") {
        tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });
    dockDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === idx);
    });
    if (pageCounterLabel) {
      pageCounterLabel.textContent = `Page ${idx + 1} of ${pages.length}`;
    }
    if (btnPrevPage) btnPrevPage.disabled = idx === 0;
    if (btnNextPage) {
      btnNextPage.disabled = idx === pages.length - 1;
      btnNextPage.textContent =
        idx === pages.length - 1 ? "Final Page ✓" : "Next Page →";
    }
  }

  function clearPageClasses(el) {
    el.classList.remove(
      "is-animating",
      "is-leaving-next",
      "is-entering-next",
      "is-leaving-prev",
      "is-entering-prev"
    );
  }

  function goToPage(targetIndex) {
    if (targetIndex < 0 || targetIndex >= pages.length) return;

    if (isScrollMode) {
      currentPage = targetIndex;
      updatePageIndicators(currentPage);
      pages[targetIndex].scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (targetIndex === currentPage || isTurning) return;

    const outgoing = pages[currentPage];
    const incoming = pages[targetIndex];
    const forward = targetIndex > currentPage;

    isTurning = true;
    currentPage = targetIndex;
    updatePageIndicators(currentPage);

    clearPageClasses(outgoing);
    clearPageClasses(incoming);

    outgoing.classList.add("is-animating", forward ? "is-leaving-next" : "is-leaving-prev");
    incoming.classList.add(
      "is-current",
      "is-animating",
      forward ? "is-entering-next" : "is-entering-prev"
    );

    window.scrollTo({ top: 0, behavior: "smooth" });

    setTimeout(() => {
      outgoing.classList.remove("is-current");
      clearPageClasses(outgoing);
      clearPageClasses(incoming);
      isTurning = false;
    }, TURN_MS);
  }

  // Bind navigation triggers
  document.querySelectorAll("[data-goto-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-goto-page"));
      goToPage(idx);
    });
  });

  document.querySelectorAll("[data-next-page]").forEach((btn) => {
    btn.addEventListener("click", () => goToPage(currentPage + 1));
  });

  if (btnStartReading) {
    btnStartReading.addEventListener("click", () => goToPage(1));
  }
  if (btnPrevPage) {
    btnPrevPage.addEventListener("click", () => goToPage(currentPage - 1));
  }
  if (btnNextPage) {
    btnNextPage.addEventListener("click", () => goToPage(currentPage + 1));
  }

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (isScrollMode) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (e.key === "ArrowRight") goToPage(currentPage + 1);
    if (e.key === "ArrowLeft") goToPage(currentPage - 1);
  });

  // Mobile swipe left/right to turn page (ignores 3D card & map drags)
  if (bookContainer) {
    let swipeX = 0;
    let swipeY = 0;
    let ignoreSwipe = false;

    bookContainer.addEventListener(
      "touchstart",
      (e) => {
        if (isScrollMode || !e.touches.length) return;
        const t = e.touches[0];
        swipeX = t.clientX;
        swipeY = t.clientY;
        ignoreSwipe = Boolean(
          e.target.closest("#webgl-container, .map-embed-frame, input, textarea, select")
        );
      },
      { passive: true }
    );

    bookContainer.addEventListener(
      "touchend",
      (e) => {
        if (isScrollMode || ignoreSwipe || !e.changedTouches.length) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - swipeX;
        const dy = t.clientY - swipeY;
        if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) goToPage(currentPage + 1);
          else goToPage(currentPage - 1);
        }
      },
      { passive: true }
    );
  }

  // Toggle Book Mode vs Scroll All Mode
  if (viewModeBtn) {
    viewModeBtn.addEventListener("click", () => {
      isScrollMode = !isScrollMode;
      document.body.classList.toggle("scroll-mode", isScrollMode);
      document.body.classList.toggle("book-mode", !isScrollMode);
      if (viewModeLabel) {
        viewModeLabel.textContent = isScrollMode ? "Book Mode" : "Scroll All";
      }
      if (!isScrollMode) {
        pages.forEach((p, i) => {
          clearPageClasses(p);
          p.classList.toggle("is-current", i === currentPage);
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  updatePageIndicators(0);

  // 3. Countdown to Hast Melap (31 Jan 2027, 12:00 PM IST)
  const targetMs = new Date("2027-01-31T12:00:00+05:30").getTime();
  const elDays = document.getElementById("cdDays");
  const elHours = document.getElementById("cdHours");
  const elMins = document.getElementById("cdMins");
  const elSecs = document.getElementById("cdSecs");

  function updateCountdown() {
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = String(days).padStart(2, "0");
    if (elHours) elHours.textContent = String(hours).padStart(2, "0");
    if (elMins) elMins.textContent = String(mins).padStart(2, "0");
    if (elSecs) elSecs.textContent = String(secs).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 4. Save the Date (.ics Calendar Download)
  const btnCalendar = document.getElementById("btnAddCalendar");
  if (btnCalendar) {
    btnCalendar.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//NancyHetWedding//EN",
        "BEGIN:VEVENT",
        "UID:nancy-het-20270131@wedding",
        "DTSTAMP:20261216T120000Z",
        "DTSTART;VALUE=DATE:20270131",
        "DTEND;VALUE=DATE:20270201",
        "SUMMARY:Shubh Lagna - Chi. Nancy & Chi. Het",
        "LOCATION:Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar, Gujarat",
        "DESCRIPTION:Mangalik Prasango on 30-01-2027 & Hast Melap on 31-01-2027 at 12:00 PM.",
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Nancy-Het-Wedding-31Jan2027.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
  }

  // 5. Blessings & RSVP Wall (English + Google Sheet Sync)
  const STORAGE_KEY = "nancy_het_wedding_wishes_en_v1";
  const defaultWishes = [
    {
      name: "Patel Family (Dholi)",
      status: "attending",
      guests: "4",
      message:
        "Warmest congratulations and heartfelt blessings to Chi. Nancy and Chi. Het on their auspicious wedding!",
    },
    {
      name: "Dear Friends & Well-Wishers",
      status: "attending",
      guests: "2",
      message:
        "Wishing the lovely couple a lifetime of happiness, prosperity, and eternal togetherness.",
    },
  ];

  let wishesCache = null;

  function loadWishes() {
    if (Array.isArray(wishesCache)) return wishesCache;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        wishesCache = defaultWishes.slice();
        return wishesCache;
      }
      const parsed = JSON.parse(raw);
      wishesCache =
        Array.isArray(parsed) && parsed.length ? parsed : defaultWishes.slice();
      return wishesCache;
    } catch {
      wishesCache = defaultWishes.slice();
      return wishesCache;
    }
  }

  function saveWishEntry(entry) {
    const wishes = loadWishes();
    wishes.unshift(entry);
    wishesCache = wishes.slice(0, 30);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishesCache));
    } catch {
      // In-memory wishesCache remains active if storage is unavailable
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showRsvpFeedback(text, isError) {
    const box = document.getElementById("rsvpFeedback");
    if (!box) return;
    box.textContent = text;
    box.classList.toggle("is-error", Boolean(isError));
    box.hidden = false;
  }

  function renderWishes(highlightFirst) {
    const list = document.getElementById("wishesList");
    const statsEl = document.getElementById("wishesStats");
    if (!list) return;
    const wishes = loadWishes();

    if (statsEl) {
      const totalGuests = wishes.reduce((sum, w) => {
        if (w.status !== "attending") return sum;
        const n = parseInt(w.guests, 10);
        return sum + (Number.isFinite(n) ? n : 5);
      }, 0);
      statsEl.textContent = `${wishes.length} Wishes • ${totalGuests} Guests`;
    }

    list.innerHTML = wishes
      .map((w, idx) => {
        const badgeText =
          w.status === "attending"
            ? `Attending (${w.guests})`
            : "Blessings";
        const newClass = highlightFirst && idx === 0 ? " is-new" : "";
        return `
          <div class="wish-item${newClass}">
            <div class="wish-meta">
              <span class="wish-author">${escapeHtml(w.name)}</span>
              <span class="wish-badge">${escapeHtml(badgeText)}</span>
            </div>
            <p class="wish-body">${escapeHtml(w.message)}</p>
          </div>
        `;
      })
      .join("");
  }

  const wishesForm = document.getElementById("wishesForm");
  const btnSendWhatsApp = document.getElementById("btnSendWhatsApp");
  const submitBtn = wishesForm
    ? wishesForm.querySelector('button[type="submit"]')
    : null;

  function readRsvpInputs() {
    const nameEl = document.getElementById("guestName");
    const countEl = document.getElementById("guestCount");
    const statusEl = document.getElementById("attendanceStatus");
    const msgEl = document.getElementById("guestMessage");
    return {
      name: nameEl ? nameEl.value.trim() : "",
      guests: countEl ? countEl.value : "2",
      status: statusEl ? statusEl.value : "attending",
      message: msgEl ? msgEl.value.trim() : "",
    };
  }

  async function sendToGoogleSheet(entry) {
    const url = GOOGLE_SHEET_WEBAPP_URL.trim();
    if (!url) return { synced: false };

    const params = new URLSearchParams({
      name: entry.name,
      guests: entry.guests,
      status: entry.status,
      message: entry.message,
      lang: "en",
    });

    try {
      const res = await fetch(url, {
        method: "POST",
        body: params,
      });
      if (res.ok) return { synced: true };
    } catch {
      try {
        await fetch(url, {
          method: "POST",
          mode: "no-cors",
          body: params,
        });
        return { synced: true };
      } catch {
        return { synced: false };
      }
    }
    return { synced: false };
  }

  async function syncWishesFromGoogleSheet() {
    const url = GOOGLE_SHEET_WEBAPP_URL.trim();
    if (!url) return;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const payload = await res.json();
      if (payload && Array.isArray(payload.wishes) && payload.wishes.length) {
        wishesCache = payload.wishes;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(wishesCache));
        } catch {
          // Ignore storage quota errors
        }
        renderWishes(false);
      }
    } catch {
      // Keep local/default wishes if offline or endpoint unreachable
    }
  }

  if (wishesForm) {
    wishesForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = readRsvpInputs();
      if (!data.name || !data.message) {
        showRsvpFeedback("Please enter your name and blessing message.", true);
        return;
      }

      const entry = {
        name: data.name,
        guests: data.guests,
        status: data.status,
        message: data.message,
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Saving...";
      }

      saveWishEntry(entry);
      const sheetResult = await sendToGoogleSheet(entry);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Blessings";
      }

      wishesForm.reset();
      renderWishes(true);

      showRsvpFeedback(
        sheetResult.synced
          ? `Thank you, ${data.name}! Your blessing has been saved to Google Sheets & the Wishes Wall.`
          : `Thank you, ${data.name}! Your blessing has been added to the Wishes Wall.`,
        false
      );
    });
  }

  if (btnSendWhatsApp) {
    btnSendWhatsApp.addEventListener("click", () => {
      const data = readRsvpInputs();
      if (!data.name || !data.message) {
        showRsvpFeedback(
          "Please enter your name and message before sharing on WhatsApp.",
          true
        );
        return;
      }

      const entry = {
        name: data.name,
        guests: data.guests,
        status: data.status,
        message: data.message,
      };
      saveWishEntry(entry);
      renderWishes(true);
      sendToGoogleSheet(entry);

      const statusText =
        data.status === "attending"
          ? `Joining with Family (${data.guests})`
          : "Sending Heartfelt Blessings";

      const waText = `*Shubh Lagna - Chi. Nancy & Chi. Het (31-01-2027)*\nName: ${data.name}\nAttendance: ${statusText}\nBlessings: ${data.message}`;

      showRsvpFeedback("Saved! Opening WhatsApp...", false);
      window.open(
        `https://wa.me/?text=${encodeURIComponent(waText)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }

  renderWishes(false);
  syncWishesFromGoogleSheet();

  // 6. Auto-Start Wedding Song (./music/song.mp3) on Phone & Laptop + Turn Off Only
  const audioBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");
  const welcomeOverlay = document.getElementById("welcomeOverlay");
  let bgAudio = document.getElementById("bgMusic");
  let audioCtx = null;
  let chimeTimer = null;
  let isPlaying = false;
  let userMuted = false;

  if (bgAudio) {
    if (CUSTOM_SONG_URL.trim() && bgAudio.getAttribute("src") !== CUSTOM_SONG_URL.trim()) {
      bgAudio.src = CUSTOM_SONG_URL.trim();
    }
    bgAudio.loop = true;
    bgAudio.volume = 0.65;
  }

  function dismissWelcomeOverlay() {
    if (welcomeOverlay && !welcomeOverlay.classList.contains("is-dismissed")) {
      welcomeOverlay.classList.add("is-dismissed");
      setTimeout(() => {
        welcomeOverlay.hidden = true;
      }, 600);
    }
  }

  function syncAudioUI(playing) {
    isPlaying = playing;
    if (!audioBtn) return;
    audioBtn.classList.toggle("is-playing", playing);
    if (userMuted) {
      audioBtn.hidden = true;
    } else if (audioLabel) {
      audioLabel.textContent = "Turn Off Music";
    }
  }

  function playSoftBell(freq, duration) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  async function startChimes() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch {
        return false;
      }
    }
    if (audioCtx.state !== "running") return false;

    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let idx = 0;
    playSoftBell(notes[0], 2.2);
    chimeTimer = setInterval(() => {
      idx = (idx + 1 + Math.floor(Math.random() * 2)) % notes.length;
      playSoftBell(notes[idx], 2.4);
    }, 1450);
    return true;
  }

  function stopChimes() {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  function startMusicSync(isAutoAttempt) {
    if (userMuted || isPlaying) return Promise.resolve(false);
    const songUrl = CUSTOM_SONG_URL.trim();
    if (songUrl) {
      if (!bgAudio) {
        bgAudio = new Audio(songUrl);
        bgAudio.loop = true;
        bgAudio.volume = 0.65;
      }
      try {
        // Call .play() synchronously inside user tap so iOS Safari & Android Chrome allow it
        const p = bgAudio.play();
        if (p && typeof p.then === "function") {
          return p
            .then(() => {
              syncAudioUI(true);
              dismissWelcomeOverlay();
              removeGestureListeners();
              return true;
            })
            .catch((err) => {
              if (isAutoAttempt && err && err.name === "NotAllowedError") {
                return false;
              }
              if (!isAutoAttempt) {
                return startChimes().then((ok) => {
                  if (ok) {
                    syncAudioUI(true);
                    removeGestureListeners();
                  }
                  return ok;
                });
              }
              return false;
            });
        }
        syncAudioUI(true);
        dismissWelcomeOverlay();
        removeGestureListeners();
        return Promise.resolve(true);
      } catch {
        // Fall through to chimes on non-auto interaction
      }
    }
    if (!isAutoAttempt) {
      return startChimes().then((ok) => {
        if (ok) {
          syncAudioUI(true);
          removeGestureListeners();
        }
        return ok;
      });
    }
    return Promise.resolve(false);
  }

  function stopMusicPermanently() {
    userMuted = true;
    if (bgAudio && !bgAudio.paused) {
      bgAudio.pause();
      bgAudio.currentTime = 0;
    }
    stopChimes();
    removeGestureListeners();
    dismissWelcomeOverlay();
    syncAudioUI(false);
  }

  function onFirstInteraction(e) {
    if (userMuted || isPlaying) return;
    if (audioBtn && audioBtn.contains(e.target)) return;
    startMusicSync(false);
  }

  function removeGestureListeners() {
    window.removeEventListener("click", onFirstInteraction);
    window.removeEventListener("touchend", onFirstInteraction);
    window.removeEventListener("keydown", onFirstInteraction);
  }

  if (welcomeOverlay) {
    welcomeOverlay.addEventListener("click", () => {
      startMusicSync(false);
      dismissWelcomeOverlay();
    });
  }

  window.addEventListener("click", onFirstInteraction);
  window.addEventListener("touchend", onFirstInteraction);
  window.addEventListener("keydown", onFirstInteraction);

  // Attempt immediate autoplay as soon as website opens
  startMusicSync(true);

  if (audioBtn) {
    audioBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      stopMusicPermanently();
    });
  }
})();
