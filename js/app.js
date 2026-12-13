(function () {
  "use strict";

  const books = Array.isArray(window.STORY_BOOKS) ? window.STORY_BOOKS : [];
  const FOUND_KEY = "story-rocket-found-v1";
  const PROJECT_KEY = "story-rocket-workshops-v2";
  const SOUND_KEY = "story-rocket-sound-v1";
  const LANG_KEY = "story-rocket-lang-v1";
  const PAGE_WORKSHOPS = {
    johnny: [
      { type: "constellation", color: "#FFC83D" },
      { type: "paint", shape: "rocket" },
      { type: "sequence", order: [0, 1, 2], color: "#FF8A3D" },
      { type: "paint", shape: "sock" },
      { type: "pack" },
      { type: "patch" },
      { type: "grow" },
      { type: "patch" }
    ],
    luna: [
      { type: "constellation", color: "#FFE170" },
      { type: "sequence", order: [0, 2, 1], color: "#FF8FB1" },
      { type: "paint", shape: "kite" },
      { type: "sequence", order: [1, 0, 2], color: "#4B7BFF" },
      { type: "patch" }
    ],
    dragon: [
      { type: "pack" },
      { type: "patch" },
      { type: "paint", shape: "sock" },
      { type: "sequence", order: [0, 2, 1], color: "#FFC83D" },
      { type: "patch" }
    ]
  };
  // Where each saved creation reappears later in its book, keyed by source page.
  // Constellation spots use x/y/w/h inside the 900x700 scene; other kinds use x/y/size.
  const KEEPSAKE_LAYOUTS = {
    johnny: {
      0: {
        2: { x: 108, y: 142, w: 172, h: 112 },
        3: { x: 82, y: 86, w: 178, h: 114 },
        4: { x: 218, y: 146, w: 120, h: 84 },
        7: { x: 70, y: 100, w: 188, h: 120 }
      },
      1: {
        5: { x: 752, y: 138, size: 56, rot: -8 }
      },
      2: {
        4: { x: 786, y: 92, w: 94, h: 62, rot: 3 }
      },
      3: {
        7: { x: 620, y: 470, size: 58, rot: -10 }
      },
      4: {
        5: { x: 165, y: 610, size: 30, rot: -6 }
      },
      5: {
        6: { x: 470, y: 318, size: 42, rot: -8 }
      },
      6: {
        7: { x: 272, y: 692, size: 52 }
      }
    },
    luna: {
      0: {
        1: { x: 90, y: 148, w: 100, h: 78 },
        3: { x: 252, y: 78, w: 180, h: 118 },
        4: { x: 210, y: 372, w: 108, h: 78 }
      },
      1: {
        2: { x: 700, y: 322, w: 96, h: 64, rot: -3 }
      },
      2: {
        4: { x: 360, y: 430, size: 60, rot: 10 }
      },
      3: {
        4: { x: 68, y: 470, w: 92, h: 62, rot: 3 }
      }
    },
    dragon: {
      0: {
        1: { x: 430, y: 664, size: 30, rot: -4 },
        2: { x: 650, y: 664, size: 30, rot: 3 }
      },
      1: {
        3: { x: 300, y: 340, size: 42, rot: -10 }
      },
      2: {
        4: { x: 618, y: 620, size: 56, rot: 8 }
      },
      3: {
        4: { x: 322, y: 478, w: 92, h: 62, rot: -4 }
      }
    }
  };
  const PACK_ITEMS = [
    { id: "sandwich", key: "itemSandwich", doodle: "snack", color: "#FFC83D" },
    { id: "cookie", key: "itemCookie", doodle: "cookie", color: "#C98A55" },
    { id: "starberry", key: "itemStarberry", doodle: "star", color: "#FF8A3D" },
    { id: "juice", key: "itemJuice", doodle: "juice", color: "#4B7BFF" }
  ];
  const CONSTELLATION_STARS = [
    { x: 12, y: 24 }, { x: 21, y: 62 }, { x: 31, y: 36 }, { x: 38, y: 78 },
    { x: 49, y: 18 }, { x: 54, y: 53 }, { x: 64, y: 74 }, { x: 72, y: 32 },
    { x: 82, y: 58 }, { x: 90, y: 20 }
  ];
  const PATCH_COLORS = [
    { value: "#FF6B57", key: "colorCoral" },
    { value: "#FF8A3D", key: "colorTangerine" },
    { value: "#25BFA6", key: "colorMint" },
    { value: "#4B7BFF", key: "colorSky" },
    { value: "#FF8FB1", key: "colorBubblegum" },
    { value: "#9C8BE0", key: "colorGrape" }
  ];
  const PATCH_PATTERNS = [
    { id: "stars", key: "patternStars" },
    { id: "stripes", key: "patternStripes" },
    { id: "dots", key: "patternDots" },
    { id: "waves", key: "patternWaves" }
  ];
  const STAR_COLORS = [
    { value: "#FFC83D", key: "colorSunshine" },
    { value: "#BFEAF7", key: "colorSky" },
    { value: "#25BFA6", key: "colorMint" },
    { value: "#FF8FB1", key: "colorBubblegum" },
    { value: "#FFF7E7", key: "colorCloud" }
  ];
  const LEAF_COLORS = [
    { value: "#7BC88B", key: "colorLeaf" },
    { value: "#25BFA6", key: "colorMint" },
    { value: "#FFC83D", key: "colorSunshine" },
    { value: "#FF8FB1", key: "colorBubblegum" }
  ];
  const I18N = window.STORY_I18N || { ui: { en: {}, zh: {} }, booksZh: {} };

  const els = {
    shelfView: document.getElementById("shelfView"),
    readerView: document.getElementById("readerView"),
    bookGrid: document.getElementById("bookGrid"),
    buildRocketBtn: document.getElementById("buildRocketBtn"),
    buildRocketLabel: document.getElementById("buildRocketLabel"),
    readerBookTitle: document.getElementById("readerBookTitle"),
    backToShelf: document.getElementById("backToShelf"),
    readAloud: document.getElementById("readAloud"),
    soundToggle: document.getElementById("soundToggle"),
    bookPage: document.getElementById("bookPage"),
    pageArt: document.getElementById("pageArt"),
    pageArtFrame: document.getElementById("pageArtFrame"),
    hotspots: document.getElementById("hotspots"),
    pageKicker: document.getElementById("pageKicker"),
    pageCountChip: document.getElementById("pageCountChip"),
    pageTitle: document.getElementById("pageTitle"),
    pageText: document.getElementById("pageText"),
    pageActivity: document.getElementById("pageActivity"),
    makeTab: document.getElementById("makeTab"),
    findTab: document.getElementById("findTab"),
    makePane: document.getElementById("makePane"),
    findPane: document.getElementById("findPane"),
    makeTitle: document.getElementById("makeTitle"),
    makePrompt: document.getElementById("makePrompt"),
    patchMaker: document.getElementById("patchMaker"),
    customMaker: document.getElementById("customMaker"),
    activityCount: document.getElementById("activityCount"),
    activityChips: document.getElementById("activityChips"),
    activityHintBtn: document.getElementById("activityHintBtn"),
    activityState: document.getElementById("activityState"),
    makerSavedTag: document.getElementById("makerSavedTag"),
    makerPatch: document.getElementById("makerPatch"),
    makerFace: document.getElementById("makerFace"),
    makerIcon: document.getElementById("makerIcon"),
    makerPreviewName: document.getElementById("makerPreviewName"),
    makerIconOptions: document.getElementById("makerIconOptions"),
    makerColorOptions: document.getElementById("makerColorOptions"),
    makerPatternOptions: document.getElementById("makerPatternOptions"),
    makerNameInput: document.getElementById("makerNameInput"),
    makerSaveBtn: document.getElementById("makerSaveBtn"),
    makerManage: document.getElementById("makerManage"),
    makerEditBtn: document.getElementById("makerEditBtn"),
    makerDeleteBtn: document.getElementById("makerDeleteBtn"),
    makerState: document.getElementById("makerState"),
    endStamp: document.getElementById("endStamp"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    nextLabel: document.getElementById("nextLabel"),
    pageDots: document.getElementById("pageDots"),
    progressFill: document.getElementById("progressFill"),
    foundLine: document.getElementById("foundLine"),
    yourRocketNote: document.getElementById("yourRocketNote"),
    yourRocketLabel: document.getElementById("yourRocketLabel"),
    editRocketBtn: document.getElementById("editRocketBtn"),
    readerMain: document.querySelector(".reader-main"),
    tinyBackdrop: document.getElementById("tinyBackdrop"),
    tinyPage: document.getElementById("tinyPage"),
    tinyClose: document.getElementById("tinyClose"),
    tinyDone: document.getElementById("tinyDone"),
    tinyDoodle: document.getElementById("tinyDoodle"),
    tinyKicker: document.getElementById("tinyKicker"),
    tinyTitle: document.getElementById("tinyTitle"),
    tinyText: document.getElementById("tinyText"),
    tinyProgress: document.getElementById("tinyProgress"),
    fxLayer: document.getElementById("fxLayer"),
    liveRegion: document.getElementById("liveRegion")
  };

  let found = loadFound();
  let projects = loadProjects();
  let soundEnabled = loadSound();
  let lang = loadLanguage();
  let studioDraft = null;
  let studioSaved = null;
  let studioDirty = false;
  let studioEditing = false;
  let deleteArmed = false;
  let deleteTimer = 0;
  let currentWorkshop = null;
  let workshopReady = false;
  let workshopInstruction = "";
  let customState = null;
  let refreshCustomWorkshop = null;
  let currentBook = null;
  let currentPage = 0;
  let isTinyOpen = false;
  let activeTinyTrigger = null;
  let activeTinyIndex = -1;
  let audioCtx = null;
  let readSpeaking = false;
  let speechToken = 0;
  let turnTimer = null;
  let swipeStart = null;
  let hintTimer = null;
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function loadFound() {
    try {
      const raw = window.localStorage.getItem(FOUND_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch (error) {
      /* Private browsing can make local storage unavailable. */
    }
    return {};
  }

  function saveFound() {
    try {
      window.localStorage.setItem(FOUND_KEY, JSON.stringify(found));
    } catch (error) {
      /* Keep the story working without persistence. */
    }
  }

  function loadProjects() {
    try {
      const raw = window.localStorage.getItem(PROJECT_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    } catch (error) {
      /* Private browsing can make local storage unavailable. */
    }
    return {};
  }

  function saveProjects() {
    try {
      window.localStorage.setItem(PROJECT_KEY, JSON.stringify(projects));
    } catch (error) {
      /* Keep page patches available for this visit. */
    }
  }

  function cleanPatchName(value, fallback) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    const source = text || String(fallback || "").trim();
    return Array.from(source).slice(0, 24).join("");
  }

  function normalizeProject(raw, fallbackTitle) {
    const project = raw && typeof raw === "object" ? raw : {};
    const color = PATCH_COLORS.some(function (item) {
      return item.value.toLowerCase() === String(project.color || "").toLowerCase();
    }) ? project.color : PATCH_COLORS[0].value;
    const pattern = PATCH_PATTERNS.some(function (item) {
      return item.id === project.pattern;
    }) ? project.pattern : PATCH_PATTERNS[0].id;
    return {
      icon: Math.max(0, Math.min(2, Number(project.icon) || 0)),
      color: color,
      pattern: pattern,
      name: cleanPatchName(project.name, fallbackTitle || tr("studioUntitled"))
    };
  }

  function pageProject(bookId, pageIndex) {
    const bookProjects = projects[bookId];
    if (!bookProjects) return null;
    return bookProjects[String(pageIndex)] || null;
  }

  function workshopSpecFor(bookId, pageIndex) {
    const specs = PAGE_WORKSHOPS[bookId];
    return (specs && specs[pageIndex]) || { type: "patch" };
  }

  function pageProjectComplete(pageIndex) {
    if (!currentBook) return false;
    const project = pageProject(currentBook.id, pageIndex);
    if (!project) return false;
    return project.type === workshopSpecFor(currentBook.id, pageIndex).type;
  }

  function savePageProject(pageIndex, project) {
    if (!currentBook) return;
    if (!projects[currentBook.id]) projects[currentBook.id] = {};
    projects[currentBook.id][String(pageIndex)] = project;
    saveProjects();
  }

  function loadSound() {
    try {
      return window.localStorage.getItem(SOUND_KEY) !== "off";
    } catch (error) {
      return true;
    }
  }

  function saveSound() {
    try {
      window.localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
    } catch (error) {
      /* Sound preference is optional. */
    }
  }

  function loadLanguage() {
    try {
      const stored = window.localStorage.getItem(LANG_KEY);
      if (stored === "en" || stored === "zh") return stored;
    } catch (error) {
      /* Fall back to the browser language. */
    }
    const browserLanguage = (navigator.language || "en").toLowerCase();
    return browserLanguage.indexOf("zh") === 0 ? "zh" : "en";
  }

  function saveLanguage() {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (error) {
      /* Language preference is optional. */
    }
  }

  function tr(key) {
    const table = I18N.ui[lang] || I18N.ui.en || {};
    if (table[key] != null) return table[key];
    return (I18N.ui.en && I18N.ui.en[key]) || "";
  }

  function fmt(key, values) {
    let text = tr(key);
    const vars = values || {};
    Object.keys(vars).forEach(function (name) {
      text = text.split("{" + name + "}").join(String(vars[name]));
    });
    return text;
  }

  function localizedBook(book) {
    if (lang !== "zh") return null;
    return I18N.booksZh[book.id] || null;
  }

  function bookField(book, field) {
    const translated = localizedBook(book);
    if (translated && Object.prototype.hasOwnProperty.call(translated, field)) {
      return translated[field];
    }
    return book[field];
  }

  function pageField(book, pageIndex, field) {
    const translated = localizedBook(book);
    const translatedPage = translated && translated.pages && translated.pages[pageIndex];
    if (translatedPage && translatedPage[field] != null) return translatedPage[field];
    return book.pages[pageIndex][field];
  }

  function hotspotField(book, pageIndex, hotspotIndex, field) {
    const translated = localizedBook(book);
    const translatedPage = translated && translated.pages && translated.pages[pageIndex];
    const translatedHotspot = translatedPage && translatedPage.hotspots && translatedPage.hotspots[hotspotIndex];
    if (translatedHotspot && translatedHotspot[field] != null) return translatedHotspot[field];
    return book.pages[pageIndex].hotspots[hotspotIndex][field];
  }

  function applyStaticTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      const text = tr(node.getAttribute("data-i18n"));
      if (text) node.textContent = text;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (node) {
      const text = tr(node.getAttribute("data-i18n-aria"));
      if (text) node.setAttribute("aria-label", text);
    });
    document.querySelectorAll(".lang-switch").forEach(function (node) {
      node.setAttribute("aria-label", tr("languageLabel"));
    });
  }

  function updateDocumentMeta() {
    document.title = tr("metaTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", tr("metaDescription"));
  }

  function updateLanguageControls() {
    document.querySelectorAll("[data-lang]").forEach(function (button) {
      const isActive = button.getAttribute("data-lang") === lang;
      button.setAttribute("aria-pressed", String(isActive));
      button.classList.toggle("is-active", isActive);
    });
  }

  function setLanguage(nextLanguage) {
    if (nextLanguage !== "en" && nextLanguage !== "zh") return;
    if (nextLanguage === lang) return;
    lang = nextLanguage;
    saveLanguage();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    if (isTinyOpen) closeTiny({ restoreFocus: false, silent: true });
    document.querySelectorAll(".toast").forEach(function (toast) {
      toast.remove();
    });
    stopSpeech();
    applyStaticTranslations();
    updateDocumentMeta();
    updateLanguageControls();
    updateSoundUI();
    updateReadUI();
    renderShelf();

    refreshCreationUI();
    if (currentBook) {
      els.readerBookTitle.textContent = bookField(currentBook, "title");
      renderPage(currentPage, "none");
    }
    announce(tr("languageChanged"));
  }

  function totalSpots(book) {
    return book.pages.reduce(function (count, page) {
      return count + page.hotspots.length;
    }, 0);
  }

  function bookFoundCount(book) {
    const record = found[book.id];
    if (!record) return 0;
    let count = 0;
    book.pages.forEach(function (page, pageIndex) {
      page.hotspots.forEach(function (hotspot, hotspotIndex) {
        if (record[pageIndex + ":" + hotspotIndex]) count += 1;
      });
    });
    return count;
  }

  function bookProjectCount(book) {
    const record = projects[book.id];
    if (!record) return 0;
    return book.pages.reduce(function (count, page, pageIndex) {
      return count + (record[String(pageIndex)] ? 1 : 0);
    }, 0);
  }

  function spotFound(pageIndex, hotspotIndex) {
    if (!currentBook) return false;
    const record = found[currentBook.id];
    return Boolean(record && record[pageIndex + ":" + hotspotIndex]);
  }

  function pageFoundCount(pageIndex) {
    if (!currentBook) return 0;
    const page = currentBook.pages[pageIndex];
    if (!page) return 0;
    return page.hotspots.reduce(function (count, hotspot, hotspotIndex) {
      return count + (spotFound(pageIndex, hotspotIndex) ? 1 : 0);
    }, 0);
  }

  function pageActivityComplete(pageIndex) {
    if (!currentBook) return false;
    const page = currentBook.pages[pageIndex];
    if (!page || !page.hotspots.length) return true;
    return pageFoundCount(pageIndex) === page.hotspots.length;
  }

  function canNavigateToPage(targetIndex) {
    if (!currentBook) return false;
    if (targetIndex <= currentPage) return true;
    for (let index = currentPage; index < targetIndex; index += 1) {
      if (!pageProjectComplete(index)) return false;
    }
    return true;
  }

  function markSpotFound(pageIndex, hotspotIndex) {
    if (!currentBook) return;
    if (!found[currentBook.id]) found[currentBook.id] = {};
    found[currentBook.id][pageIndex + ":" + hotspotIndex] = true;
    saveFound();
  }

  function announce(message) {
    els.liveRegion.textContent = "";
    window.setTimeout(function () {
      els.liveRegion.textContent = message;
    }, 30);
  }

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function renderShelf() {
    if (!els.bookGrid) return;
    if (!books.length) {
      els.bookGrid.innerHTML = '<p class="empty-shelf">' + escapeHtml(tr("emptyShelf")) + "</p>";
      return;
    }

    const rocketDesignReady = Boolean(window.StoryCreator && window.StoryCreator.hasDesign());
    els.bookGrid.innerHTML = books.map(function (book, index) {
      const count = bookFoundCount(book);
      const total = totalSpots(book);
      const title = bookField(book, "title");
      const foundBadge = count > 0
        ? '<span class="book-found" title="' + escapeHtml(fmt("foundBadgeTitle", { count: count, total: total })) + '"><svg class="icon" aria-hidden="true"><use href="#icon-star"></use></svg>' + count + "</span>"
        : "";
      let ribbonValue = bookField(book, "ribbon");
      let openAria = fmt("openBookAria", { title: title });
      if (book.id === "johnny") {
        ribbonValue = tr(rocketDesignReady ? "ribbonMine" : "ribbonBuild");
        if (!rocketDesignReady) openAria = fmt("openBuilderAria", { title: title });
      }
      const ribbon = ribbonValue ? '<span class="book-ribbon">' + escapeHtml(ribbonValue) + "</span>" : "";
      return '<article class="book-card-wrap">' +
        '<button class="book-card" type="button" data-book-id="' + escapeHtml(book.id) + '"' +
        ' style="--accent:' + book.accent + ";--accent-soft:" + book.accentSoft + ";--tilt:" + book.tilt + ";--delay:" + index * 90 + 'ms"' +
        ' aria-label="' + escapeHtml(openAria) + '">' +
          '<span class="book-cover">' +
            '<span class="book-spine" aria-hidden="true"></span>' +
            '<span class="book-art" aria-hidden="true">' + book.cover + "</span>" +
            ribbon +
            foundBadge +
            '<span class="book-title-panel">' +
              '<span class="book-tag">' + escapeHtml(bookField(book, "tag")) + "</span>" +
              '<span class="book-title">' + escapeHtml(title) + "</span>" +
              '<span class="book-author">' + escapeHtml(bookField(book, "author")) + "</span>" +
            "</span>" +
          "</span>" +
          '<span class="book-card-meta">' +
            '<span><svg class="icon" aria-hidden="true"><use href="#icon-book"></use></svg>' + escapeHtml(fmt("pagesCount", { count: book.pages.length })) + "</span>" +
            '<span class="meta-dot" aria-hidden="true">·</span>' +
            "<span>" + escapeHtml(fmt("tinyPagesCount", { count: total })) + "</span>" +
            '<span class="open-pill">' + escapeHtml(tr("openLabel")) + "</span>" +
          "</span>" +
        "</button>" +
      "</article>";
    }).join("");

    if (window.StoryCreator) window.StoryCreator.decorateSlots(els.bookGrid);
  }

  function openBook(book) {
    if (!book) return;
    currentBook = book;
    currentPage = 0;
    stopSpeech();
    closeTiny({ restoreFocus: false, silent: true });
    document.querySelectorAll(".toast").forEach(function (toast) {
      toast.remove();
    });

    els.readerBookTitle.textContent = bookField(book, "title");
    els.shelfView.hidden = true;
    els.readerView.hidden = false;
    document.body.classList.add("reading");
    els.readerMain.scrollTop = 0;

    els.bookPage.style.animation = "none";
    void els.bookPage.offsetWidth;
    els.bookPage.style.animation = "";

    renderPage(0, "none");
    playSound("open");
    announce(fmt("openedAnnounce", { title: bookField(book, "title"), total: book.pages.length }));

    window.requestAnimationFrame(function () {
      els.backToShelf.focus({ preventScroll: true });
    });
  }

  function closeReader() {
    if (!currentBook) return;
    const closedBookId = currentBook.id;
    stopSpeech();
    clearHint();
    closeTiny({ restoreFocus: false, silent: true });

    els.readerView.hidden = true;
    els.shelfView.hidden = false;
    document.body.classList.remove("reading");
    currentBook = null;
    currentPage = 0;
    renderShelf();

    window.requestAnimationFrame(function () {
      const card = els.bookGrid.querySelector('[data-book-id="' + closedBookId + '"]');
      if (card) {
        card.focus({ preventScroll: true });
      } else if (els.buildRocketBtn) {
        els.buildRocketBtn.focus({ preventScroll: true });
      }
    });
    announce(tr("backAnnounce"));
  }

  function hotspotMarkup(hotspot, pageIndex, hotspotIndex) {
    const alreadyFound = spotFound(pageIndex, hotspotIndex);
    const label = hotspotField(currentBook, pageIndex, hotspotIndex, "label");
    const classes = ["hotspot"];
    if (alreadyFound) classes.push("is-found");
    if (hotspot.y > 74) classes.push("near-bottom");
    if (hotspot.x < 20) classes.push("near-left");
    if (hotspot.x > 80) classes.push("near-right");
    return '<button class="' + classes.join(" ") + '" type="button"' +
      ' style="--x:' + hotspot.x + "%;--y:" + hotspot.y + "%;--spot:" + (hotspot.accent || currentBook.accent) + '"' +
      ' data-index="' + hotspotIndex + '"' +
      ' title="' + escapeHtml(label) + '"' +
      ' aria-haspopup="dialog"' +
      ' aria-label="' + escapeHtml(fmt("openTinyAria", { label: label })) + '">' +
        '<span class="hotspot-label" aria-hidden="true">' + escapeHtml(label) + "</span>" +
      "</button>";
  }

  const SVG_NS = "http://www.w3.org/2000/svg";

  function doodleInner(name, accent) {
    return window.StoryArt.doodle(name, accent)
      .replace(/^<svg[^>]*>/, "")
      .replace(/<\/svg>$/, "");
  }

  function constellationKeepsake(project, spot) {
    const stars = (Array.isArray(project.stars) ? project.stars : []).filter(function (index, position, list) {
      return Number.isInteger(index) && index >= 0 && index < CONSTELLATION_STARS.length && list.indexOf(index) === position;
    }).slice(0, 8);
    if (stars.length < 3) return "";
    const color = project.color || "#FFC83D";
    const points = stars.map(function (index) {
      const star = CONSTELLATION_STARS[index];
      return {
        x: spot.x + (star.x / 100) * spot.w,
        y: spot.y + (star.y / 100) * spot.h
      };
    });
    const lines = points.slice(1).map(function (point, index) {
      const prev = points[index];
      return '<line x1="' + prev.x + '" y1="' + prev.y + '" x2="' + point.x + '" y2="' + point.y + '"/>';
    }).join("");
    const dots = points.map(function (point, index) {
      return '<g>' +
        '<circle cx="' + point.x + '" cy="' + point.y + '" r="' + (index === 0 ? 7 : 5.5) + '" fill="' + color + '" opacity=".24"/>' +
        '<circle cx="' + point.x + '" cy="' + point.y + '" r="2.4" fill="#FFFDF4" stroke="' + color + '" stroke-width="1.6"/>' +
      "</g>";
    }).join("");
    return '<g class="keepsake keepsake-constellation">' +
      '<g class="keepsake-glow" stroke="' + color + '" stroke-width="7" stroke-linecap="round" opacity=".26">' + lines + "</g>" +
      '<g stroke="' + color + '" stroke-width="2" stroke-linecap="round" opacity=".88">' + lines + "</g>" +
      dots +
      window.StoryArt.sparkle(points[0].x + 11, points[0].y - 11, 3.2, "#FFFDF4", 15, 0.9) +
    "</g>";
  }

  function paintKeepsake(project, spot) {
    const size = spot.size || 64;
    const shape = project.shape || "rocket";
    const main = project.main || "#FF6B57";
    const accent = project.accent || "#25BFA6";
    const inner = paintShapeInner(shape, main, accent).replace('class="story-rocket-art"', 'class="keepsake-rocket-art"');
    return '<g class="keepsake keepsake-paint" transform="translate(' + spot.x + " " + spot.y + ") rotate(" + (spot.rot || 0) + ')">' +
      '<circle r="' + (size * 0.62).toFixed(1) + '" fill="' + main + '" opacity=".14"/>' +
      '<g class="keepsake-bob">' +
        '<svg x="' + (-size * 0.56).toFixed(1) + '" y="' + (-size * 0.5).toFixed(1) + '" width="' + (size * 1.12).toFixed(1) + '" height="' + size + '" viewBox="0 0 180 160" aria-hidden="true">' +
          inner +
        "</svg>" +
      "</g>" +
    "</g>";
  }

  function packKeepsake(project, spot) {
    const items = (Array.isArray(project.items) ? project.items : []).map(packItem).filter(Boolean).slice(0, 3);
    if (!items.length) return "";
    const size = spot.size || 30;
    const gap = size + 8;
    const start = -((items.length - 1) * gap) / 2;
    const contents = items.map(function (item, index) {
      const offset = start + index * gap;
      return '<g transform="translate(' + offset + ' 0)">' +
        '<circle r="' + (size * 0.58).toFixed(1) + '" fill="#FFF7E7" stroke="#26324B" stroke-width="3"/>' +
        '<svg x="' + (-size * 0.42).toFixed(1) + '" y="' + (-size * 0.42).toFixed(1) + '" width="' + (size * 0.84).toFixed(1) + '" height="' + (size * 0.84).toFixed(1) + '" viewBox="0 0 64 64" aria-hidden="true">' +
          doodleInner(item.doodle, item.color) +
        "</svg>" +
      "</g>";
    }).join("");
    return '<g class="keepsake keepsake-pack" transform="translate(' + spot.x + " " + spot.y + ") rotate(" + (spot.rot || 0) + ')">' +
      '<ellipse cx="0" cy="' + (size * 0.66).toFixed(1) + '" rx="' + (size * 1.55).toFixed(1) + '" ry="' + (size * 0.2).toFixed(1) + '" fill="#26324B" opacity=".12"/>' +
      contents +
    "</g>";
  }

  function patchKeepsake(project, sourcePage, spot, uid) {
    const radius = 24;
    const scale = (spot.size || 46) / (radius * 2 + 4);
    const color = project.color || "#FF6B57";
    const clipId = "keep-clip-" + uid;
    let patternArt = "";
    if (project.pattern === "stripes") {
      patternArt = '<g stroke="#FFF7E7" stroke-width="5" stroke-linecap="round" opacity=".35">' +
        '<path d="M-24-10 L10 24 M-14-24 L20 10 M-24 4 L-4 24 M4-24 L24-4"/>' +
      "</g>";
    } else if (project.pattern === "dots") {
      patternArt = '<g fill="#FFF7E7" opacity=".42">' +
        '<circle cx="-12" cy="-12" r="3.2"/><circle cx="11" cy="-14" r="3.2"/><circle cx="0" cy="1" r="3.2"/>' +
        '<circle cx="-14" cy="12" r="3.2"/><circle cx="12" cy="10" r="3.2"/>' +
      "</g>";
    } else if (project.pattern === "waves") {
      patternArt = '<g fill="none" stroke="#FFF7E7" stroke-width="3" opacity=".42">' +
        '<path d="M-26-9 Q-19-15 -12-9 T2-9 T16-9 T30-9"/>' +
        '<path d="M-26 3 Q-19-3 -12 3 T2 3 T16 3 T30 3"/>' +
        '<path d="M-26 15 Q-19 9 -12 15 T2 15 T16 15 T30 15"/>' +
      "</g>";
    } else {
      patternArt = '<g fill="#FFF7E7" opacity=".5">' +
        '<path d="M-12-13 l2.1 5 5.4.5-4.1 3.6 1.2 5.3L-12-1.2 -18.6 1.4l1.2-5.3-4.1-3.6 5.4-.5Z"/>' +
        '<path d="M11 2 l1.7 4.1 4.4.4-3.3 2.9 1 4.3-3.8-2.1-3.8 2.1 1-4.3L4.9 6.5l4.4-.4Z"/>' +
      "</g>";
    }
    const spots = sourcePage && sourcePage.hotspots ? sourcePage.hotspots : [];
    const iconIndex = Math.max(0, Math.min(spots.length - 1, Number(project.icon) || 0));
    const iconSpot = spots[iconIndex] || { doodle: "star" };
    return '<g class="keepsake keepsake-patch" transform="translate(' + spot.x + " " + spot.y + ") rotate(" + (spot.rot || -8) + ") scale(" + scale.toFixed(3) + ')">' +
      '<defs><clipPath id="' + clipId + '"><circle r="' + (radius - 1) + '"/></clipPath></defs>' +
      '<circle r="' + (radius + 2) + '" fill="#FFF7E7" stroke="#26324B" stroke-width="3" opacity=".92"/>' +
      '<circle r="' + radius + '" fill="' + color + '" stroke="#26324B" stroke-width="4"/>' +
      '<g clip-path="url(#' + clipId + ')">' + patternArt + "</g>" +
      '<circle r="' + (radius - 6) + '" fill="none" stroke="#FFF7E7" stroke-width="1.6" opacity=".5"/>' +
      '<svg x="-17" y="-17" width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">' +
        doodleInner(iconSpot.doodle, "#FFF7E7") +
      "</svg>" +
    "</g>";
  }

  function sequenceKeepsake(project, spot) {
    const w = spot.w || 96;
    const h = spot.h || 64;
    const color = project.color || "#FF8A3D";
    const x0 = -w / 2;
    const y0 = -h / 2;
    const dotRadius = Math.min(12, h * 0.2);
    const dots = [0, 1, 2].map(function (index) {
      const cx = x0 + w * (0.24 + index * 0.26);
      const cy = y0 + h * 0.58;
      return '<g>' +
        '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + dotRadius + '" fill="' + color + '" stroke="#26324B" stroke-width="2.5"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (cy + dotRadius * 0.36).toFixed(1) + '" text-anchor="middle" font-family="Trebuchet MS, Verdana, sans-serif" font-size="' + (dotRadius * 1.05).toFixed(1) + '" font-weight="800" fill="#FFFDF4">' + (index + 1) + "</text>" +
      "</g>";
    }).join("");
    return '<g class="keepsake keepsake-sequence" transform="translate(' + spot.x + " " + spot.y + ") rotate(" + (spot.rot || 0) + ')">' +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + w + '" height="' + h + '" rx="9" fill="#FFF7E7" stroke="#26324B" stroke-width="3.5"/>' +
      '<rect x="' + (x0 + 6) + '" y="' + (y0 + 6) + '" width="' + (w - 12) + '" height="' + (h * 0.24).toFixed(1) + '" rx="4" fill="' + color + '" opacity=".22"/>' +
      '<path d="M' + (x0 + 12) + ' ' + (y0 + h * 0.18).toFixed(1) + ' H' + (x0 + w * 0.52).toFixed(1) + '" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/>' +
      dots +
      window.StoryArt.sparkle(x0 + w - 15, y0 + 15, 5, color, 10, 0.9) +
    "</g>";
  }

  function growKeepsake(project, spot) {
    const width = spot.size || 90;
    const height = width * (160 / 180);
    const pot = project.pot || "#FF8A3D";
    const leaf = project.leaf || "#7BC88B";
    const plant = growPlantMarkup(3, pot, leaf).replace(
      '<svg class="grow-plant-svg" viewBox="0 0 180 160" aria-hidden="true">',
      '<svg x="' + (-width / 2).toFixed(1) + '" y="' + (-height).toFixed(1) + '" width="' + width + '" height="' + height.toFixed(1) + '" viewBox="0 0 180 160" aria-hidden="true">'
    );
    return '<g class="keepsake keepsake-grow" transform="translate(' + spot.x + " " + spot.y + ')">' + plant + "</g>";
  }

  function renderKeepsakes(pageIndex) {
    if (!currentBook) return;
    const svg = els.pageArt.querySelector("svg");
    const layout = KEEPSAKE_LAYOUTS[currentBook.id];
    if (!svg || !layout) return;
    const groups = [];
    const shownTypes = new Set();
    Object.keys(layout).forEach(function (fromKey) {
      const from = Number(fromKey);
      if (from >= pageIndex) return;
      const project = pageProject(currentBook.id, from);
      if (!project) return;
      const spec = workshopSpecFor(currentBook.id, from);
      if (project.type !== spec.type) return;
      if (shownTypes.has(project.type)) return;
      const spot = layout[fromKey][String(pageIndex)];
      if (!spot) return;
      if (project.type === "constellation" && svg.querySelector(".story-constellation")) return;
      if (project.type === "paint") {
        const shape = project.shape || "rocket";
        if (shape === "rocket" && svg.querySelector(".story-rocket-art")) return;
        if (shape === "sock" && svg.querySelector(".story-sock-art")) return;
        if (shape === "kite" && svg.querySelector(".story-kite-art")) return;
      }
      const sourcePage = currentBook.pages[from];
      let markup = "";
      if (project.type === "constellation") markup = constellationKeepsake(project, spot);
      else if (project.type === "paint") markup = paintKeepsake(project, spot);
      else if (project.type === "pack") markup = packKeepsake(project, spot);
      else if (project.type === "patch") markup = patchKeepsake(project, sourcePage, spot, currentBook.id + "-" + from + "-" + pageIndex);
      else if (project.type === "sequence") markup = sequenceKeepsake(project, spot);
      else if (project.type === "grow") markup = growKeepsake(project, spot);
      if (markup) {
        groups.push(markup);
        shownTypes.add(project.type);
      }
    });
    if (!groups.length) return;
    const layer = document.createElementNS(SVG_NS, "g");
    layer.setAttribute("class", "keepsake-layer");
    layer.setAttribute("aria-hidden", "true");
    layer.innerHTML = groups.join("");
    svg.appendChild(layer);
  }

  function renderPage(index, direction) {
    if (!currentBook) return;
    const page = currentBook.pages[index];
    if (!page) return;

    stopSpeech();
    closeTiny({ restoreFocus: false, silent: true });
    clearHint();
    currentPage = index;

    const pageTitle = pageField(currentBook, index, "title");
    els.pageArt.innerHTML = page.art;
    if (window.StoryCreator) window.StoryCreator.decorateSlots(els.pageArt);
    renderKeepsakes(index);
    els.pageArt.classList.remove("scene-enter");
    void els.pageArt.offsetWidth;
    els.pageArt.classList.add("scene-enter");
    els.pageKicker.textContent = pageField(currentBook, index, "kicker");
    els.pageCountChip.textContent = index + 1 + " / " + currentBook.pages.length;
    els.pageTitle.textContent = pageTitle;
    els.pageText.textContent = pageField(currentBook, index, "text");
    els.endStamp.hidden = index !== currentBook.pages.length - 1;

    els.hotspots.innerHTML = page.hotspots.map(function (hotspot, hotspotIndex) {
      return hotspotMarkup(hotspot, index, hotspotIndex);
    }).join("");

    els.hotspots.querySelectorAll(".hotspot").forEach(function (button) {
      button.addEventListener("click", function () {
        const hotspotIndex = Number(button.getAttribute("data-index"));
        openTiny(page.hotspots[hotspotIndex], button, index, hotspotIndex);
      });
    });

    els.pageDots.innerHTML = currentBook.pages.map(function (dotPage, dotIndex) {
      const dotTitle = pageField(currentBook, dotIndex, "title");
      const dotClasses = ["page-dot"];
      if (pageProjectComplete(dotIndex)) dotClasses.push("is-complete");
      if (dotIndex === index) dotClasses.push("is-current");
      return '<button class="' + dotClasses.join(" ") + '" type="button"' +
        ' data-page="' + dotIndex + '"' +
        (dotIndex === index ? ' aria-current="page"' : "") +
        ' aria-label="' + escapeHtml(fmt("pageDotAria", { number: dotIndex + 1, title: dotTitle })) + '"></button>';
    }).join("");

    els.pageDots.querySelectorAll(".page-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        const pageIndex = Number(dot.getAttribute("data-page"));
        if (pageIndex === currentPage) return;
        if (!canNavigateToPage(pageIndex)) {
          nudgeActivity();
          return;
        }
        renderPage(pageIndex, pageIndex > currentPage ? "next" : "prev");
        playSound("page");
        resetReaderScroll();
      });
    });

    els.prevBtn.disabled = index === 0;
    const isLast = index === currentBook.pages.length - 1;
    els.nextLabel.textContent = isLast ? tr("finishStory") : tr("nextPage");
    els.nextBtn.classList.toggle("is-finish", isLast);
    els.nextBtn.setAttribute("aria-label", isLast ? tr("finishAria") : tr("nextAria"));
    const nextIcon = els.nextBtn.querySelector("use");
    if (nextIcon) nextIcon.setAttribute("href", isLast ? "#icon-star" : "#icon-arrow-right");

    els.progressFill.style.width = ((index + 1) / currentBook.pages.length) * 100 + "%";
    renderActivity(page, index);
    renderStudio(page, index);
    setActivityTab("make", false);
    updateStudioGate();
    updateFoundUI();
    updateRocketNote();

    if (direction !== "none") {
      animatePage(direction);
      announce(fmt("pageAnnounce", { number: index + 1, total: currentBook.pages.length, title: pageTitle }));
    }
  }

  function animatePage(direction) {
    if (reducedMotion()) return;
    els.bookPage.classList.remove("turn-next", "turn-prev");
    void els.bookPage.offsetWidth;
    els.bookPage.classList.add(direction === "next" ? "turn-next" : "turn-prev");
    window.clearTimeout(turnTimer);
    turnTimer = window.setTimeout(function () {
      els.bookPage.classList.remove("turn-next", "turn-prev");
    }, 430);
  }

  function resetReaderScroll() {
    if (!els.readerMain) return;
    if (els.readerMain.scrollTop > 0) {
      els.readerMain.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    }
  }

  function updateFoundUI() {
    if (!currentBook) return;
    const count = bookFoundCount(currentBook);
    const total = totalSpots(currentBook);
    els.foundLine.textContent = count === total
      ? fmt("foundAll", { total: total })
      : fmt("foundCount", { count: count, total: total });
  }

  function renderActivity(page, pageIndex) {
    if (!els.activityChips || !currentBook || !page) return;
    els.activityChips.innerHTML = page.hotspots.map(function (hotspot, hotspotIndex) {
      const label = hotspotField(currentBook, pageIndex, hotspotIndex, "label");
      const accent = hotspot.accent || currentBook.accent;
      const isFound = spotFound(pageIndex, hotspotIndex);
      return '<span class="activity-chip' + (isFound ? " is-found" : "") + '" data-chip-index="' + hotspotIndex + '">' +
        '<span class="activity-doodle" aria-hidden="true">' + window.StoryArt.doodle(hotspot.doodle, accent) + "</span>" +
        "<span>" + escapeHtml(label) + "</span>" +
        '<span class="activity-check" aria-hidden="true"><svg class="icon"><use href="#icon-check"></use></svg></span>' +
      "</span>";
    }).join("");
    els.pageActivity.classList.remove("needs-attention");
    updateActivityUI(false);
  }

  function updateActivityUI(celebrate) {
    if (!currentBook || !els.pageActivity) return;
    const page = currentBook.pages[currentPage];
    if (!page) return;
    const total = page.hotspots.length;
    const foundCount = pageFoundCount(currentPage);
    const complete = total > 0 && foundCount === total;

    els.activityCount.textContent = foundCount + " / " + total;
    els.activityChips.querySelectorAll(".activity-chip").forEach(function (chip, index) {
      chip.classList.toggle("is-found", spotFound(currentPage, index));
    });
    els.findPane.classList.toggle("is-complete", complete);
    if (els.activityHintBtn) els.activityHintBtn.disabled = complete;
    if (!hintTimer) {
      els.activityState.textContent = complete ? tr("findCompleteState") : tr("findWaitingState");
    }

    if (celebrate && complete) {
      const rect = els.activityChips.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + 18, ["#25BFA6", "#FFC83D", "#FF6B57", "#FFF7E7"], 16);
      announce(tr("findCompleteAnnounce"));
    }
  }

  function patchPatternStyle(pattern, color) {
    let svg;
    let size;
    if (pattern === "stripes") {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path d="M-4 16 16-4M4 24 24 4" fill="none" stroke="' + color + '" stroke-width="4" opacity=".38"/></svg>';
      size = "16px 16px";
    } else if (pattern === "dots") {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><circle cx="4" cy="4" r="2.2" fill="' + color + '" opacity=".4"/></svg>';
      size = "14px 14px";
    } else if (pattern === "waves") {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="12"><path d="M0 6 Q5.5 0 11 6 T22 6" fill="none" stroke="' + color + '" stroke-width="2.2" opacity=".42"/></svg>';
      size = "22px 12px";
    } else {
      svg = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"><path d="M11 3l2.1 5 5.4.5-4.1 3.6 1.2 5.3L11 14.6 6.4 17.4l1.2-5.3L3.5 8.5 8.9 8 11 3Z" fill="' + color + '" opacity=".38"/></svg>';
      size = "22px 22px";
    }
    return {
      image: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")',
      size: size
    };
  }

  function patchDefaultTitle(pageIndex) {
    return pageField(currentBook, pageIndex, "title");
  }

  function updateMakerPreview(animate) {
    if (!currentBook || !studioDraft || !els.makerPatch) return;
    const page = currentBook.pages[currentPage];
    if (!page) return;
    const spots = page.hotspots;
    const iconIndex = Math.max(0, Math.min(spots.length - 1, Number(studioDraft.icon) || 0));
    const spot = spots[iconIndex] || { doodle: "star" };
    const style = patchPatternStyle(studioDraft.pattern, studioDraft.color);
    const previewName = cleanPatchName(studioDraft.name, patchDefaultTitle(currentPage));

    els.makerPatch.style.setProperty("--patch-color", studioDraft.color);
    els.makerFace.style.backgroundImage = style.image;
    els.makerFace.style.backgroundSize = style.size;
    els.makerIcon.innerHTML = window.StoryArt.doodle(spot.doodle, studioDraft.color);
    els.makerPreviewName.textContent = previewName || tr("studioUntitled");
    if (animate) {
      els.makerIcon.classList.remove("maker-icon-bump");
      void els.makerIcon.offsetWidth;
      els.makerIcon.classList.add("maker-icon-bump");
    }
  }

  function updateMakerSelection() {
    if (!studioDraft) return;
    if (els.makerIconOptions) {
      els.makerIconOptions.querySelectorAll("[data-maker-icon]").forEach(function (button) {
        const selected = Number(button.getAttribute("data-maker-icon")) === studioDraft.icon;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }
    if (els.makerColorOptions) {
      els.makerColorOptions.querySelectorAll("[data-maker-color]").forEach(function (button) {
        const selected = button.getAttribute("data-maker-color").toLowerCase() === studioDraft.color.toLowerCase();
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }
    if (els.makerPatternOptions) {
      els.makerPatternOptions.querySelectorAll("[data-maker-pattern]").forEach(function (button) {
        const selected = button.getAttribute("data-maker-pattern") === studioDraft.pattern;
        button.classList.toggle("is-selected", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
    }
  }

  function buildMakerControls(page) {
    if (!studioDraft) return;
    els.makerIconOptions.innerHTML = page.hotspots.map(function (spot, index) {
      const label = hotspotField(currentBook, currentPage, index, "label");
      return '<button class="maker-icon-option" type="button" data-maker-icon="' + index + '"' +
        ' aria-pressed="' + String(index === studioDraft.icon) + '"' +
        ' aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
        window.StoryArt.doodle(spot.doodle, spot.accent || currentBook.accent) +
        '<span class="maker-icon-label">' + escapeHtml(label) + "</span>" +
      "</button>";
    }).join("");

    els.makerColorOptions.innerHTML = PATCH_COLORS.map(function (color) {
      const label = tr(color.key);
      return '<button class="maker-color-option" type="button" data-maker-color="' + color.value + '"' +
        ' style="--swatch:' + color.value + '" aria-pressed="' + String(color.value.toLowerCase() === studioDraft.color.toLowerCase()) + '"' +
        ' aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
        '<span class="sr-only">' + escapeHtml(label) + "</span></button>";
    }).join("");

    els.makerPatternOptions.innerHTML = PATCH_PATTERNS.map(function (pattern) {
      const label = tr(pattern.key);
      return '<button class="maker-pattern-option" type="button" data-maker-pattern="' + pattern.id + '"' +
        ' aria-pressed="' + String(pattern.id === studioDraft.pattern) + '"' +
        ' aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '"></button>';
    }).join("");
    els.makerPatternOptions.querySelectorAll("[data-maker-pattern]").forEach(function (button) {
      const style = patchPatternStyle(button.getAttribute("data-maker-pattern"), "#26324B");
      button.style.backgroundImage = style.image;
      button.style.backgroundSize = style.size;
    });

    if (els.makerNameInput) els.makerNameInput.value = studioDraft.name;
    updateMakerSelection();
  }

  function workshopCopy(type) {
    const key = "workshop" + type.charAt(0).toUpperCase() + type.slice(1);
    return {
      title: tr(key + "Title") || tr("studioTitle"),
      prompt: tr(key + "Prompt") || tr("studioPrompt")
    };
  }

  function renderStudio(page, pageIndex) {
    if (!currentBook || !page || !els.patchMaker) return;
    const title = patchDefaultTitle(pageIndex);
    const preferred = PATCH_COLORS.some(function (color) {
      return color.value.toLowerCase() === String(currentBook.accent || "").toLowerCase();
    }) ? currentBook.accent : PATCH_COLORS[0].value;
    const savedProject = pageProject(currentBook.id, pageIndex);
    currentWorkshop = workshopSpecFor(currentBook.id, pageIndex);
    studioSaved = savedProject && savedProject.type === currentWorkshop.type ? savedProject : null;
    studioDirty = false;
    studioEditing = false;
    resetDeleteArm();
    refreshCustomWorkshop = null;
    customState = null;
    workshopReady = true;
    workshopInstruction = tr("studioNewState");

    const copy = workshopCopy(currentWorkshop.type);
    els.makeTitle.textContent = copy.title;
    els.makePrompt.textContent = copy.prompt;
    els.customMaker.innerHTML = "";

    if (currentWorkshop.type === "patch") {
      els.patchMaker.hidden = false;
      els.customMaker.hidden = true;
      studioDraft = normalizeProject(
        studioSaved || { icon: 0, color: preferred, pattern: "stars", name: title },
        title
      );
      if (page.hotspots.length) {
        studioDraft.icon = Math.max(0, Math.min(page.hotspots.length - 1, studioDraft.icon));
      }
      buildMakerControls(page);
      updateMakerPreview(false);
      workshopReady = true;
    } else {
      els.patchMaker.hidden = true;
      els.customMaker.hidden = false;
      renderCustomWorkshop(page, pageIndex);
    }
    updateStudioGate();
  }

  function setActivityTab(tab, focus) {
    const nextTab = tab === "find" ? "find" : "make";
    if (!els.makeTab || !els.findTab) return;
    const makeActive = nextTab === "make";
    els.makeTab.classList.toggle("is-active", makeActive);
    els.findTab.classList.toggle("is-active", !makeActive);
    els.makeTab.setAttribute("aria-selected", String(makeActive));
    els.findTab.setAttribute("aria-selected", String(!makeActive));
    els.makeTab.tabIndex = makeActive ? 0 : -1;
    els.findTab.tabIndex = makeActive ? -1 : 0;
    els.makePane.hidden = !makeActive;
    els.findPane.hidden = makeActive;
    els.pageActivity.setAttribute("data-tab", nextTab);
    if (!makeActive) clearHint();
    if (focus) {
      (makeActive ? els.makeTab : els.findTab).focus({ preventScroll: true });
    }
  }

  function resetDeleteArm() {
    deleteArmed = false;
    window.clearTimeout(deleteTimer);
    if (els.makerDeleteBtn) {
      els.makerDeleteBtn.classList.remove("is-armed");
      const label = els.makerDeleteBtn.querySelector("span");
      if (label) label.textContent = tr("studioDelete");
    }
  }

  function updateStudioGate() {
    if (!currentBook) return;
    const complete = pageProjectComplete(currentPage);
    const editing = complete && studioEditing;
    if (els.makerSavedTag) els.makerSavedTag.hidden = !complete;
    if (els.makerSaveBtn) {
      const label = els.makerSaveBtn.querySelector("span");
      if (label) label.textContent = editing ? tr("studioSaveChanges") : tr("studioKeep");
      els.makerSaveBtn.classList.toggle("is-update", editing);
      els.makerSaveBtn.hidden = complete && !studioEditing;
      els.makerSaveBtn.disabled = !workshopReady;
    }
    if (els.makerManage) {
      els.makerManage.hidden = !complete;
      if (els.makerEditBtn) els.makerEditBtn.hidden = studioEditing;
    }
    const locked = complete && !studioEditing;
    [els.patchMaker, els.customMaker].forEach(function (maker) {
      if (!maker) return;
      maker.classList.toggle("is-locked", locked);
      maker.inert = locked;
    });
    if (els.makerState) {
      els.makerState.textContent = !complete
        ? (workshopInstruction || tr("studioNewState"))
        : (studioEditing
          ? (!workshopReady ? (workshopInstruction || tr("studioEditState"))
            : (studioDirty ? tr("studioDirtyState") : tr("studioEditState")))
          : tr("studioSavedState"));
    }
    els.pageActivity.classList.toggle("is-complete", complete);
    if (els.nextBtn) {
      els.nextBtn.classList.toggle("is-waiting", !complete);
      els.nextBtn.title = complete ? "" : tr("studioLocked");
    }
    els.pageDots.querySelectorAll(".page-dot").forEach(function (dot, index) {
      dot.classList.toggle("is-complete", pageProjectComplete(index));
    });
  }

  function beginStudioEdit() {
    if (!currentBook || !studioSaved) return;
    studioEditing = true;
    studioDirty = false;
    resetDeleteArm();
    if (currentWorkshop && currentWorkshop.type === "sequence") {
      renderCustomWorkshop(currentBook.pages[currentPage], currentPage);
    }
    updateStudioGate();
    playSound("pop");
    announce(tr("studioEditAnnounce"));
    window.requestAnimationFrame(function () {
      const maker = els.customMaker.hidden ? els.patchMaker : els.customMaker;
      const first = maker && maker.querySelector("button:not([disabled]), input");
      if (first) first.focus({ preventScroll: true });
    });
  }

  function deleteStudioCreation() {
    if (!currentBook || !studioSaved) return;
    if (!deleteArmed) {
      deleteArmed = true;
      els.makerDeleteBtn.classList.add("is-armed");
      const label = els.makerDeleteBtn.querySelector("span");
      if (label) label.textContent = tr("studioDeleteConfirm");
      window.clearTimeout(deleteTimer);
      deleteTimer = window.setTimeout(resetDeleteArm, 4000);
      playSound("pop");
      announce(tr("studioDeleteArmed"));
      return;
    }
    if (projects[currentBook.id]) delete projects[currentBook.id][String(currentPage)];
    saveProjects();
    studioSaved = null;
    studioEditing = false;
    studioDirty = false;
    resetDeleteArm();
    renderStudio(currentBook.pages[currentPage], currentPage);
    playSound("close");
    announce(tr("studioDeletedAnnounce"));
    window.requestAnimationFrame(function () {
      if (els.makerSaveBtn) els.makerSaveBtn.focus({ preventScroll: true });
    });
  }

  function markStudioDirty() {
    if (!studioDraft) return;
    studioDirty = true;
    updateMakerPreview(true);
    updateMakerSelection();
    updateStudioGate();
  }

  function savePatchCreation() {
    if (!currentBook || !studioDraft) return;
    const page = currentBook.pages[currentPage];
    if (!page) return;
    const wasSaved = pageProjectComplete(currentPage);
    const project = normalizeProject(studioDraft, patchDefaultTitle(currentPage));
    project.type = "patch";
    savePageProject(currentPage, project);
    studioSaved = project;
    studioDraft = Object.assign({}, project);
    studioDirty = false;
    studioEditing = false;
    resetDeleteArm();
    workshopReady = true;
    if (els.makerNameInput) els.makerNameInput.value = project.name;
    updateMakerPreview(false);
    updateMakerSelection();
    updateStudioGate();
    els.makerPatch.classList.remove("is-stamped");
    void els.makerPatch.offsetWidth;
    els.makerPatch.classList.add("is-stamped");
    const rect = els.makerPatch.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, [project.color, "#FFC83D", "#FFF7E7", "#25BFA6"], wasSaved ? 8 : 18);
    playSound(wasSaved ? "pop" : "finish");
    announce(tr(wasSaved ? "studioUpdatedAnnounce" : "studioSavedAnnounce"));
  }

  function saveCustomCreation() {
    if (!currentBook || !customState || !currentWorkshop || !workshopReady) return;
    const page = currentBook.pages[currentPage];
    if (!page) return;
    const wasSaved = pageProjectComplete(currentPage);
    let project = null;
    if (currentWorkshop.type === "paint") {
      project = {
        type: "paint",
        shape: currentWorkshop.shape,
        main: customState.main,
        accent: customState.accent,
        name: cleanPatchName(customState.name, patchDefaultTitle(currentPage))
      };
    } else if (currentWorkshop.type === "pack") {
      project = { type: "pack", items: customState.items.slice(), color: customState.color };
    } else if (currentWorkshop.type === "sequence") {
      project = { type: "sequence", order: currentWorkshop.order.slice(), color: customState.color, completed: true };
    } else if (currentWorkshop.type === "constellation") {
      project = {
        type: "constellation",
        stars: customState.stars.slice(),
        color: customState.color,
        name: cleanPatchName(customState.name, patchDefaultTitle(currentPage))
      };
    } else if (currentWorkshop.type === "grow") {
      project = {
        type: "grow",
        pot: customState.pot,
        leaf: customState.leaf,
        name: cleanPatchName(customState.name, patchDefaultTitle(currentPage)),
        waters: 3
      };
    }
    if (!project) return;
    savePageProject(currentPage, project);
    studioSaved = project;
    studioDirty = false;
    studioEditing = false;
    resetDeleteArm();
    workshopReady = true;
    updateStudioGate();
    const preview = els.customMaker.querySelector("[data-save-preview]");
    if (preview) {
      preview.classList.remove("is-stamped");
      void preview.offsetWidth;
      preview.classList.add("is-stamped");
      const rect = preview.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2, ["#FFC83D", "#FF6B57", "#25BFA6", "#FFF7E7"], wasSaved ? 8 : 18);
    }
    playSound(wasSaved ? "pop" : "finish");
    announce(tr(wasSaved ? "studioUpdatedAnnounce" : "studioSavedAnnounce"));
  }

  function keepStudio() {
    if (!currentBook || !workshopReady) return;
    if (!currentWorkshop || currentWorkshop.type === "patch") savePatchCreation();
    else saveCustomCreation();
  }

  function normalizeWorkshopColor(value, palette, fallback) {
    const found = palette.find(function (color) {
      return color.value.toLowerCase() === String(value || "").toLowerCase();
    });
    return found ? found.value : fallback;
  }

  function customColorMarkup(palette, selected) {
    return palette.map(function (color) {
      const label = tr(color.key);
      const active = color.value.toLowerCase() === String(selected).toLowerCase();
      return '<button class="maker-color-option' + (active ? " is-selected" : "") + '" type="button"' +
        ' data-color="' + color.value + '" style="--swatch:' + color.value + '"' +
        ' aria-pressed="' + String(active) + '" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '">' +
        '<span class="sr-only">' + escapeHtml(label) + "</span></button>";
    }).join("");
  }

  function bindCustomColors(root, selector, palette, selected, onChange) {
    const container = root.querySelector(selector);
    if (!container) return;
    container.innerHTML = customColorMarkup(palette, selected);
    container.querySelectorAll("[data-color]").forEach(function (button) {
      button.addEventListener("click", function () {
        const value = button.getAttribute("data-color");
        container.querySelectorAll("[data-color]").forEach(function (item) {
          const active = item === button;
          item.classList.toggle("is-selected", active);
          item.setAttribute("aria-pressed", String(active));
        });
        onChange(value);
      });
    });
  }

  function customNameFieldMarkup(value) {
    return '<label class="maker-name-field"><span>' + escapeHtml(tr("studioName")) + "</span>" +
      '<input data-workshop-name type="text" maxlength="24" autocomplete="off" spellcheck="false" value="' + escapeHtml(value) + '"></label>';
  }

  function bindCustomName(root, onChange) {
    const input = root.querySelector("[data-workshop-name]");
    if (!input) return;
    input.addEventListener("input", function () {
      onChange(input.value);
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        keepStudio();
      }
    });
  }

  function markCustomWorkshopDirty(ready, instruction) {
    studioDirty = true;
    workshopReady = ready;
    workshopInstruction = instruction;
    updateStudioGate();
  }

  function renderPaintWorkshop(page, pageIndex) {
    const shape = currentWorkshop.shape || "rocket";
    const saved = studioSaved && studioSaved.type === "paint" ? studioSaved : null;
    const main = normalizeWorkshopColor(saved && saved.main, PATCH_COLORS, PATCH_COLORS[0].value);
    const accent = normalizeWorkshopColor(saved && saved.accent, PATCH_COLORS, PATCH_COLORS[2].value);
    const name = cleanPatchName(saved && saved.name, patchDefaultTitle(pageIndex));
    const root = els.customMaker;
    customState = { main: main, accent: accent, name: name };
    workshopReady = true;
    workshopInstruction = tr("paintInstruction");
    studioDirty = false;
    root.innerHTML =
      '<div class="custom-workshop paint-workshop">' +
        '<div class="custom-preview-wrap">' +
          '<div class="paint-artboard" data-save-preview data-shape="' + shape + '"></div>' +
          '<p class="maker-preview-name" data-workshop-preview-name></p>' +
        "</div>" +
        '<div class="maker-controls">' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("paintMain")) + '</span><div class="maker-color-options" data-colors="paint-main"></div></div>' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("paintAccent")) + '</span><div class="maker-color-options" data-colors="paint-accent"></div></div>' +
          customNameFieldMarkup(name) +
        "</div>" +
      "</div>";

    function refresh(animate) {
      const art = root.querySelector(".paint-artboard");
      const previewName = root.querySelector("[data-workshop-preview-name]");
      if (art) art.innerHTML = paintShapeMarkup(shape, customState.main, customState.accent);
      if (previewName) previewName.textContent = cleanPatchName(customState.name, patchDefaultTitle(currentPage));
      if (animate && art) {
        art.classList.remove("is-refreshing");
        void art.offsetWidth;
        art.classList.add("is-refreshing");
      }
    }
    refreshCustomWorkshop = refresh;

    bindCustomColors(root, '[data-colors="paint-main"]', PATCH_COLORS, main, function (value) {
      customState.main = value;
      refresh(true);
      markCustomWorkshopDirty(true, tr("paintInstruction"));
    });
    bindCustomColors(root, '[data-colors="paint-accent"]', PATCH_COLORS, accent, function (value) {
      customState.accent = value;
      refresh(true);
      markCustomWorkshopDirty(true, tr("paintInstruction"));
    });
    bindCustomName(root, function (value) {
      customState.name = value;
      refresh(false);
      markCustomWorkshopDirty(true, tr("paintInstruction"));
    });
    refresh(false);
  }

  function paintShapeInner(shape, main, accent) {
    if (shape === "kite") {
      return '<path d="M90 12L145 62 90 126 35 62Z" fill="' + main + '" stroke="#26324B" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M90 13v112M36 62h108" fill="none" stroke="' + accent + '" stroke-width="3.5"/>' +
        '<path d="M90 126c-14 10 9 14-4 25" fill="none" stroke="#26324B" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M82 133l9 4-9 6M79 143l9 4-9 6" fill="' + accent + '" stroke="#26324B" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M145 62 165 98" fill="none" stroke="#26324B" stroke-width="2" stroke-linecap="round" opacity=".45"/>' +
        window.StoryArt.fiveStar(62, 45, 8, "#FFF7E7", "#26324B", 2);
    }
    if (shape === "sock") {
      return '<path d="M45 15h74v54c0 24 25 31 25 54 0 22-20 31-43 31-24 0-41-13-41-34V68" fill="' + main + '" stroke="#26324B" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M45 16h74v20H45Z" fill="' + accent + '" stroke="#26324B" stroke-width="3.5"/>' +
        '<path d="M51 54h60M55 74h56" fill="none" stroke="' + accent + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M70 139c10 4 22 2 31-5" fill="none" stroke="#26324B" stroke-width="3" stroke-linecap="round" opacity=".28"/>' +
        '<g fill="none" stroke="#6FA6D8" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M29 31l-6 9M26 72l-7 8M32 112l-6 8"/></g>';
    }
    return window.StoryArt.rocket(90, 150, 0.5, { body: main, fin: accent, nose: "#FFE0A6", face: true, flame: false });
  }

  function paintShapeMarkup(shape, main, accent) {
    const shapeClass = shape === "rocket" ? "paint-shape rocket-paint-shape" : "paint-shape";
    return '<svg class="' + shapeClass + '" viewBox="0 0 180 160" aria-hidden="true">' +
      paintShapeInner(shape, main, accent) +
    "</svg>";
  }

  function packItem(id) {
    return PACK_ITEMS.find(function (item) { return item.id === id; }) || null;
  }

  function renderPackWorkshop(page, pageIndex) {
    const saved = studioSaved && studioSaved.type === "pack" ? studioSaved : null;
    const savedItems = saved && Array.isArray(saved.items) ? saved.items.filter(function (id, index) {
      return Boolean(packItem(id)) && saved.items.indexOf(id) === index;
    }).slice(0, 3) : [];
    const color = normalizeWorkshopColor(saved && saved.color, PATCH_COLORS, PATCH_COLORS[2].value);
    const root = els.customMaker;
    customState = { items: savedItems, color: color };
    workshopReady = savedItems.length === 3;
    workshopInstruction = workshopReady ? tr("workshopReadyState") : fmt("packNeedItems", { count: 3 - savedItems.length });
    studioDirty = false;
    root.innerHTML =
      '<div class="custom-workshop pack-workshop">' +
        '<div class="custom-preview-wrap">' +
          '<div class="pack-preview" data-save-preview style="--pack-color:' + color + '"></div>' +
          '<p class="maker-preview-name" data-pack-count></p>' +
        "</div>" +
        '<div class="maker-controls">' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("packPickThree")) + '</span><div class="pack-items"></div></div>' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("packContainer")) + '</span><div class="maker-color-options" data-colors="pack-color"></div></div>' +
        "</div>" +
      "</div>";

    const itemsRoot = root.querySelector(".pack-items");
    itemsRoot.innerHTML = PACK_ITEMS.map(function (item) {
      const active = customState.items.indexOf(item.id) !== -1;
      return '<button class="pack-item-option' + (active ? " is-selected" : "") + '" type="button" data-pack-item="' + item.id + '"' +
        ' aria-pressed="' + String(active) + '">' +
        '<span class="pack-item-icon">' + window.StoryArt.doodle(item.doodle, item.color) + "</span>" +
        '<span class="pack-item-label">' + escapeHtml(tr(item.key)) + "</span>" +
        '<span class="pack-item-check" aria-hidden="true">' + (active ? '<svg class="icon"><use href="#icon-check"></use></svg>' : "") + "</span>" +
      "</button>";
    }).join("");

    function refresh(animate) {
      const preview = root.querySelector(".pack-preview");
      const count = root.querySelector("[data-pack-count]");
      if (preview) {
        preview.style.setProperty("--pack-color", customState.color);
        preview.innerHTML = '<div class="pack-box">' +
          '<span class="pack-box__rim"></span>' +
          '<div class="pack-box__slots">' +
            Array.from({ length: 3 }).map(function (unused, index) {
              const item = packItem(customState.items[index]);
              return '<span class="pack-slot' + (item ? " is-filled" : "") + '">' +
                (item ? window.StoryArt.doodle(item.doodle, item.color) : '<span class="pack-slot__plus">+</span>') +
              "</span>";
            }).join("") +
          "</div></div>";
        if (animate) {
          preview.classList.remove("is-refreshing");
          void preview.offsetWidth;
          preview.classList.add("is-refreshing");
        }
      }
      if (count) count.textContent = customState.items.length + " / 3";
      itemsRoot.querySelectorAll("[data-pack-item]").forEach(function (button) {
        const active = customState.items.indexOf(button.getAttribute("data-pack-item")) !== -1;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
        const check = button.querySelector(".pack-item-check");
        if (check) check.innerHTML = active ? '<svg class="icon"><use href="#icon-check"></use></svg>' : "";
      });
      workshopReady = customState.items.length === 3;
      workshopInstruction = workshopReady ? tr("workshopReadyState") : fmt("packNeedItems", { count: 3 - customState.items.length });
    }
    refreshCustomWorkshop = refresh;

    itemsRoot.querySelectorAll("[data-pack-item]").forEach(function (button) {
      button.addEventListener("click", function () {
        const id = button.getAttribute("data-pack-item");
        const index = customState.items.indexOf(id);
        if (index !== -1) customState.items.splice(index, 1);
        else if (customState.items.length < 3) customState.items.push(id);
        else return;
        playSound("pop");
        refresh(true);
        markCustomWorkshopDirty(workshopReady, workshopInstruction);
      });
    });
    bindCustomColors(root, '[data-colors="pack-color"]', PATCH_COLORS, color, function (value) {
      customState.color = value;
      refresh(true);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    refresh(false);
  }

  function sequenceCorrectOrder(page) {
    const source = Array.isArray(currentWorkshop.order) ? currentWorkshop.order : [0, 1, 2];
    const used = [];
    source.forEach(function (index) {
      if (index >= 0 && index < page.hotspots.length && used.indexOf(index) === -1) used.push(index);
    });
    for (let index = 0; index < page.hotspots.length && used.length < 3; index += 1) {
      if (used.indexOf(index) === -1) used.push(index);
    }
    return used.slice(0, 3);
  }

  function renderSequenceWorkshop(page, pageIndex) {
    const correct = sequenceCorrectOrder(page);
    const saved = studioSaved && studioSaved.type === "sequence" && studioSaved.completed ? studioSaved : null;
    const color = normalizeWorkshopColor(saved && saved.color, PATCH_COLORS, currentWorkshop.color || PATCH_COLORS[1].value);
    const root = els.customMaker;
    customState = { progress: saved && !studioEditing ? 3 : 0, color: color };
    workshopReady = customState.progress === 3;
    workshopInstruction = workshopReady ? tr("workshopReadyState") : tr("sequenceStart");
    studioDirty = false;
    const displayOrder = [correct[1], correct[2], correct[0]];

    function labelFor(index) {
      return hotspotField(currentBook, pageIndex, index, "label");
    }
    function doodleFor(index) {
      return page.hotspots[index].doodle;
    }

    root.innerHTML =
      '<div class="custom-workshop sequence-workshop">' +
        '<div class="sequence-steps" data-save-preview>' +
          correct.map(function (spotIndex, stepIndex) {
            return '<span class="sequence-step">' +
              '<span class="sequence-step__num">' + (stepIndex + 1) + "</span>" +
              '<span class="sequence-step__icon">' + window.StoryArt.doodle(doodleFor(spotIndex), page.hotspots[spotIndex].accent) + "</span>" +
              '<span class="sequence-step__label">' + escapeHtml(labelFor(spotIndex)) + "</span>" +
              '<span class="sequence-step__check" aria-hidden="true"><svg class="icon"><use href="#icon-check"></use></svg></span>' +
            "</span>";
          }).join("") +
          '<span class="sequence-progress"><span></span></span>' +
        "</div>" +
        '<div class="sequence-actions">' +
          displayOrder.map(function (spotIndex) {
            return '<button class="sequence-action" type="button" data-sequence-index="' + spotIndex + '">' +
              '<span class="sequence-action__icon">' + window.StoryArt.doodle(doodleFor(spotIndex), page.hotspots[spotIndex].accent) + "</span>" +
              '<span class="sequence-action__label">' + escapeHtml(labelFor(spotIndex)) + "</span>" +
              '<span class="sequence-action__check" aria-hidden="true"><svg class="icon"><use href="#icon-check"></use></svg></span>' +
            "</button>";
          }).join("") +
        "</div>" +
        '<div class="maker-field sequence-color-field"><span class="maker-label">' + escapeHtml(tr("sequenceTrail")) + '</span><div class="maker-color-options" data-colors="sequence-color"></div></div>' +
      "</div>";

    const stepsRoot = root.querySelector(".sequence-steps");
    const progressBar = root.querySelector(".sequence-progress > span");
    const actions = Array.prototype.slice.call(root.querySelectorAll("[data-sequence-index]"));

    function refresh(animate) {
      const progress = customState.progress;
      stepsRoot.querySelectorAll(".sequence-step").forEach(function (step, index) {
        step.classList.toggle("is-done", index < progress);
        step.classList.toggle("is-current", index === progress && progress < 3);
      });
      stepsRoot.style.setProperty("--sequence-color", customState.color);
      if (progressBar) progressBar.style.width = (progress / 3) * 100 + "%";
      actions.forEach(function (button) {
        const index = Number(button.getAttribute("data-sequence-index"));
        const done = correct.slice(0, progress).indexOf(index) !== -1;
        button.classList.toggle("is-done", done);
        button.disabled = progress === 3;
      });
      workshopReady = progress === 3;
      if (!studioDirty) {
        workshopInstruction = workshopReady ? tr("workshopReadyState") : tr("sequenceStart");
      }
      if (animate) {
        stepsRoot.classList.remove("is-bouncing");
        void stepsRoot.offsetWidth;
        stepsRoot.classList.add("is-bouncing");
      }
    }
    refreshCustomWorkshop = refresh;

    actions.forEach(function (button) {
      button.addEventListener("click", function () {
        if (customState.progress >= 3) return;
        const index = Number(button.getAttribute("data-sequence-index"));
        if (index === correct[customState.progress]) {
          customState.progress += 1;
          playSound(customState.progress === 3 ? "finish" : "pop");
          refresh(true);
          workshopInstruction = customState.progress === 3
            ? tr("workshopReadyState")
            : fmt("sequenceNext", { label: labelFor(correct[customState.progress]) });
          markCustomWorkshopDirty(workshopReady, workshopInstruction);
        } else {
          customState.progress = 0;
          playSound("wrong");
          const workshop = root.querySelector(".sequence-workshop");
          workshop.classList.remove("is-wrong");
          void workshop.offsetWidth;
          workshop.classList.add("is-wrong");
          window.setTimeout(function () {
            workshop.classList.remove("is-wrong");
          }, 430);
          refresh(false);
          workshopInstruction = tr("sequenceWrong");
          markCustomWorkshopDirty(false, workshopInstruction);
        }
      });
    });

    bindCustomColors(root, '[data-colors="sequence-color"]', PATCH_COLORS, color, function (value) {
      customState.color = value;
      refresh(false);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    refresh(false);
  }

  function renderConstellationWorkshop(page, pageIndex) {
    const saved = studioSaved && studioSaved.type === "constellation" ? studioSaved : null;
    const stars = saved && Array.isArray(saved.stars) ? saved.stars.filter(function (index, position) {
      return Number.isInteger(index) && index >= 0 && index < CONSTELLATION_STARS.length && saved.stars.indexOf(index) === position;
    }).slice(0, 8) : [];
    const color = normalizeWorkshopColor(saved && saved.color, STAR_COLORS, currentWorkshop.color || STAR_COLORS[0].value);
    const name = cleanPatchName(saved && saved.name, patchDefaultTitle(pageIndex));
    const root = els.customMaker;
    customState = { stars: stars, color: color, name: name };
    workshopReady = stars.length >= 3;
    workshopInstruction = workshopReady ? tr("workshopReadyState") : fmt("constellationNeed", { count: 3 - stars.length });
    studioDirty = false;

    root.innerHTML =
      '<div class="custom-workshop constellation-workshop">' +
        '<div class="constellation-map" data-save-preview>' +
          '<svg class="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>' +
          '<div class="constellation-star-layer"></div>' +
        "</div>" +
        '<p class="maker-preview-name constellation-name" data-constellation-name></p>' +
        '<div class="constellation-controls">' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("constellationStarColor")) + '</span><div class="maker-color-options" data-colors="constellation-color"></div></div>' +
          customNameFieldMarkup(name) +
          '<button class="sequence-reset" type="button" data-constellation-reset>' + escapeHtml(tr("constellationClear")) + "</button>" +
        "</div>" +
      "</div>";

    const starLayer = root.querySelector(".constellation-star-layer");
    const lineLayer = root.querySelector(".constellation-lines");
    starLayer.innerHTML = CONSTELLATION_STARS.map(function (star, index) {
      return '<button class="constellation-star" type="button" data-star="' + index + '"' +
        ' style="left:' + star.x + "%;top:" + star.y + '%"' +
        ' aria-label="' + escapeHtml(fmt("constellationStarAria", { number: index + 1 })) + '"' +
        ' aria-pressed="false"><span></span></button>';
    }).join("");

    function refresh(animate) {
      const selected = customState.stars;
      starLayer.querySelectorAll("[data-star]").forEach(function (button) {
        const index = Number(button.getAttribute("data-star"));
        const active = selected.indexOf(index) !== -1;
        button.classList.toggle("is-selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
      const lines = [];
      for (let index = 1; index < selected.length; index += 1) {
        const a = CONSTELLATION_STARS[selected[index - 1]];
        const b = CONSTELLATION_STARS[selected[index]];
        lines.push('<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + customState.color + '" stroke-width="1.4" stroke-linecap="round"/>');
      }
      lineLayer.innerHTML = lines.join("");
      root.querySelector(".constellation-map").style.setProperty("--line-color", customState.color);
      const nameNode = root.querySelector("[data-constellation-name]");
      if (nameNode) nameNode.textContent = cleanPatchName(customState.name, patchDefaultTitle(currentPage));
      workshopReady = selected.length >= 3;
      workshopInstruction = workshopReady ? tr("workshopReadyState") : fmt("constellationNeed", { count: 3 - selected.length });
      if (animate) {
        const map = root.querySelector(".constellation-map");
        map.classList.remove("is-refreshing");
        void map.offsetWidth;
        map.classList.add("is-refreshing");
      }
    }
    refreshCustomWorkshop = refresh;

    starLayer.querySelectorAll("[data-star]").forEach(function (button) {
      button.addEventListener("click", function () {
        const index = Number(button.getAttribute("data-star"));
        if (customState.stars.indexOf(index) !== -1 || customState.stars.length >= 8) return;
        customState.stars.push(index);
        playSound("pop");
        refresh(true);
        markCustomWorkshopDirty(workshopReady, workshopInstruction);
      });
    });
    bindCustomColors(root, '[data-colors="constellation-color"]', STAR_COLORS, color, function (value) {
      customState.color = value;
      refresh(true);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    bindCustomName(root, function (value) {
      customState.name = value;
      refresh(false);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    const reset = root.querySelector("[data-constellation-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        customState.stars = [];
        playSound("close");
        refresh(true);
        markCustomWorkshopDirty(false, fmt("constellationNeed", { count: 3 }));
      });
    }
    refresh(false);
  }

  function growPlantMarkup(waters, potColor, leafColor) {
    const stemHeight = 12 + waters * 20;
    let leaves = "";
    for (let index = 0; index < waters; index += 1) {
      const y = -18 - index * 19;
      const sway = index % 2 === 0 ? 1 : -1;
      leaves += '<path d="M0 ' + y + ' C' + (sway * 16) + ' ' + (y - 8) + ' ' + (sway * 30) + ' ' + (y + 2) + ' ' + (sway * 36) + ' ' + (y + 12) + ' C' + (sway * 20) + ' ' + (y + 17) + ' ' + (sway * 6) + ' ' + (y + 10) + ' 0 ' + y + 'Z" fill="' + leafColor + '" stroke="#26324B" stroke-width="3" stroke-linejoin="round"/>';
    }
    return '<svg class="grow-plant-svg" viewBox="0 0 180 160" aria-hidden="true">' +
      '<ellipse cx="90" cy="155" rx="42" ry="9" fill="#26324B" opacity=".14"/>' +
      '<g transform="translate(90 108)">' +
        '<path d="M0 0V-' + stemHeight + '" fill="none" stroke="#3B7B4E" stroke-width="5" stroke-linecap="round"/>' +
        leaves +
        (waters === 0 ? '<path d="M0 -4 C-8 -10 -10 -18 -4 -22 C3 -19 4 -12 0 -4Z" fill="' + leafColor + '" stroke="#26324B" stroke-width="2.5"/>' : "") +
        '<path d="M-36 0H36L27 46H-27Z" fill="' + potColor + '" stroke="#26324B" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M-41 -5H41V5H-41Z" fill="' + potColor + '" stroke="#26324B" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M-27 9H27" fill="none" stroke="#FFF7E7" stroke-width="3" stroke-linecap="round" opacity=".65"/>' +
      "</g></svg>";
  }

  function renderGrowWorkshop(page, pageIndex) {
    const saved = studioSaved && studioSaved.type === "grow" ? studioSaved : null;
    const pot = normalizeWorkshopColor(saved && saved.pot, PATCH_COLORS, PATCH_COLORS[1].value);
    const leaf = normalizeWorkshopColor(saved && saved.leaf, LEAF_COLORS, LEAF_COLORS[0].value);
    const name = cleanPatchName(saved && saved.name, patchDefaultTitle(pageIndex));
    const root = els.customMaker;
    customState = { pot: pot, leaf: leaf, name: name, waters: saved ? 3 : 0 };
    workshopReady = customState.waters === 3;
    workshopInstruction = workshopReady ? tr("workshopReadyState") : fmt("growNeedWaters", { count: 3 });
    studioDirty = false;

    root.innerHTML =
      '<div class="custom-workshop grow-workshop">' +
        '<div class="custom-preview-wrap">' +
          '<div class="grow-preview" data-save-preview></div>' +
          '<p class="maker-preview-name" data-grow-name></p>' +
        "</div>" +
        '<div class="maker-controls">' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("growPotColor")) + '</span><div class="maker-color-options" data-colors="grow-pot"></div></div>' +
          '<div class="maker-field"><span class="maker-label">' + escapeHtml(tr("growLeafColor")) + '</span><div class="maker-color-options" data-colors="grow-leaf"></div></div>' +
          customNameFieldMarkup(name) +
          '<div class="grow-actions">' +
            '<button class="grow-water" type="button" data-grow-water><svg class="icon" aria-hidden="true"><use href="#icon-drop"></use></svg><span>' + escapeHtml(tr("growWater")) + "</span></button>" +
            '<span class="grow-count" data-grow-count></span>' +
          "</div>" +
        "</div>" +
      "</div>";

    function refresh(animate) {
      const preview = root.querySelector(".grow-preview");
      preview.innerHTML = growPlantMarkup(customState.waters, customState.pot, customState.leaf);
      const nameNode = root.querySelector("[data-grow-name]");
      if (nameNode) nameNode.textContent = cleanPatchName(customState.name, patchDefaultTitle(currentPage));
      const count = root.querySelector("[data-grow-count]");
      if (count) count.textContent = customState.waters + " / 3";
      const water = root.querySelector("[data-grow-water]");
      if (water) water.disabled = customState.waters >= 3;
      workshopReady = customState.waters >= 3;
      workshopInstruction = workshopReady
        ? tr("workshopReadyState")
        : fmt("growNeedWaters", { count: 3 - customState.waters });
      if (animate) {
        preview.classList.remove("is-refreshing");
        void preview.offsetWidth;
        preview.classList.add("is-refreshing");
      }
    }
    refreshCustomWorkshop = refresh;

    const water = root.querySelector("[data-grow-water]");
    if (water) {
      water.addEventListener("click", function () {
        if (customState.waters >= 3) return;
        customState.waters += 1;
        playSound("pop");
        refresh(true);
        markCustomWorkshopDirty(workshopReady, workshopInstruction);
      });
    }
    bindCustomColors(root, '[data-colors="grow-pot"]', PATCH_COLORS, pot, function (value) {
      customState.pot = value;
      refresh(true);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    bindCustomColors(root, '[data-colors="grow-leaf"]', LEAF_COLORS, leaf, function (value) {
      customState.leaf = value;
      refresh(true);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    bindCustomName(root, function (value) {
      customState.name = value;
      refresh(false);
      markCustomWorkshopDirty(workshopReady, workshopInstruction);
    });
    refresh(false);
  }

  function renderCustomWorkshop(page, pageIndex) {
    if (!currentWorkshop) return;
    if (currentWorkshop.type === "paint") renderPaintWorkshop(page, pageIndex);
    else if (currentWorkshop.type === "pack") renderPackWorkshop(page, pageIndex);
    else if (currentWorkshop.type === "sequence") renderSequenceWorkshop(page, pageIndex);
    else if (currentWorkshop.type === "constellation") renderConstellationWorkshop(page, pageIndex);
    else if (currentWorkshop.type === "grow") renderGrowWorkshop(page, pageIndex);
    else {
      els.patchMaker.hidden = false;
      els.customMaker.hidden = true;
    }
    updateStudioGate();
  }

  function clearHint() {
    if (hintTimer) {
      window.clearTimeout(hintTimer);
      hintTimer = null;
    }
    if (!els.hotspots) return;
    els.hotspots.querySelectorAll(".hotspot.is-hinting").forEach(function (hotspot) {
      hotspot.classList.remove("is-hinting");
    });
    if (els.activityHintBtn) els.activityHintBtn.classList.remove("is-active");
  }

  function showHint() {
    if (!currentBook) return;
    const page = currentBook.pages[currentPage];
    if (!page) return;
    const targetIndex = page.hotspots.findIndex(function (hotspot, hotspotIndex) {
      return !spotFound(currentPage, hotspotIndex);
    });
    if (targetIndex < 0) {
      updateActivityUI(false);
      return;
    }
    clearHint();
    const target = els.hotspots.querySelector('[data-index="' + targetIndex + '"]');
    if (!target) return;
    target.classList.add("is-hinting");
    if (els.activityHintBtn) els.activityHintBtn.classList.add("is-active");
    if (window.innerWidth <= 900 || window.innerHeight < 620) {
      const rect = els.pageArtFrame.getBoundingClientRect();
      if (rect.top < 70 || rect.bottom > window.innerHeight - 70) {
        els.pageArtFrame.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
      }
    }
    const label = hotspotField(currentBook, currentPage, targetIndex, "label");
    els.activityState.textContent = fmt("activityHintState", { label: label });
    announce(fmt("activityHintAnnounce", { label: label }));
    playSound("pop");
    hintTimer = window.setTimeout(function () {
      hintTimer = null;
      clearHint();
      updateActivityUI(false);
    }, 2800);
  }

  function nudgeActivity() {
    if (!currentBook || !els.pageActivity) return;
    setActivityTab("make");
    const rect = els.pageActivity.getBoundingClientRect();
    if (rect.top < 70 || rect.bottom > window.innerHeight - 70) {
      els.pageActivity.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "center" });
    }
    els.pageActivity.classList.remove("needs-attention");
    void els.pageActivity.offsetWidth;
    els.pageActivity.classList.add("needs-attention");
    const message = tr("studioLocked");
    els.makerState.textContent = message;
    announce(message);
    showToast(message);
    playSound("pop");
    window.setTimeout(function () {
      if (!currentBook) return;
      els.pageActivity.classList.remove("needs-attention");
      updateStudioGate();
    }, 1400);
  }

  function updateRocketNote() {
    if (!els.yourRocketNote) return;
    const creator = window.StoryCreator;
    const design = creator ? creator.getDesign() : null;
    const show = Boolean(design && currentBook && currentBook.id === "johnny");
    els.yourRocketNote.hidden = !show;
    if (!show) return;
    els.yourRocketLabel.textContent = fmt("yourRocketNote", {
      name: design.name,
      cargo: creator.cargoLabel(design.cargo)
    });
    els.editRocketBtn.setAttribute("aria-label", tr("editRocket") + ": " + design.name);
  }

  function refreshCreationUI() {
    const hasDesign = Boolean(window.StoryCreator && window.StoryCreator.hasDesign());
    const label = tr(hasDesign ? "editRocket" : "buildRocket");
    if (els.buildRocketLabel) els.buildRocketLabel.textContent = label;
    if (els.buildRocketBtn) els.buildRocketBtn.setAttribute("aria-label", label);
  }

  function openRocketCreator(options) {
    if (!window.StoryCreator) return;
    const settings = options || {};
    stopSpeech();
    closeTiny({ restoreFocus: false, silent: true });
    document.querySelectorAll(".toast").forEach(function (toast) {
      toast.remove();
    });
    playSound("pop");
    window.StoryCreator.open({
      context: settings.context === "edit" ? "edit" : "read",
      afterSave: function (design) {
        refreshCreationUI();
        renderShelf();
        if (currentBook) renderPage(currentPage, "none");
        playSound("found");
        if (typeof settings.afterSave === "function") settings.afterSave(design);
      }
    });
  }

  function nextPage() {
    if (!currentBook) return;
    if (!pageProjectComplete(currentPage)) {
      nudgeActivity();
      return;
    }
    if (currentPage >= currentBook.pages.length - 1) {
      finishBook();
      return;
    }
    renderPage(currentPage + 1, "next");
    playSound("page");
    resetReaderScroll();
  }

  function previousPage() {
    if (!currentBook || currentPage === 0) return;
    renderPage(currentPage - 1, "prev");
    playSound("page");
    resetReaderScroll();
  }

  function finishBook() {
    if (!currentBook) return;
    if (!pageProjectComplete(currentPage)) {
      nudgeActivity();
      return;
    }
    const book = currentBook;
    const count = bookFoundCount(book);
    const total = totalSpots(book);
    const title = bookField(book, "title");
    const patches = bookProjectCount(book);
    const pageCount = book.pages.length;
    const message = fmt("finishProjectsToast", {
      patches: patches,
      pages: pageCount,
      clues: count,
      total: total,
      title: title
    });

    playSound("finish");
    burst(window.innerWidth / 2, window.innerHeight * 0.34, ["#FFC83D", "#FF6B57", "#25BFA6", "#FFF7E7", "#FF8FB1"], 24);
    closeReader();
    announce(message);
    window.setTimeout(function () {
      showToast(message);
    }, 200);
  }

  function openTiny(hotspot, trigger, pageIndex, hotspotIndex) {
    if (!currentBook || !hotspot) return;
    stopSpeech();
    clearHint();
    const wasFound = spotFound(pageIndex, hotspotIndex);
    if (!wasFound) {
      markSpotFound(pageIndex, hotspotIndex);
      updateFoundUI();
      trigger.classList.add("is-found");
    }
    const pageCompleteNow = pageActivityComplete(pageIndex);
    updateActivityUI(!wasFound && pageCompleteNow);
    playSound(!wasFound ? (pageCompleteNow ? "finish" : "found") : "pop");

    const accent = hotspot.accent || currentBook.accent;
    const spotLabel = hotspotField(currentBook, pageIndex, hotspotIndex, "label");
    const spotTitle = hotspotField(currentBook, pageIndex, hotspotIndex, "title");
    const spotText = hotspotField(currentBook, pageIndex, hotspotIndex, "text");
    const page = currentBook.pages[pageIndex];
    const total = page.hotspots.length;
    const foundCount = pageFoundCount(pageIndex);
    const completeNow = foundCount === total;
    els.tinyDoodle.innerHTML = window.StoryArt.doodle(hotspot.doodle, accent);
    els.tinyPage.style.setProperty("--tiny-accent", accent);
    els.tinyKicker.textContent = fmt("tinyKicker", { label: spotLabel });
    els.tinyTitle.textContent = spotTitle;
    els.tinyText.textContent = spotText;
    els.tinyProgress.textContent = completeNow
      ? fmt("tinyProgressComplete", { total: total })
      : fmt("tinyProgress", { found: foundCount, total: total });
    els.tinyProgress.classList.toggle("is-complete", completeNow);

    activeTinyTrigger = trigger;
    activeTinyIndex = hotspotIndex;
    isTinyOpen = true;
    els.tinyBackdrop.hidden = false;
    els.tinyPage.hidden = false;
    els.tinyPage.style.visibility = "hidden";

    if (window.innerWidth < 900 || window.innerHeight < 620) {
      els.tinyPage.classList.add("is-centered");
      els.tinyPage.style.left = "";
      els.tinyPage.style.top = "";
    } else {
      els.tinyPage.classList.remove("is-centered");
      positionTinyPage(trigger);
    }
    els.tinyPage.style.visibility = "";

    const rect = trigger.getBoundingClientRect();
    burst(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
      [accent, "#FFC83D", "#FFF7E7", "#FF8FB1"],
      wasFound ? 5 : 10
    );

    announce(spotTitle + ". " + spotText);
    window.requestAnimationFrame(function () {
      els.tinyClose.focus({ preventScroll: true });
    });
  }

  function positionTinyPage(trigger) {
    const rect = trigger.getBoundingClientRect();
    const cardRect = els.tinyPage.getBoundingClientRect();
    const margin = 16;
    const gap = 18;
    let left = rect.right + gap;
    let top = rect.top + rect.height / 2 - cardRect.height * 0.36;

    if (left + cardRect.width > window.innerWidth - margin) {
      left = rect.left - gap - cardRect.width;
    }
    if (left < margin) {
      left = rect.left + rect.width / 2 - cardRect.width / 2;
    }
    left = Math.max(margin, Math.min(left, window.innerWidth - cardRect.width - margin));
    top = Math.max(margin, Math.min(top, window.innerHeight - cardRect.height - margin));

    els.tinyPage.style.left = left + "px";
    els.tinyPage.style.top = top + "px";

    const originX = Math.max(12, Math.min(cardRect.width - 12, rect.left + rect.width / 2 - left));
    const originY = Math.max(12, Math.min(cardRect.height - 12, rect.top + rect.height / 2 - top));
    els.tinyPage.style.transformOrigin = originX + "px " + originY + "px";
  }

  function closeTiny(options) {
    if (!isTinyOpen) return;
    const settings = options || {};
    const trigger = activeTinyTrigger;
    isTinyOpen = false;
    activeTinyTrigger = null;
    activeTinyIndex = -1;
    els.tinyBackdrop.hidden = true;
    els.tinyPage.hidden = true;
    els.tinyPage.classList.remove("is-centered");
    els.tinyPage.style.left = "";
    els.tinyPage.style.top = "";
    els.tinyPage.style.transformOrigin = "";
    els.tinyPage.style.visibility = "";

    if (!settings.silent) playSound("close");
    if (settings.restoreFocus !== false && trigger && trigger.isConnected) {
      trigger.focus({ preventScroll: true });
    }
  }

  function updateSoundUI() {
    if (!els.soundToggle) return;
    els.soundToggle.classList.toggle("is-muted", !soundEnabled);
    els.soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    const soundLabel = soundEnabled ? tr("soundOffAria") : tr("soundOnAria");
    els.soundToggle.setAttribute("aria-label", soundLabel);
    els.soundToggle.title = soundLabel;
    const use = els.soundToggle.querySelector("use");
    if (use) use.setAttribute("href", soundEnabled ? "#icon-music" : "#icon-music-off");
  }

  function updateReadUI() {
    if (!els.readAloud) return;
    els.readAloud.classList.toggle("is-active", readSpeaking);
    els.readAloud.setAttribute("aria-pressed", String(readSpeaking));
    const readLabel = readSpeaking ? tr("stopReadAria") : tr("readAria");
    els.readAloud.setAttribute("aria-label", readLabel);
    els.readAloud.title = readLabel;
    const label = els.readAloud.querySelector(".reader-action-label");
    if (label) label.textContent = readSpeaking ? tr("stopReading") : tr("readToMe");
  }

  function speakPage() {
    if (!canSpeak || !currentBook) return;
    if (readSpeaking) {
      stopSpeech();
      return;
    }
    const page = currentBook.pages[currentPage];
    if (!page) return;

    window.speechSynthesis.cancel();
    speechToken += 1;
    const token = speechToken;
    const pageTitle = pageField(currentBook, currentPage, "title");
    const pageText = pageField(currentBook, currentPage, "text");
    const utterance = new SpeechSynthesisUtterance(pageTitle + ". " + pageText);
    utterance.lang = lang === "zh" ? "zh-CN" : "en-US";
    utterance.rate = 0.9;
    utterance.pitch = 1.08;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const matchingVoice = voices.find(function (voice) {
      return (voice.lang || "").toLowerCase().indexOf(lang === "zh" ? "zh" : "en") === 0;
    });
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.onend = function () {
      if (token !== speechToken) return;
      readSpeaking = false;
      updateReadUI();
    };
    utterance.onerror = function () {
      if (token !== speechToken) return;
      readSpeaking = false;
      updateReadUI();
    };
    readSpeaking = true;
    updateReadUI();
    window.speechSynthesis.speak(utterance);
  }

  function stopSpeech() {
    if (!canSpeak) return;
    speechToken += 1;
    window.speechSynthesis.cancel();
    if (readSpeaking) {
      readSpeaking = false;
      updateReadUI();
    }
  }

  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return null;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (error) {
      return null;
    }
  }

  function tone(from, to, duration, type, volume, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime + (delay || 0);
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = type || "sine";
    oscillator.frequency.setValueAtTime(from, start);
    if (to) oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, to), start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.035, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function noiseSweep(duration, from, to, volume, delay) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const start = ctx.currentTime + (delay || 0);
    const length = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(from, start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(60, to), start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.022, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(start);
    source.stop(start + duration + 0.03);
  }

  function playSound(name) {
    if (!soundEnabled) return;
    if (name === "open") {
      noiseSweep(0.42, 900, 180, 0.02);
      tone(320, 620, 0.22, "sine", 0.03, 0.04);
    } else if (name === "page") {
      noiseSweep(0.26, 680, 240, 0.016);
      tone(420, 520, 0.12, "triangle", 0.018, 0.02);
    } else if (name === "pop") {
      tone(520, 780, 0.11, "triangle", 0.035);
    } else if (name === "close") {
      tone(500, 320, 0.12, "sine", 0.025);
    } else if (name === "found") {
      tone(660, 760, 0.1, "triangle", 0.03);
      tone(880, 980, 0.12, "triangle", 0.028, 0.08);
      tone(1108, 1200, 0.14, "sine", 0.024, 0.16);
    } else if (name === "wrong") {
      tone(240, 150, 0.16, "square", 0.025);
      tone(170, 110, 0.18, "triangle", 0.022, 0.07);
    } else if (name === "finish") {
      tone(523, 523, 0.14, "triangle", 0.03);
      tone(659, 659, 0.14, "triangle", 0.03, 0.11);
      tone(784, 784, 0.14, "triangle", 0.03, 0.22);
      tone(1046, 1046, 0.26, "sine", 0.028, 0.33);
    }
  }

  function burst(x, y, colors, count) {
    if (reducedMotion() || !els.fxLayer) return;
    const palette = colors && colors.length ? colors : ["#FFC83D", "#FF6B57", "#25BFA6"];
    const numberOfStars = count || 8;
    for (let i = 0; i < numberOfStars; i += 1) {
      const star = document.createElement("span");
      const angle = Math.random() * Math.PI * 2;
      const distance = 34 + Math.random() * 92;
      const delay = Math.random() * 70;
      star.className = "fx-star";
      star.style.left = x + "px";
      star.style.top = y + "px";
      star.style.setProperty("--dx", Math.cos(angle) * distance + "px");
      star.style.setProperty("--dy", Math.sin(angle) * distance + "px");
      star.style.setProperty("--rot", Math.round(Math.random() * 260 - 130) + "deg");
      star.style.setProperty("--size", 6 + Math.random() * 9 + "px");
      star.style.setProperty("--color", palette[i % palette.length]);
      star.style.animationDelay = delay + "ms";
      els.fxLayer.appendChild(star);
      window.setTimeout(function () {
        star.remove();
      }, 900 + delay);
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = '<span class="toast-icon" aria-hidden="true"><svg class="icon"><use href="#icon-star"></use></svg></span>' +
      '<p class="toast-message"></p>' +
      '<button class="toast-close" type="button" aria-label="' + escapeHtml(tr("closeMessageAria")) + '"><svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg></button>';
    toast.querySelector(".toast-message").textContent = message;
    document.body.appendChild(toast);

    window.requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });

    let removeTimer = window.setTimeout(removeToast, 5200);
    function removeToast() {
      window.clearTimeout(removeTimer);
      toast.classList.remove("is-visible");
      window.setTimeout(function () {
        toast.remove();
      }, 260);
    }
    toast.querySelector(".toast-close").addEventListener("click", removeToast);
  }

  function handleBookGridClick(event) {
    const button = event.target.closest(".book-card");
    if (!button) return;
    const bookId = button.getAttribute("data-book-id");
    const book = books.find(function (item) {
      return item.id === bookId;
    });
    if (!book) return;
    if (book.id === "johnny" && window.StoryCreator && !window.StoryCreator.hasDesign()) {
      openRocketCreator({
        context: "read",
        afterSave: function () {
          openBook(book);
        }
      });
      return;
    }
    openBook(book);
  }

  function handleBuildRocket() {
    const johnny = books.find(function (book) { return book.id === "johnny"; });
    if (!johnny) return;
    const hasDesign = window.StoryCreator.hasDesign();
    openRocketCreator({
      context: hasDesign ? "edit" : "read",
      afterSave: hasDesign ? null : function () {
        openBook(johnny);
      }
    });
  }

  function handleEditRocket() {
    openRocketCreator({ context: "edit" });
  }

  function handleTinyKeyboard(event) {
    if (!isTinyOpen) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeTiny();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(els.tinyPage.querySelectorAll("button:not([disabled])"));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function handleLanguageClick(event) {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    setLanguage(button.getAttribute("data-lang"));
  }

  function handleGlobalKeyboard(event) {
    if (window.StoryCreator && window.StoryCreator.isOpen()) return;
    if (isTinyOpen) {
      handleTinyKeyboard(event);
      return;
    }
    if (els.readerView.hidden) return;
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    const targetTag = target && target.tagName ? target.tagName.toLowerCase() : "";
    if (targetTag === "input" || targetTag === "textarea" || (target && target.isContentEditable)) return;
    if (target && target.closest && target.closest(".page-activity")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextPage();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousPage();
    }
  }

  function handleSwipeStart(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button, a")) return;
    swipeStart = { x: event.clientX, y: event.clientY };
  }

  function handleSwipeEnd(event) {
    if (!swipeStart) return;
    const deltaX = event.clientX - swipeStart.x;
    const deltaY = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    if (deltaX < 0) nextPage();
    else previousPage();
  }

  function init() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    applyStaticTranslations();
    updateDocumentMeta();
    updateLanguageControls();
    renderShelf();
    refreshCreationUI();
    updateSoundUI();
    updateReadUI();

    if (!canSpeak) {
      els.readAloud.hidden = true;
    }

    document.addEventListener("click", handleLanguageClick);
    els.bookGrid.addEventListener("click", handleBookGridClick);
    els.buildRocketBtn.addEventListener("click", handleBuildRocket);
    els.editRocketBtn.addEventListener("click", handleEditRocket);
    els.backToShelf.addEventListener("click", closeReader);
    els.readAloud.addEventListener("click", speakPage);
    els.soundToggle.addEventListener("click", function () {
      soundEnabled = !soundEnabled;
      saveSound();
      updateSoundUI();
      if (soundEnabled) {
        playSound("pop");
        announce(tr("soundOnAnnounce"));
      } else {
        announce(tr("soundOffAnnounce"));
      }
    });
    els.prevBtn.addEventListener("click", previousPage);
    els.nextBtn.addEventListener("click", function () {
      if (!currentBook) return;
      if (currentPage >= currentBook.pages.length - 1) finishBook();
      else nextPage();
    });
    els.activityHintBtn.addEventListener("click", showHint);
    els.makeTab.addEventListener("click", function () { setActivityTab("make"); });
    els.findTab.addEventListener("click", function () { setActivityTab("find"); });
    els.makeTab.parentElement.addEventListener("keydown", function (event) {
      const tabs = [els.makeTab, els.findTab];
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      let next = current;
      if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      event.stopPropagation();
      setActivityTab(next === 0 ? "make" : "find", true);
    });
    els.makerIconOptions.addEventListener("click", function (event) {
      const button = event.target.closest("[data-maker-icon]");
      if (!button || !studioDraft) return;
      studioDraft.icon = Number(button.getAttribute("data-maker-icon"));
      markStudioDirty();
    });
    els.makerColorOptions.addEventListener("click", function (event) {
      const button = event.target.closest("[data-maker-color]");
      if (!button || !studioDraft) return;
      studioDraft.color = button.getAttribute("data-maker-color");
      markStudioDirty();
    });
    els.makerPatternOptions.addEventListener("click", function (event) {
      const button = event.target.closest("[data-maker-pattern]");
      if (!button || !studioDraft) return;
      studioDraft.pattern = button.getAttribute("data-maker-pattern");
      markStudioDirty();
    });
    els.makerNameInput.addEventListener("input", function () {
      if (!studioDraft) return;
      studioDraft.name = els.makerNameInput.value;
      studioDirty = true;
      updateMakerPreview(false);
      updateStudioGate();
    });
    els.makerNameInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        keepStudio();
      }
    });
    els.makerSaveBtn.addEventListener("click", keepStudio);
    if (els.makerEditBtn) els.makerEditBtn.addEventListener("click", beginStudioEdit);
    if (els.makerDeleteBtn) els.makerDeleteBtn.addEventListener("click", deleteStudioCreation);
    els.tinyBackdrop.addEventListener("click", function () {
      closeTiny();
    });
    els.tinyClose.addEventListener("click", function () {
      closeTiny();
    });
    els.tinyDone.addEventListener("click", function () {
      closeTiny();
    });
    document.addEventListener("keydown", handleGlobalKeyboard);
    els.bookPage.addEventListener("pointerdown", handleSwipeStart);
    els.bookPage.addEventListener("pointerup", handleSwipeEnd);
    els.bookPage.addEventListener("pointercancel", function () {
      swipeStart = null;
    });
    window.addEventListener("resize", function () {
      if (isTinyOpen && activeTinyTrigger) {
        if (window.innerWidth < 900 || window.innerHeight < 620) {
          els.tinyPage.classList.add("is-centered");
          els.tinyPage.style.left = "";
          els.tinyPage.style.top = "";
        } else {
          els.tinyPage.classList.remove("is-centered");
          positionTinyPage(activeTinyTrigger);
        }
      }
    });
    window.addEventListener("beforeunload", function () {
      if (canSpeak) window.speechSynthesis.cancel();
    });
  }

  init();
})();
