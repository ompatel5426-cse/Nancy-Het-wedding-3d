(function () {
  "use strict";

  // Google Sheet (Excel) Web App URL — connected to user's Google Sheet
  const GOOGLE_SHEET_WEBAPP_URL =
    "https://script.google.com/macros/s/AKfycbwQldxw4YxudIe6obTQGIEiLacRkpdyJi7QSkTcrfT9_jWVQRwNPGG4wK5qClEP98oI/exec";

  const I18N = {
    gu: {
      brandTitle: "શુભ લગ્ન",
      navCard: "3D કાર્ડ",
      navInvite: "આમંત્રણ",
      navEvents: "માંગલિક પ્રસંગો",
      navVenue: "શુભ સ્થળ",
      navRsvp: "આશીર્વાદ",
      audioOff: "સંગીત",
      audioOn: "સંગીત ચાલુ",
      heroKicker: "શ્રી અંબે માતાજીની અસીમ કૃપાથી શુભ લગ્નોત્સવ",
      brideDisplay: "ચિ. નેન્સી",
      groomDisplay: "ચિ. હેત",
      weddingDateHero: "રવિવાર, તા. ૩૧-૦૧-૨૦૨૭ • વિક્રમ સંવત ૨૦૮૩",
      heroHint: "નીચેના 3D કાર્ડને ફેરવો અથવા ખોલીને આમંત્રણ પત્ર વાંચો",
      btnOpenCard: "કાર્ડ ખોલો / બંધ કરો",
      btnSaveDate: "તારીખ સાચવો (.ics)",
      ctrlCover: "મુખપૃષ્ઠ",
      ctrlInside: "અંદર વાંચો",
      ctrlBack: "નિમંત્રક",
      ctrlSpin: "360° ફેરવો",
      dragTip: "માઉસ કે આંગળીથી 360° ફેરવો • કાર્ડ પર ક્લિક કરો",
      countdownTitle: "હસ્ત મેળાપ શુભ મુહૂર્ત સુધી બાકી સમય",
      cdDays: "દિવસ",
      cdHours: "કલાક",
      cdMins: "મિનિટ",
      cdSecs: "સેકન્ડ",
      inviteHeading: "સ્નેહભર્યું લગ્ન આમંત્રણ",
      letterSalutation: "સ્નેહીશ્રી,",
      letterIntro:
        "શુભ સ્થળ ધોળીથી લી. <strong>શ્રી વાડીલાલ સાંકળભાઈ પટેલ</strong> તથા <strong>અ.સૌ. રસીલાબેન વાડીલાલ પટેલ</strong>ના જય શ્રી અંબે વાંચશોજી. સહર્ષ જણાવવાનું કે શ્રી અંબે માતાજીની અસીમ કૃપાથી અમારા સુપુત્ર <strong>શ્રી જયેશભાઈ વાડીલાલ પટેલ</strong> તથા <strong>અ.સૌ. શિલ્પાબેન જયેશભાઈ પટેલ</strong>ની સુપુત્રી",
      brideTag: "સુપુત્રી (વધૂ)",
      brideFullName: "ચિ. નેન્સી",
      brideParents: "શ્રી જયેશભાઈ વાડીલાલ પટેલ<br/>અ.સૌ. શિલ્પાબેન જયેશભાઈ પટેલ",
      brideOrigin: "મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      groomTag: "સુપુત્ર (વર)",
      groomFullName: "ચિ. હેત",
      groomParents: "શ્રી અલ્પેશભાઈ જયંતિભાઈ પટેલ<br/>અ.સૌ. કલ્પનાબેન અલ્પેશભાઈ પટેલ",
      groomOrigin: "ગામ - મોતીઘોડા",
      letterClosing:
        "સાથે વિક્રમ સંવત ૨૦૮૩ પોષ વદ - દશમ ને <strong>રવિવાર, તા. ૩૧-૦૧-૨૦૨૭</strong>ના શુભદિને નિરધાર્યા છે. તો આ શુભ પ્રસંગે નવદંપતિને અંતરના આશીર્વાદ આપવા આપ સહકુટુંબ સહ પરિવાર સાથે પધારવા ભાવભીનું આમંત્રણ છે.",
      eventsEyebrow: "શુભ માંગલિક પ્રસંગોની રૂપરેખા",
      eventsHeading: "માંગલિક પ્રસંગો",
      tabAll: "બધા પ્રસંગો (૮)",
      tabDay1: "શનિવાર • ૩૦-૦૧-૨૦૨૭",
      tabDay2: "રવિવાર • ૩૧-૦૧-૨૦૨૭",
      ev1Day: "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર",
      ev1Title: "ગણેશ સ્થાપના",
      ev1Time: "સવારે ૮:૦૦ કલાકે",
      ev1Desc: "વિઘ્નહર્તા શ્રી ગણેશજીની પૂજા અને શુભ પ્રસંગોનો મંગલ આરંભ.",
      ev2Day: "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર",
      ev2Title: "મંડપ મુહૂર્ત",
      ev2Time: "સવારે ૯:૦૦ કલાકે",
      ev2Desc: "પવિત્ર વૈદિક મંત્રોચ્ચાર સાથે લગ્ન મંડપનું શુભ સ્થાપન.",
      ev3Day: "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર",
      ev3Title: "ગ્રહશાંતિ",
      ev3Time: "સવારે ૧૦:૦૦ કલાકે",
      ev3Desc: "સુખ, શાંતિ અને સમૃદ્ધિ માટે નવગ્રહ પૂજન તથા હવન.",
      ev4Day: "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર",
      ev4Title: "મામેરૂ",
      ev4Time: "બપોરે ૨:૦૦ કલાકે",
      ev4Desc: "મોસાળ પક્ષના સ્નેહ અને આશીર્વાદ સાથે પરંપરાગત મામેરૂ પ્રસંગ.",
      ev5Day: "તા. ૩૦-૦૧-૨૦૨૭, શનિવાર",
      ev5Title: "રાસ-ગરબા",
      ev5Time: "રાત્રીના ૯:૦૦ કલાકે",
      ev5Desc: "સંગીત, દાંડિયા અને પરિવારજનો સાથે ઉમંગભરી ગરબાની રમઝટ.",
      ev6Day: "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર",
      ev6Title: "જાન આગમન",
      ev6Time: "સવારે ૯:૩૦ કલાકે",
      ev6Desc: "વરરાજા અને જાનૈયાઓનું હર્ષોલ્લાસ અને વાજતે-ગાજતે ભવ્ય સ્વાગત.",
      ev7Day: "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર",
      ev7Title: "ભોજન સમારંભ",
      ev7Time: "સવારે ૧૧:૦૦ કલાકે",
      ev7Desc: "સર્વે સ્નેહીજનો અને મહેમાનો માટે પ્રેમભર્યું સ્વરુચિ ભોજન.",
      ev8Day: "તા. ૩૧-૦૧-૨૦૨૭, રવિવાર",
      ev8Title: "હસ્ત મેળાપ",
      ev8Time: "બપોરે ૧૨:૦૦ કલાકે",
      ev8Desc: "ચિ. નેન્સી અને ચિ. હેતનો પવિત્ર પાણિગ્રહણ તથા સપ્તપદી શુભ મુહૂર્ત.",
      venueTag: "શુભ લગ્ન સ્થળ",
      venuePlace: "મુ. ધોળી, તા.પો. લુણાવાડા",
      venueDist: "જિ. મહીસાગર, ગુજરાત",
      venueNote:
        "તમામ માંગલિક પ્રસંગો તથા શુભ લગ્ન સમારંભ મુકામ ધોળી ખાતે યોજાશે. આપ સૌની ઉપસ્થિતિ અમારા આનંદને બમણો કરશે.",
      btnMaps: "Google Maps માં જુઓ",
      btnDirections: "રસ્તો જુઓ (Directions)",
      hostsTag: "નિમંત્રક",
      hostsHeading: "દર્શનાભિલાષી તથા નિમંત્રક",
      host1: "શ્રી પટેલ જયેશભાઈ વાડીલાલ",
      host2: "અ.સૌ. પટેલ શિલ્પાબેન જયેશભાઈ",
      eldersLabel: "વડીલોના આશીર્વાદ",
      eldersNames: "શ્રી વાડીલાલ સાંકળભાઈ પટેલ • અ.સૌ. રસીલાબેન વાડીલાલ પટેલ",
      hostLocation: "શુભ સ્થળ : મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      rsvpEyebrow: "નવદંપતિ માટે શુભેચ્છાઓ",
      rsvpHeading: "આશીર્વાદ અને હાજરી નોંધ",
      lblName: "આપનું નામ",
      lblGuests: "પરિવારના સભ્યો",
      lblAttending: "ઉપસ્થિતિ",
      optYes: "સહ પરિવાર પધારીશું",
      optBless: "અંતરથી આશીર્વાદ",
      lblMessage: "શુભેચ્છા સંદેશ",
      btnSendWish: "આશીર્વાદ મોકલો",
      btnSendWhatsApp: "WhatsApp પર પણ મોકલો",
      wallTitle: "પ્રેમભર્યા આશીર્વાદ",
      footerDate: "૩૧ જાન્યુઆરી ૨૦૨૭ • મુ. ધોળી, તા.પો. લુણાવાડા, જિ. મહીસાગર",
      backToTop: "ફરીથી 3D કાર્ડ જુઓ ↑",
    },
    en: {
      brandTitle: "Shubh Lagna",
      navCard: "3D Card",
      navInvite: "Invitation",
      navEvents: "Ceremonies",
      navVenue: "Venue",
      navRsvp: "Blessings",
      audioOff: "Music",
      audioOn: "Music On",
      heroKicker: "With the boundless blessings of Maa Ambe",
      brideDisplay: "Chi. Nancy",
      groomDisplay: "Chi. Het",
      weddingDateHero: "Sunday, 31 January 2027 • Vikram Samvat 2083",
      heroHint: "Drag to rotate the 3D card in 360° or click to open & read inside",
      btnOpenCard: "Open / Close 3D Card",
      btnSaveDate: "Save the Date (.ics)",
      ctrlCover: "Front Cover",
      ctrlInside: "Read Inside",
      ctrlBack: "Hosts",
      ctrlSpin: "360° Spin",
      dragTip: "Drag to rotate 360° • Click card to open",
      countdownTitle: "Countdown to Hast Melap Shubh Muhurat",
      cdDays: "Days",
      cdHours: "Hours",
      cdMins: "Minutes",
      cdSecs: "Seconds",
      inviteHeading: "Warm Wedding Invitation",
      letterSalutation: "Dear Loved Ones,",
      letterIntro:
        "From auspicious village Dholi, <strong>Shri Vadilal Sankalbhai Patel</strong> &amp; <strong>A.Sau. Rasilaben Vadilal Patel</strong> convey Jay Shri Ambe. With the boundless grace of Maa Ambe, we joyfully invite you to the auspicious wedding of the beloved daughter of <strong>Shri Jayeshbhai Vadilal Patel</strong> &amp; <strong>A.Sau. Shilpaben Jayeshbhai Patel</strong>,",
      brideTag: "Daughter (Bride)",
      brideFullName: "Chi. Nancy",
      brideParents: "Shri Jayeshbhai Vadilal Patel<br/>A.Sau. Shilpaben Jayeshbhai Patel",
      brideOrigin: "Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar",
      groomTag: "Son (Groom)",
      groomFullName: "Chi. Het",
      groomParents: "Shri Alpeshbhai Jayantibhai Patel<br/>A.Sau. Kalpanaben Alpeshbhai Patel",
      groomOrigin: "Village - Motighoda",
      letterClosing:
        "On the auspicious occasion of Vikram Samvat 2083, Posh Vad - Dasham, <strong>Sunday, 31-01-2027</strong>. We cordially invite you and your entire family to grace the wedding and bless the newlyweds.",
      eventsEyebrow: "Schedule of Auspicious Ceremonies",
      eventsHeading: "Mangalik Prasango",
      tabAll: "All Ceremonies (8)",
      tabDay1: "Saturday • 30-01-2027",
      tabDay2: "Sunday • 31-01-2027",
      ev1Day: "30-01-2027, Saturday",
      ev1Title: "Ganesh Sthapana",
      ev1Time: "8:00 AM",
      ev1Desc: "Sacred invocation of Lord Ganesha to begin the wedding festivities.",
      ev2Day: "30-01-2027, Saturday",
      ev2Title: "Mandap Muhurat",
      ev2Time: "9:00 AM",
      ev2Desc: "Auspicious consecration of the wedding mandap with Vedic chants.",
      ev3Day: "30-01-2027, Saturday",
      ev3Title: "Grahshanti",
      ev3Time: "10:00 AM",
      ev3Desc: "Navagraha Puja and Havan for peace, harmony, and prosperity.",
      ev4Day: "30-01-2027, Saturday",
      ev4Title: "Mameru",
      ev4Time: "2:00 PM",
      ev4Desc: "Traditional maternal family blessing ceremony filled with joy.",
      ev5Day: "30-01-2027, Saturday",
      ev5Title: "Raas-Garba",
      ev5Time: "9:00 PM",
      ev5Desc: "An evening of traditional Gujarati folk dance, dandiya, and music.",
      ev6Day: "31-01-2027, Sunday",
      ev6Title: "Jan Aagman",
      ev6Time: "9:30 AM",
      ev6Desc: "Grand celebratory welcome of the Groom and wedding procession.",
      ev7Day: "31-01-2027, Sunday",
      ev7Title: "Bhojan Samarambh",
      ev7Time: "11:00 AM",
      ev7Desc: "Festive wedding feast served with warmth for all guests and family.",
      ev8Day: "31-01-2027, Sunday",
      ev8Title: "Hast Melap",
      ev8Time: "12:00 PM",
      ev8Desc: "The sacred union of Chi. Nancy and Chi. Het at the auspicious Muhurat.",
      venueTag: "Shubh Lagna Sthal",
      venuePlace: "Mu. Dholi, Ta.Po. Lunawada",
      venueDist: "Dist. Mahisagar, Gujarat",
      venueNote:
        "All wedding ceremonies and celebrations will take place at Dholi. Your gracious presence will make this occasion truly memorable.",
      btnMaps: "View on Google Maps",
      btnDirections: "Get Directions",
      hostsTag: "Invited By",
      hostsHeading: "Hosts & Nimantrak",
      host1: "Shri Patel Jayeshbhai Vadilal",
      host2: "A.Sau. Patel Shilpaben Jayeshbhai",
      eldersLabel: "With Blessings From Elders",
      eldersNames: "Shri Vadilal Sankalbhai Patel • A.Sau. Rasilaben Vadilal Patel",
      hostLocation: "Venue: Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar",
      rsvpEyebrow: "Send Wishes to the Couple",
      rsvpHeading: "Blessings & RSVP",
      lblName: "Your Name",
      lblGuests: "Family Members",
      lblAttending: "Attendance",
      optYes: "Joining with Family",
      optBless: "Sending Heartfelt Blessings",
      lblMessage: "Your Blessing Message",
      btnSendWish: "Send Blessings",
      btnSendWhatsApp: "Also Send via WhatsApp",
      wallTitle: "Heartfelt Wishes",
      footerDate: "31 January 2027 • Mu. Dholi, Ta.Po. Lunawada, Dist. Mahisagar",
      backToTop: "Back to 3D Card ↑",
    },
  };

  let currentLang = "gu";

  // 1. Initialize 3D Scene
  const webglHost = document.getElementById("webgl-container");
  const scene3d =
    typeof window.initWedding3DScene === "function"
      ? window.initWedding3DScene(webglHost, {
          lang: currentLang,
          onToggleOpen(isOpen) {
            syncPresetButtons(isOpen ? "inside" : "cover");
          },
        })
      : null;

  // 2. 3D Controls Wiring
  const presetBtns = document.querySelectorAll("[data-camera-preset]");
  const btnOpenPrimary = document.getElementById("btnOpenCardPrimary");
  const btnAutoSpin = document.getElementById("btnAutoSpin");

  function syncPresetButtons(activeKey) {
    presetBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.cameraPreset === activeKey);
    });
  }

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
      document
        .getElementById("hero-3d")
        .scrollIntoView({ behavior: "smooth", block: "nearest" });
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

  // 3. Language Switcher
  const langToggleBtn = document.getElementById("langToggleBtn");
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-badge]").forEach((badge) => {
      badge.classList.toggle(
        "lang-active",
        badge.getAttribute("data-lang-badge") === lang
      );
    });

    const nameInput = document.getElementById("guestName");
    const msgInput = document.getElementById("guestMessage");
    if (nameInput) {
      nameInput.placeholder =
        lang === "en" ? "e.g., Rajeshbhai Patel" : "દા.ત. રાજેશભાઈ પટેલ";
    }
    if (msgInput) {
      msgInput.placeholder =
        lang === "en"
          ? "Heartfelt wedding wishes for Chi. Nancy & Chi. Het..."
          : "ચિ. નેન્સી અને ચિ. હેતને શુભ લગ્નની હાર્દિક શુભેચ્છાઓ...";
    }

    if (scene3d) {
      scene3d.setLanguage(lang);
    }
    renderWishes();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "gu" ? "en" : "gu");
    });
  }

  // 4. Countdown to Hast Melap (31 Jan 2027, 12:00 PM IST)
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

  // 5. Event Day Filter Tabs
  const dayTabs = document.querySelectorAll(".day-tab");
  const eventCards = document.querySelectorAll(".event-card");

  dayTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selected = tab.dataset.day;
      dayTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      eventCards.forEach((card) => {
        const show =
          selected === "all" || card.getAttribute("data-day-group") === selected;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 6. Subtle 3D Mouse Tilt on Cards
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-ny * 4).toFixed(
        2
      )}deg) rotateY(${(nx * 5).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 7. Save the Date (.ics Download)
  const btnCalendar = document.getElementById("btnAddCalendar");
  if (btnCalendar) {
    btnCalendar.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//NancyHetWedding//EN",
        "BEGIN:VEVENT",
        "UID:nancy-het-20270131@wedding",
        "DTSTAMP:20261215T120000Z",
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

  // 8. Blessings & RSVP Wall
  const STORAGE_KEY = "nancy_het_wedding_wishes_v1";
  const defaultWishes = [
    {
      name: "પટેલ પરિવાર (ધોળી)",
      status: "attending",
      guests: "4",
      message:
        "ચિ. નેન્સી અને ચિ. હેતને શુભ લગ્નની ખૂબ ખૂબ શુભેચ્છાઓ અને અંતરના આશીર્વાદ!",
    },
    {
      name: "સ્નેહી મિત્રો",
      status: "attending",
      guests: "2",
      message:
        "નવદંપતિનું દાંપત્ય જીવન સુખ, સમૃદ્ધિ અને પ્રેમથી ભરપૂર રહે તેવી પ્રાર્થના.",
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
      statsEl.textContent =
        currentLang === "en"
          ? `${wishes.length} Wishes • ${totalGuests} Guests`
          : `${wishes.length} શુભેચ્છા • ${totalGuests} મહેમાન`;
    }

    list.innerHTML = wishes
      .map((w, idx) => {
        const badgeText =
          w.status === "attending"
            ? currentLang === "en"
              ? `Attending (${w.guests})`
              : `ઉપસ્થિત (${w.guests})`
            : currentLang === "en"
            ? "Blessings"
            : "આશીર્વાદ";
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
      nameEl,
      msgEl,
      name: nameEl ? nameEl.value.trim() : "",
      guests: countEl ? countEl.value : "2",
      status: statusEl ? statusEl.value : "attending",
      message: msgEl ? msgEl.value.trim() : "",
    };
  }

  async function sendToGoogleSheet(entry) {
    const url = GOOGLE_SHEET_WEBAPP_URL.trim();
    if (!url) return { synced: false, mode: "local" };

    const params = new URLSearchParams({
      name: entry.name,
      guests: entry.guests,
      status: entry.status,
      message: entry.message,
      lang: currentLang,
    });

    try {
      const res = await fetch(url, {
        method: "POST",
        body: params,
      });
      if (res.ok) {
        return { synced: true, mode: "sheet" };
      }
    } catch {
      // Fallback to no-cors simple POST in case strict browser blocks redirect response read
      try {
        await fetch(url, {
          method: "POST",
          mode: "no-cors",
          body: params,
        });
        return { synced: true, mode: "sheet-nocors" };
      } catch {
        return { synced: false, mode: "local-fallback" };
      }
    }
    return { synced: false, mode: "local-fallback" };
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
        showRsvpFeedback(
          currentLang === "en"
            ? "Please enter your name and blessing message."
            : "કૃપા કરીને આપનું નામ અને શુભેચ્છા સંદેશ લખો.",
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

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent =
          currentLang === "en" ? "Saving..." : "નોંધાઈ રહ્યું છે...";
      }

      saveWishEntry(entry);
      const sheetResult = await sendToGoogleSheet(entry);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = I18N[currentLang].btnSendWish;
      }

      wishesForm.reset();
      renderWishes(true);

      if (sheetResult.synced) {
        showRsvpFeedback(
          currentLang === "en"
            ? `Thank you, ${data.name}! Saved to the wedding sheet & blessings wall.`
            : `આભાર ${data.name}! તમારો સંદેશ Google Sheet અને આશીર્વાદ વોલ પર સેવ થઈ ગયો છે.`,
          false
        );
      } else {
        showRsvpFeedback(
          currentLang === "en"
            ? `Thank you, ${data.name}! Your blessing has been added to the wall.`
            : `આભાર ${data.name}! તમારા આશીર્વાદ અને હાજરી નોંધાઈ ગઈ છે.`,
          false
        );
      }
    });
  }

  if (btnSendWhatsApp) {
    btnSendWhatsApp.addEventListener("click", async () => {
      const data = readRsvpInputs();
      if (!data.name || !data.message) {
        showRsvpFeedback(
          currentLang === "en"
            ? "Please enter your name and message before sharing on WhatsApp."
            : "WhatsApp પર મોકલવા માટે પહેલા નામ અને શુભેચ્છા સંદેશ લખો.",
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
          ? currentLang === "en"
            ? `Joining with Family (${data.guests})`
            : `સહ પરિવાર પધારીશું (${data.guests} સભ્યો)`
          : currentLang === "en"
          ? "Sending Heartfelt Blessings"
          : "અંતરથી આશીર્વાદ";

      const waText =
        currentLang === "en"
          ? `*Shubh Lagna - Chi. Nancy & Chi. Het (31-01-2027)*\nName: ${data.name}\nAttendance: ${statusText}\nBlessings: ${data.message}`
          : `*શુભ લગ્ન - ચિ. નેન્સી ♥ ચિ. હેત (૩૧-૦૧-૨૦૨૭)*\nનામ: ${data.name}\nઉપસ્થિતિ: ${statusText}\nશુભેચ્છા: ${data.message}`;

      showRsvpFeedback(
        currentLang === "en"
          ? "Saved! Opening WhatsApp..."
          : "સંદેશ નોંધાયો! WhatsApp ખુલી રહ્યું છે...",
        false
      );
      window.open(
        `https://wa.me/?text=${encodeURIComponent(waText)}`,
        "_blank",
        "noopener,noreferrer"
      );
    });
  }
  renderWishes(false);
  syncWishesFromGoogleSheet();

  // 9. Optional Gentle Ambient Chimes (Web Audio API)
  const audioBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");
  let audioCtx = null;
  let chimeTimer = null;
  let isPlaying = false;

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

  function startChimes() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    if (!audioCtx) audioCtx = new AudioContext();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Gentle Bhupali/Yaman pentatonic notes (Sa Re Ga Pa Dha)
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let idx = 0;
    playSoftBell(notes[0], 2.2);
    chimeTimer = setInterval(() => {
      idx = (idx + 1 + Math.floor(Math.random() * 2)) % notes.length;
      playSoftBell(notes[idx], 2.4);
    }, 1450);
  }

  function stopChimes() {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  if (audioBtn) {
    audioBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      audioBtn.classList.toggle("is-playing", isPlaying);
      if (isPlaying) {
        startChimes();
        if (audioLabel) audioLabel.textContent = I18N[currentLang].audioOn;
      } else {
        stopChimes();
        if (audioLabel) audioLabel.textContent = I18N[currentLang].audioOff;
      }
    });
  }
})();
