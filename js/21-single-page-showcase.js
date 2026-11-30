(function () {
  "use strict";

  var LANG = (document.documentElement.lang || "pl").slice(0, 2).toLowerCase();
  if (!["pl", "en", "de"].includes(LANG)) LANG = "pl";

  var T = {
    pl: {
      navMenu:"Menu", navClose:"Zamknij menu", navAria:"Nawigacja główna", navHome:"Dom", navPhotos:"Zdjęcia", navPlans:"Rzuty", navSpec:"Specyfikacja", navLocation:"Lokalizacja", navConcepts:"Koncepcje", navContact:"Kontakt",
      introKicker:"GÓRNA 22A · SZKLARSKA PORĘBA",
      introTitle:"Dom w Karkonoszach. Przestrzeń, prywatność i widok na góry.",
      introItems:["5 sypialni i 3 kondygnacje","Basen, sauna i pokój gier","Salon z kominkiem, kuchnia i taras","Pompa ciepła, ogrzewanie podłogowe i garaż"],
      galleryKicker:"GALERIA · JEDNA STRONA", galleryTitle:"Zobacz całą nieruchomość", galleryLead:"Wszystkie fotografie w jednym miejscu. Przewijaj stronę, aby obejrzeć dom, wnętrza i detale.", property:"Dom i otoczenie",
      photos:"zdjęć", photo:"Zdjęcie", viewPhoto:"Otwórz zdjęcie", close:"Zamknij", previous:"Poprzednie zdjęcie", next:"Następne zdjęcie",
      plansKicker:"DOKUMENTACJA", plansTitle:"Rzuty kondygnacji", plansLead:"Trzy poziomy domu przedstawione w jednym miejscu.", openPlan:"Powiększ rzut", downloadPlans:"Pobierz komplet rzutów (PDF)",
      locationKicker:"POŁOŻENIE", locationTitle:"Szklarska Poręba · Górna 22A", locationLead:"Zobacz położenie nieruchomości i działkę w oficjalnym Geoportalu.", geoportal:"Otwórz działkę w Geoportalu", maps:"Otwórz w Google Maps", mapNote:"Grafika poglądowa działki — szczegółowy przebieg granic należy sprawdzić w Geoportalu.",
      specKicker:"INFORMACJE O NIERUCHOMOŚCI", specTitle:"Najważniejsze informacje",
      specGroups:[
        {title:"Układ i przestrzeń",items:["5 sypialni","3 kondygnacje","Garaż jednostanowiskowy","Salon z kuchnią i tarasem"]},
        {title:"Rekreacja",items:["Basen i sauna","Pokój gier","Mini bar z kominkiem","Ganek i ogród"]},
        {title:"Ogrzewanie i instalacje",items:["Ogrzewanie podłogowe","Pompa ciepła","Indukcyjny kocioł Pereko","System monitoringu i alarmowy","Rolety zewnętrzne","Automatyczna brama wjazdowa i garażowa"]}
      ],
      conceptsKicker:"MOŻLIWE KIERUNKI ROZWOJU", conceptsTitle:"Od istniejącej nieruchomości do wizji", conceptsLead:"Przewijaj, aby zobaczyć, jak prawdziwe zdjęcia przechodzą w przykładowe wizje koncepcyjne. Wizualizacje nie są zatwierdzonymi projektami.",
      existing:"Stan obecny", concept:"Wizja koncepcyjna", resort:"Resort butikowy", retreat:"Prywatna strefa wypoczynku", boutique:"Boutique hospitality",
      topFormTitle:"Zapytaj o nieruchomość", topFormButton:"Wyślij zapytanie", topFormNote:"Odezwiemy się, aby przekazać szczegóły i umówić prezentację.", topFormExpand:"Wypełnij", topFormCollapse:"Zwiń", topFormClose:"Zamknij okno kontaktowe", topFormReopen:"Zapytaj"
    },
    en: {
      navMenu:"Menu", navClose:"Close menu", navAria:"Main navigation", navHome:"Home", navPhotos:"Photos", navPlans:"Plans", navSpec:"Details", navLocation:"Location", navConcepts:"Concepts", navContact:"Contact",
      introKicker:"GÓRNA 22A · SZKLARSKA PORĘBA",
      introTitle:"A mountain home. Space, privacy and views of the Karkonosze.",
      introItems:["5 bedrooms and 3 levels","Swimming pool, sauna and games room","Living room with fireplace, kitchen and terrace","Heat pump, underfloor heating and garage"],
      galleryKicker:"GALLERY · ONE PAGE", galleryTitle:"Explore the entire property", galleryLead:"All photographs in one place. Scroll to explore the house, interiors and details.", property:"House and surroundings",
      photos:"photos", photo:"Photo", viewPhoto:"Open photo", close:"Close", previous:"Previous photo", next:"Next photo",
      plansKicker:"DOCUMENTATION", plansTitle:"Floor plans", plansLead:"All three levels of the house in one place.", openPlan:"View floor plan", downloadPlans:"Download all floor plans (PDF)",
      locationKicker:"LOCATION", locationTitle:"Szklarska Poręba · Górna 22A", locationLead:"View the property location and plot in the official land registry map.", geoportal:"Open plot in Geoportal", maps:"Open in Google Maps", mapNote:"Illustrative plot graphic — verify the exact boundaries in Geoportal.",
      specKicker:"PROPERTY INFORMATION", specTitle:"Key details",
      specGroups:[
        {title:"Layout and space",items:["5 bedrooms","3 levels","Single-car garage","Living room with kitchen and terrace"]},
        {title:"Leisure",items:["Swimming pool and sauna","Games room","Mini bar with fireplace","Veranda and garden"]},
        {title:"Heating and systems",items:["Underfloor heating","Heat pump","Pereko induction boiler","CCTV and alarm system","External roller shutters","Automatic entrance and garage gates"]}
      ],
      conceptsKicker:"POSSIBLE DIRECTIONS FOR DEVELOPMENT", conceptsTitle:"From the existing property to a vision", conceptsLead:"Scroll to see real photographs transition into illustrative concept visions. These visualizations are not approved designs.",
      existing:"Existing property", concept:"Concept vision", resort:"Boutique resort", retreat:"Private retreat", boutique:"Boutique hospitality",
      topFormTitle:"Enquire about the property", topFormButton:"Send enquiry", topFormNote:"We will get back to you with more details and to arrange a viewing.", topFormExpand:"Open form", topFormCollapse:"Minimise", topFormClose:"Close contact window", topFormReopen:"Enquire"
    },
    de: {
      navMenu:"Menü", navClose:"Menü schließen", navAria:"Hauptnavigation", navHome:"Haus", navPhotos:"Fotos", navPlans:"Grundrisse", navSpec:"Details", navLocation:"Lage", navConcepts:"Konzepte", navContact:"Kontakt",
      introKicker:"GÓRNA 22A · SZKLARSKA PORĘBA",
      introTitle:"Ein Haus im Riesengebirge. Raum, Privatsphäre und Bergblick.",
      introItems:["5 Schlafzimmer und 3 Etagen","Pool, Sauna und Spielzimmer","Wohnzimmer mit Kamin, Küche und Terrasse","Wärmepumpe, Fußbodenheizung und Garage"],
      galleryKicker:"GALERIE · EINE SEITE", galleryTitle:"Entdecken Sie die gesamte Immobilie", galleryLead:"Alle Fotos an einem Ort. Scrollen Sie durch das Haus, die Innenräume und Details.", property:"Haus und Umgebung",
      photos:"Fotos", photo:"Foto", viewPhoto:"Foto öffnen", close:"Schließen", previous:"Vorheriges Foto", next:"Nächstes Foto",
      plansKicker:"DOKUMENTATION", plansTitle:"Grundrisse", plansLead:"Alle drei Etagen des Hauses an einem Ort.", openPlan:"Grundriss ansehen", downloadPlans:"Alle Grundrisse herunterladen (PDF)",
      locationKicker:"LAGE", locationTitle:"Szklarska Poręba · Górna 22A", locationLead:"Sehen Sie die Lage der Immobilie und das Grundstück im offiziellen Geoportal.", geoportal:"Grundstück im Geoportal öffnen", maps:"In Google Maps öffnen", mapNote:"Schematische Grundstücksgrafik — genaue Grenzen bitte im Geoportal prüfen.",
      specKicker:"IMMOBILIENINFORMATIONEN", specTitle:"Die wichtigsten Angaben",
      specGroups:[
        {title:"Aufteilung und Raum",items:["5 Schlafzimmer","3 Etagen","Einzelgarage","Wohnzimmer mit Küche und Terrasse"]},
        {title:"Freizeit",items:["Pool und Sauna","Spielzimmer","Minibar mit Kamin","Veranda und Garten"]},
        {title:"Heizung und Anlagen",items:["Fußbodenheizung","Wärmepumpe","Induktionskessel von Pereko","Videoüberwachung und Alarmanlage","Außenrollläden","Automatisches Einfahrts- und Garagentor"]}
      ],
      conceptsKicker:"MÖGLICHE ENTWICKLUNGSRICHTUNGEN", conceptsTitle:"Von der bestehenden Immobilie zur Vision", conceptsLead:"Scrollen Sie, um zu sehen, wie echte Fotos in beispielhafte Konzeptvisionen übergehen. Die Visualisierungen sind keine genehmigten Entwürfe.",
      existing:"Bestand", concept:"Konzeptvision", resort:"Boutique-Resort", retreat:"Privater Rückzugsort", boutique:"Boutique Hospitality",
      topFormTitle:"Anfrage zur Immobilie", topFormButton:"Anfrage senden", topFormNote:"Wir melden uns mit weiteren Informationen und zur Vereinbarung eines Besichtigungstermins.", topFormExpand:"Formular öffnen", topFormCollapse:"Einklappen", topFormClose:"Kontaktfenster schließen", topFormReopen:"Anfragen"
    }
  }[LANG];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function readEmbeddedJson(id) {
    var node = document.getElementById(id);
    if (!node) return null;
    try { return JSON.parse(node.textContent || "null"); }
    catch (error) {
      console.error("[Showcase] Invalid embedded data: " + id, error);
      return null;
    }
  }

  function navLink(label, href) {
    var wrap = el("div", "gorna-nav-item");
    var a = el("a", "", label);
    a.href = href;
    a.setAttribute("data-nav-link", "");
    wrap.appendChild(a);
    return wrap;
  }

  function rebuildNavigation() {
    var nav = document.querySelector("nav.framer-10x8oio");
    if (!nav || nav.dataset.singlePageReady === "true") return;
    var children = Array.from(nav.children);
    var brand = children.filter(function (n) { return n.querySelector(".framer-a44mph"); });
    var language = nav.querySelector(".gorna-language-switch");
    var top = el("div", "gorna-nav-topline");
    var links = el("div", "gorna-nav-links");
    links.id = "gorna-main-menu";
    links.setAttribute("aria-label", T.navAria);
    brand.forEach(function (node) { top.appendChild(node); });
    [
      [T.navHome, "#residence"],
      [T.navPhotos, "#photo-gallery"],
      [T.navPlans, "#plans"],
      [T.navSpec, "#specification"],
      [T.navLocation, "#location"],
      [T.navConcepts, "#potencjal"],
      [T.navContact, "#contact"]
    ].forEach(function (item) { links.appendChild(navLink(item[0], item[1])); });

    var menuToggle = el("button", "gorna-nav-menu-toggle");
    menuToggle.type = "button";
    menuToggle.setAttribute("aria-controls", links.id);
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", T.navMenu);
    var menuIcon = el("span", "gorna-nav-menu-icon");
    menuIcon.setAttribute("aria-hidden", "true");
    menuIcon.append(el("span"), el("span"), el("span"));
    var menuLabel = el("span", "gorna-nav-menu-label", T.navMenu);
    menuToggle.append(menuIcon, menuLabel);
    top.appendChild(links);
    if (language) top.appendChild(language);
    top.appendChild(menuToggle);

    nav.replaceChildren(top);
    nav.dataset.singlePageReady = "true";
    nav.setAttribute("aria-label", T.navAria);

    var mobileMenu = window.matchMedia("(max-width: 1024px)");
    function setMenuOpen(open, restoreFocus) {
      nav.classList.toggle("is-menu-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? T.navClose : T.navMenu);
      menuLabel.textContent = open ? T.navClose : T.navMenu;
      links.inert = mobileMenu.matches && !open;
      if (mobileMenu.matches) links.setAttribute("aria-hidden", open ? "false" : "true");
      else links.removeAttribute("aria-hidden");
      if (restoreFocus) menuToggle.focus();
    }
    setMenuOpen(false, false);
    menuToggle.addEventListener("click", function () {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true", false);
    });
    links.addEventListener("click", function (event) {
      if (event.target && event.target.closest("a")) setMenuOpen(false, false);
    });
    document.addEventListener("pointerdown", function (event) {
      if (mobileMenu.matches && nav.classList.contains("is-menu-open") && !nav.contains(event.target)) {
        setMenuOpen(false, false);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-menu-open")) setMenuOpen(false, true);
    });
    if (mobileMenu.addEventListener) {
      mobileMenu.addEventListener("change", function () { setMenuOpen(false, false); });
    } else if (mobileMenu.addListener) {
      mobileMenu.addListener(function () { setMenuOpen(false, false); });
    }

    var navAnchors = Array.prototype.slice.call(links.querySelectorAll("a[href^='#']"));
    if ("IntersectionObserver" in window) {
      var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navAnchors.forEach(function (anchor) {
            var active = anchor.getAttribute("href") === "#" + entry.target.id;
            anchor.classList.toggle("is-active", active);
            if (active) anchor.setAttribute("aria-current", "location");
            else anchor.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
      function observeNavigationTargets() {
        navAnchors.forEach(function (anchor) {
          var target = document.getElementById(anchor.getAttribute("href").slice(1));
          if (target && target.dataset.gornaNavObserved !== "true") {
            target.dataset.gornaNavObserved = "true";
            sectionObserver.observe(target);
          }
        });
        var allTargetsReady = navAnchors.every(function (anchor) {
          return !!document.getElementById(anchor.getAttribute("href").slice(1));
        });
        if (allTargetsReady && navMutationObserver) navMutationObserver.disconnect();
      }
      var navMutationObserver = null;
      observeNavigationTargets();
      if (window.MutationObserver) {
        navMutationObserver = new MutationObserver(observeNavigationTargets);
        navMutationObserver.observe(document.body, { childList: true, subtree: true });
        observeNavigationTargets();
      }
    }
  }

  function mountTopForm(hero) {
    var original = document.querySelector("#contact [data-contact-form]");
    if (!hero || !original || document.getElementById("gorna-top-contact-card")) return;

    var form = original.cloneNode(true);
    form.classList.add("gorna-contact-form--top");
    form.removeAttribute("id");

    var honeypot = form.querySelector(".gorna-contact-honeypot");
    if (honeypot) {
      var honeypotInput = honeypot.querySelector("input");
      var honeypotLabel = honeypot.querySelector("label");
      if (honeypotInput) {
        honeypotInput.id = "contact-website-top";
        honeypotInput.value = "";
      }
      if (honeypotLabel) honeypotLabel.htmlFor = "contact-website-top";
    }

    var phoneInput = form.querySelector('input[name="phone"]');
    var messageInput = form.querySelector('textarea[name="message"]');
    if (messageInput) messageInput.rows = 3;

    var headingBlock = form.querySelector(".gorna-contact-form-heading");
    var heading = form.querySelector(".gorna-contact-form-heading h3");
    if (heading) heading.textContent = T.topFormTitle;
    var submit = form.querySelector(".gorna-contact-submit");
    if (submit) submit.textContent = T.topFormButton;
    var note = form.querySelector(".gorna-contact-form-note");
    if (note) note.textContent = T.topFormNote;
    var consentTitle = form.querySelector(".gorna-contact-consent-title");
    if (consentTitle) consentTitle.remove();

    var card = el("aside", "gorna-hero-contact");
    card.id = "gorna-top-contact-card";
    card.classList.add("is-form-open");
    card.setAttribute("aria-label", T.topFormTitle);

    var tools = el("div", "gorna-top-form-tools");
    var close = el("button", "gorna-top-form-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", T.topFormClose);
    close.setAttribute("title", T.topFormClose);
    tools.append(close);

    if (headingBlock) {
      var header = el("div", "gorna-top-form-header");
      header.append(headingBlock, tools);
      form.insertBefore(header, form.firstChild);
    } else {
      form.insertBefore(tools, form.firstChild);
    }
    form.id = "gorna-top-contact-form";
    card.appendChild(form);

    var reopen = el("button", "gorna-contact-reopen", T.topFormReopen);
    reopen.type = "button";
    reopen.setAttribute("aria-label", T.topFormReopen);
    reopen.setAttribute("aria-controls", card.id);
    reopen.setAttribute("aria-expanded", "false");

    // Mount both controls at document level so the hero's clipping/stacking
    // context cannot hide the contact window or intercept mobile taps.
    document.body.append(card, reopen);

    var mobileForm = window.matchMedia("(max-width: 1024px)");
    var panelOpen = !mobileForm.matches;

    function renderState() {
      var showPanel = panelOpen;
      card.hidden = !showPanel;
      card.style.display = showPanel ? "block" : "none";
      reopen.hidden = showPanel;
      reopen.style.display = showPanel ? "none" : "inline-flex";
      reopen.setAttribute("aria-expanded", showPanel ? "true" : "false");
    }

    function openPanel() {
      panelOpen = true;
      renderState();
    }

    function closePanel() {
      panelOpen = false;
      renderState();
    }

    close.addEventListener("click", function () {
      closePanel();
      reopen.focus();
    });
    reopen.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      openPanel();
      close.focus();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panelOpen) {
        closePanel();
        reopen.focus();
      }
    });

    function onViewportChange() {
      panelOpen = !mobileForm.matches;
      renderState();
    }
    if (mobileForm.addEventListener) mobileForm.addEventListener("change", onViewportChange);
    else if (mobileForm.addListener) mobileForm.addListener(onViewportChange);

    renderState();
  }

  function shortenIntroduction(section) {
    var copy = section && section.querySelector(".gorna-residence-copy");
    if (!copy || copy.dataset.shortened === "true") return;
    copy.replaceChildren();
    copy.appendChild(el("p", "gorna-intro-kicker", T.introKicker));
    copy.appendChild(el("h2", "gorna-intro-title", T.introTitle));
    var list = el("ul", "gorna-intro-highlights");
    T.introItems.forEach(function (item) {
      list.appendChild(el("li", "", item));
    });
    copy.appendChild(list);
    copy.dataset.shortened = "true";
    var carousel = section.querySelector(".gorna-residence-carousel");
    if (carousel) carousel.remove();
  }

  function createLightbox(images) {
    var dialog = el("div", "gorna-showcase-lightbox");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-hidden", "true");
    var image = el("img", "gorna-showcase-lightbox__image");
    image.alt = "";
    var close = el("button", "gorna-showcase-lightbox__close", "×");
    close.type = "button";
    close.setAttribute("aria-label", T.close);
    var prev = el("button", "gorna-showcase-lightbox__previous", "‹");
    prev.type = "button";
    prev.setAttribute("aria-label", T.previous);
    var next = el("button", "gorna-showcase-lightbox__next", "›");
    next.type = "button";
    next.setAttribute("aria-label", T.next);
    var counter = el("span", "gorna-showcase-lightbox__counter");
    function centerGlyph(button, glyph) {
      button.replaceChildren(el("span", "gorna-lightbox-control-glyph", glyph));
    }
    centerGlyph(close, "×");
    centerGlyph(prev, "‹");
    centerGlyph(next, "›");
    dialog.append(image, close, prev, next, counter);
    document.body.appendChild(dialog);
    var index = 0, oldOverflow = "";
    var swipeStart = null;
    function render() {
      if (!images.length) return;
      index = (index + images.length) % images.length;
      image.src = images[index].src;
      image.alt = images[index].alt;
      counter.textContent = (index + 1) + " / " + images.length;
    }

    // Horizontal swipe navigation for touch screens. Keep vertical gestures
    // available to the browser and ignore small movements/taps on controls.
    dialog.addEventListener("pointerdown", function (event) {
      if (!dialog.classList.contains("is-open") || event.pointerType !== "touch") return;
      if (event.target && event.target.closest && event.target.closest("button")) return;
      swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    });
    dialog.addEventListener("pointerup", function (event) {
      if (!swipeStart || event.pointerId !== swipeStart.id) return;
      var dx = event.clientX - swipeStart.x;
      var dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
      if (dx < 0) { index++; render(); }
      else { index--; render(); }
    });
    dialog.addEventListener("pointercancel", function () { swipeStart = null; });
    dialog.addEventListener("lostpointercapture", function () { swipeStart = null; });
    function open(i) {
      index = i;
      oldOverflow = document.body.style.overflow;
      render();
      dialog.classList.add("is-open");
      dialog.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      close.focus();
    }
    function shut() {
      dialog.classList.remove("is-open");
      dialog.setAttribute("aria-hidden", "true");
      image.removeAttribute("src");
      document.body.style.overflow = oldOverflow;
    }
    close.addEventListener("click", shut);
    prev.addEventListener("click", function () { index--; render(); });
    next.addEventListener("click", function () { index++; render(); });
    dialog.addEventListener("click", function (event) { if (event.target === dialog) shut(); });
    document.addEventListener("keydown", function (event) {
      if (!dialog.classList.contains("is-open")) return;
      if (event.key === "Escape") shut();
      else if (event.key === "ArrowLeft") { index--; render(); }
      else if (event.key === "ArrowRight") { index++; render(); }
    });
    return open;
  }

  function renderPhotoGallery(data) {
    var intro = document.getElementById("residence");
    if (!intro) return;
    var section = el("section", "gorna-single-gallery");
    section.id = "photo-gallery";
    var header = el("header", "gorna-editorial-heading");
    header.append(
      el("span", "gorna-editorial-kicker", T.galleryKicker),
      el("h2", "", T.galleryTitle),
      el("p", "", T.galleryLead)
    );
    section.appendChild(header);

    var allPhotos = [];
    var groups = [];
    var count = el("p", "gorna-gallery-count", "0 " + T.photos);
    header.appendChild(count);

    var property = data.property || {};
    if (Array.isArray(property.images) && property.images.length) {
      groups.push({ title: property["title" + (LANG === "pl" ? "" : "_" + LANG)] || T.property, images: property.images });
    }
    (data.rooms || []).forEach(function (room) {
      var titleKey = "title" + (LANG === "pl" ? "" : "_" + LANG);
      groups.push({
        title: room[titleKey] || room.title,
        description: room["description" + (LANG === "pl" ? "" : "_" + LANG)] || room.description || "",
        images: Array.isArray(room.images) ? room.images : []
      });
    });

    var openLightbox;
    function refreshPhotoIndexes() {
      Array.prototype.forEach.call(section.querySelectorAll(".gorna-photo-tile"), function (tile) {
        tile.setAttribute("data-photo-index", String(allPhotos.indexOf(tile._photoItem)));
      });
      count.textContent = allPhotos.length + " " + T.photos;
    }

    groups.forEach(function (group) {
      if (!group.images || !group.images.length) return;
      var block = el("section", "gorna-photo-group");
      block.appendChild(el("h3", "gorna-photo-group__title", group.title));
      if (group.description) block.appendChild(el("p", "gorna-photo-group__description", group.description));
      var grid = el("div", "gorna-photo-grid");

      group.images.forEach(function (src, photoIndex) {
        if (!src) return;
        var item = { src: src, alt: group.title + " — " + T.photo.toLowerCase() + " " + (photoIndex + 1) };
        allPhotos.push(item);

        var button = el("button", "gorna-photo-tile");
        button.type = "button";
        button.setAttribute("data-photo-src", src);
        button._photoItem = item;
        button.setAttribute("data-photo-index", String(allPhotos.length - 1));
        button.setAttribute("aria-label", T.viewPhoto + ": " + item.alt);

        var image = el("img", "", "");
        image.src = src;
        image.alt = item.alt;
        image.loading = allPhotos.length <= 3 ? "eager" : "lazy";
        image.decoding = "async";
        if (allPhotos.length <= 3) image.fetchPriority = "high";
        image.addEventListener("error", function () {
          button.remove();
          var index = allPhotos.indexOf(item);
          if (index !== -1) allPhotos.splice(index, 1);
          if (!grid.querySelector(".gorna-photo-tile")) block.remove();
          refreshPhotoIndexes();
        }, { once: true });

        button.appendChild(image);
        button.addEventListener("click", function () {
          var index = Number(button.getAttribute("data-photo-index"));
          if (openLightbox && index >= 0) openLightbox(index);
        });
        grid.appendChild(button);
      });

      if (grid.children.length) {
        block.appendChild(grid);
        section.appendChild(block);
      }
    });

    refreshPhotoIndexes();
    intro.insertAdjacentElement("afterend", section);
    openLightbox = createLightbox(allPhotos);
  }

  function createPlanViewer() {
    var dialog = el("div", "gorna-plan-viewer");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-hidden", "true");
    dialog.setAttribute("aria-label", T.plansTitle);

    var toolbar = el("div", "gorna-plan-viewer__toolbar");
    var zoomOut = el("button", "gorna-plan-viewer__control", "−");
    var zoomLabel = el("span", "gorna-plan-viewer__zoom-label", "100%");
    var zoomIn = el("button", "gorna-plan-viewer__control", "+");
    var reset = el("button", "gorna-plan-viewer__reset", LANG === "pl" ? "Dopasuj" : (LANG === "de" ? "Einpassen" : "Fit"));
    var close = el("button", "gorna-plan-viewer__close", "×");
    [zoomOut, zoomIn, reset, close].forEach(function (button) { button.type = "button"; });
    zoomOut.setAttribute("aria-label", LANG === "pl" ? "Pomniejsz rzut" : (LANG === "de" ? "Verkleinern" : "Zoom out"));
    zoomIn.setAttribute("aria-label", LANG === "pl" ? "Powiększ rzut" : (LANG === "de" ? "Vergrößern" : "Zoom in"));
    reset.setAttribute("aria-label", LANG === "pl" ? "Dopasuj rzut do ekranu" : (LANG === "de" ? "An Bildschirm anpassen" : "Fit plan to screen"));
    close.setAttribute("aria-label", T.close);
    toolbar.append(zoomOut, zoomLabel, zoomIn, reset, close);

    var stage = el("div", "gorna-plan-viewer__stage");
    stage.tabIndex = 0;
    stage.setAttribute("aria-label", LANG === "pl" ? "Podgląd rzutu. Użyj kółka myszy, przycisków lub gestu szczypania, aby zmienić powiększenie." : (LANG === "de" ? "Grundrissvorschau. Verwenden Sie Mausrad, Tasten oder Pinch-Geste zum Zoomen." : "Floor plan preview. Use the mouse wheel, controls or pinch gesture to zoom."));
    var image = el("img", "gorna-plan-viewer__image");
    image.alt = "";
    image.draggable = false;
    stage.appendChild(image);
    dialog.append(toolbar, stage);
    document.body.appendChild(dialog);

    var scale = 1;
    var baseWidth = 0;
    var baseHeight = 0;
    var panX = 0;
    var panY = 0;
    var pointers = new Map();
    var pinchStartDistance = 0;
    var pinchStartScale = 1;
    var dragPointer = null;
    var dragStart = null;
    var oldOverflow = "";
    var sizingFrame = 0;

    function updateTransform() {
      // Resize the SVG itself instead of transform:scale(). This asks the
      // browser to rasterize the vector at the target size, keeping labels
      // and fine plan lines sharp while zooming.
      var width = baseWidth * scale;
      var height = baseHeight * scale;
      image.style.setProperty("width", width + "px", "important");
      image.style.setProperty("height", height + "px", "important");
      image.style.setProperty("max-width", "none", "important");
      image.style.setProperty("max-height", "none", "important");
      image.style.transform = "translate3d(" + panX + "px," + panY + "px,0)";
      zoomLabel.textContent = Math.round(scale * 100) + "%";
      zoomOut.disabled = scale <= 1;
      zoomIn.disabled = scale >= 5;
    }

    function setScale(value) {
      scale = Math.max(1, Math.min(5, value));
      if (scale === 1) { panX = 0; panY = 0; }
      updateTransform();
    }

    function measureBaseSize() {
      if (!image.naturalWidth || !image.naturalHeight || !stage.clientWidth || !stage.clientHeight) return;
      // These plans are portrait A4 SVGs. Prefer their actual viewBox ratio
      // over the fallback 300x150 intrinsic size some browsers report for SVG.
      var ratio = 595.2755737 / 841.8898315;
      if (image.naturalWidth && image.naturalHeight) {
        var nativeRatio = image.naturalWidth / image.naturalHeight;
        if (Number.isFinite(nativeRatio) && nativeRatio > 0.65 && nativeRatio < 0.8) ratio = nativeRatio;
      }
      var maxWidth = stage.clientWidth * 0.94;
      var maxHeight = stage.clientHeight * 0.94;
      baseWidth = Math.min(maxWidth, maxHeight * ratio);
      baseHeight = baseWidth / ratio;
      image.style.setProperty("width", baseWidth + "px", "important");
      image.style.setProperty("height", baseHeight + "px", "important");
      image.style.setProperty("max-width", "none", "important");
      image.style.setProperty("max-height", "none", "important");
      panX = 0;
      panY = 0;
    }

    function fit() {
      scale = 1;
      panX = 0;
      panY = 0;
      if (baseWidth && baseHeight) updateTransform();
    }

    function open(src, alt) {
      image.onload = function () {
        measureBaseSize();
        var initialScale = window.matchMedia("(max-width: 700px)").matches ? 1.9 : 2.4;
        setScale(initialScale);
      };
      image.onerror = function () {
        zoomLabel.textContent = LANG === "pl" ? "Nie udało się wczytać" : (LANG === "de" ? "Laden fehlgeschlagen" : "Failed to load");
      };
      image.src = src;
      image.alt = alt || T.plansTitle;
      oldOverflow = document.body.style.overflow;
      dialog.classList.add("is-open");
      dialog.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (image.complete && image.naturalWidth) {
        if (sizingFrame) cancelAnimationFrame(sizingFrame);
        sizingFrame = requestAnimationFrame(function () {
          measureBaseSize();
          var initialScale = window.matchMedia("(max-width: 700px)").matches ? 1.65 : 2.2;
          setScale(initialScale);
        });
      }
      stage.focus();
    }

    function shut() {
      dialog.classList.remove("is-open");
      dialog.setAttribute("aria-hidden", "true");
      image.onload = null;
      image.onerror = null;
      image.removeAttribute("src");
      document.body.style.overflow = oldOverflow;
      pointers.clear();
      dragPointer = null;
      baseWidth = 0;
      baseHeight = 0;
    }

    function distance(a, b) {
      var dx = a.x - b.x, dy = a.y - b.y;
      return Math.sqrt(dx * dx + dy * dy);
    }

    zoomOut.addEventListener("click", function () { setScale(scale - 0.25); });
    zoomIn.addEventListener("click", function () { setScale(scale + 0.25); });
    reset.addEventListener("click", fit);
    close.addEventListener("click", shut);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) shut();
    });
    stage.addEventListener("wheel", function (event) {
      event.preventDefault();
      setScale(scale + (event.deltaY < 0 ? 0.18 : -0.18));
    }, { passive: false });

    stage.addEventListener("pointerdown", function (event) {
      if (!dialog.classList.contains("is-open")) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      try { stage.setPointerCapture(event.pointerId); } catch (_) {}
      if (pointers.size === 2) {
        var pts = Array.from(pointers.values());
        pinchStartDistance = distance(pts[0], pts[1]);
        pinchStartScale = scale;
        dragPointer = null;
      } else if (pointers.size === 1 && scale > 1) {
        dragPointer = event.pointerId;
        dragStart = { x: event.clientX, y: event.clientY, panX: panX, panY: panY };
      }
    });
    stage.addEventListener("pointermove", function (event) {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (pointers.size === 2 && pinchStartDistance > 0) {
        var pts = Array.from(pointers.values());
        setScale(pinchStartScale * distance(pts[0], pts[1]) / pinchStartDistance);
      } else if (dragPointer === event.pointerId && dragStart) {
        panX = dragStart.panX + event.clientX - dragStart.x;
        panY = dragStart.panY + event.clientY - dragStart.y;
        updateTransform();
      }
    });
    function endPointer(event) {
      pointers.delete(event.pointerId);
      if (pointers.size < 2) pinchStartDistance = 0;
      if (dragPointer === event.pointerId) {
        dragPointer = null;
        dragStart = null;
      }
    }
    stage.addEventListener("pointerup", endPointer);
    stage.addEventListener("pointercancel", endPointer);
    document.addEventListener("keydown", function (event) {
      if (!dialog.classList.contains("is-open")) return;
      if (event.key === "Escape") shut();
      else if (event.key === "+" || event.key === "=") setScale(scale + 0.25);
      else if (event.key === "-") setScale(scale - 0.25);
      else if (event.key === "0") fit();
    });

    return open;
  }

  function renderPlans(section) {
    var embeddedPlans = readEmbeddedJson("gorna-floor-plans-data");
    var dictPromise = Array.isArray(embeddedPlans)
      ? Promise.resolve(embeddedPlans)
      : fetch("/data/floor-plans.json", { cache: "no-store" }).then(function (r) {
          if (!r.ok) throw new Error("Floor plan data unavailable");
          return r.json();
        });
    return dictPromise.then(function (plans) {
      section.replaceChildren();
      var heading = el("header", "gorna-editorial-heading");
      heading.append(
        el("span", "gorna-editorial-kicker", T.plansKicker),
        el("h2", "", T.plansTitle),
        el("p", "", T.plansLead)
      );
      var grid = el("div", "gorna-plans-grid");
      var openPlanViewer = createPlanViewer();
      plans.filter(function (plan) { return plan.visible !== false; }).sort(function (a,b) { return a.sort_order - b.sort_order; }).forEach(function (plan) {
        var title = plan["title" + (LANG === "pl" ? "" : "_" + LANG)] || plan.title;
        var subtitle = plan["subtitle" + (LANG === "pl" ? "" : "_" + LANG)] || plan.subtitle || "";
        var detail = plan["detail" + (LANG === "pl" ? "" : "_" + LANG)] || plan.detail || "";
        var imageSrc = plan["image" + (LANG === "pl" ? "" : "_" + LANG)] || plan.image;
        var card = el("article", "gorna-plan-card");
        var top = el("div", "gorna-plan-card__heading");
        top.append(el("span", "gorna-plan-card__number", String(plan.sort_order).padStart(2, "0")), el("h3", "", title), el("p", "", subtitle));
        var link = el("button", "gorna-plan-card__image-link");
        link.type = "button";
        link.setAttribute("aria-label", T.openPlan + ": " + title);
        var image = el("img", "gorna-plan-card__image");
        image.src = imageSrc;
        image.alt = title + " — " + subtitle;
        image.loading = "lazy";
        image.decoding = "async";
        link.appendChild(image);
        link.addEventListener("click", function () {
          openPlanViewer(imageSrc, title + " — " + subtitle);
        });
        card.append(top, link, el("p", "gorna-plan-card__detail", detail));
        grid.appendChild(card);
      });
      var download = el("a", "gorna-plans-download", T.downloadPlans);
      download.href = "/assets/library/floorplans/gorna-22a-floor-plans" + (LANG === "pl" ? "" : "-" + LANG) + ".pdf";
      download.target = "_blank";
      download.rel = "noopener";
      section.append(heading, grid, download);
    });
  }

  function renderSpecification(section) {
    section.replaceChildren();
    var heading = el("header", "gorna-editorial-heading");
    heading.append(
      el("span", "gorna-editorial-kicker", T.specKicker),
      el("h2", "", T.specTitle)
    );
    var grid = el("div", "gorna-spec-grid");
    T.specGroups.forEach(function (group) {
      var card = el("article", "gorna-spec-card");
      card.appendChild(el("h3", "", group.title));
      var list = el("ul", "");
      group.items.forEach(function (item) { list.appendChild(el("li", "", item)); });
      card.appendChild(list);
      grid.appendChild(card);
    });
    section.append(heading, grid);
  }

  function renderLocation(section) {
    section.replaceChildren();
    var heading = el("header", "gorna-editorial-heading");
    heading.append(
      el("span", "gorna-editorial-kicker", T.locationKicker),
      el("h2", "", T.locationTitle),
      el("p", "", T.locationLead)
    );
    var card = el("div", "gorna-location-simple");
    var image = el("img", "gorna-location-simple__image");
    image.src = "/assets/library/property/geoportal-parcel-preview.webp";
    image.alt = T.locationTitle;
    image.loading = "lazy";
    image.decoding = "async";
    var copy = el("div", "gorna-location-simple__copy");
    copy.appendChild(el("p", "gorna-location-simple__note", T.mapNote));
    var links = el("div", "gorna-location-simple__links");
    [
      [T.geoportal, "https://mapy.geoportal.gov.pl/imapnext/imap/?identifyParcel=020604_1.0002.236%2F13"],
      [T.maps, "https://www.google.com/maps/search/?api=1&query=50.8460%2C15.5416"]
    ].forEach(function (item) {
      var a = el("a", "", item[0]); a.href = item[1]; a.target = "_blank"; a.rel = "noopener noreferrer"; links.appendChild(a);
    });
    copy.appendChild(links);
    card.append(image, copy);
    section.append(heading, card);
  }

  function renderConcepts(section) {
    section.replaceChildren();
    var heading = el("header", "gorna-editorial-heading");
    heading.append(
      el("span", "gorna-editorial-kicker", T.conceptsKicker),
      el("h2", "", T.conceptsTitle),
      el("p", "", T.conceptsLead)
    );
    section.appendChild(heading);
    var stories = [
      { title:T.resort, real:"/assets/library/property/cover.webp", vision:"/assets/library/concepts/wizja-resort.jpg", alt:"Dom i otoczenie" },
      { title:T.retreat, real:"/assets/library/rooms/basen/closeup/6E8A5973.webp", vision:"/assets/library/concepts/wizja-retreat.jpg", alt:"Strefa basenu i sauny" },
      { title:T.boutique, real:"/assets/library/rooms/salon/closeup/6E8A5797.webp", vision:"/assets/library/concepts/wizja-boutique.jpg", alt:"Salon z kuchnią" }
    ];
    stories.forEach(function (story, index) {
      var block = el("article", "gorna-scroll-story");
      var label = el("div", "gorna-scroll-story__label");
      label.append(el("span", "", String(index + 1).padStart(2, "0")), el("h3", "", story.title));
      var stage = el("div", "gorna-scroll-story__stage");
      var real = el("img", "gorna-scroll-story__photo gorna-scroll-story__photo--real");
      real.src = story.real; real.alt = story.alt + " — " + T.existing; real.loading = "lazy"; real.decoding = "async";
      var vision = el("img", "gorna-scroll-story__photo gorna-scroll-story__photo--vision");
      vision.src = story.vision; vision.alt = story.title + " — " + T.concept; vision.loading = "lazy"; vision.decoding = "async";
      var tags = el("div", "gorna-scroll-story__tags");
      tags.append(el("span", "gorna-scroll-story__tag gorna-scroll-story__tag--real", T.existing), el("span", "gorna-scroll-story__tag gorna-scroll-story__tag--vision", T.concept));
      stage.append(real, vision, tags);
      block.append(label, stage);
      section.appendChild(block);
    });
    var note = LANG === "pl" ? "Wizualizacje są materiałem poglądowym i nie stanowią zatwierdzonego projektu." :
      LANG === "de" ? "Die Visualisierungen dienen nur zur Veranschaulichung und sind keine genehmigten Entwürfe." :
      "The visualizations are illustrative only and are not approved designs.";
    section.appendChild(el("p", "gorna-concepts-disclaimer", note));
    var storiesNodes = Array.from(section.querySelectorAll(".gorna-scroll-story"));
    var raf = false;
    function update() {
      raf = false;
      var vh = window.innerHeight || 800;
      storiesNodes.forEach(function (block) {
        var rect = block.getBoundingClientRect();
        var start = vh * 0.82;
        var end = vh * 0.18;
        var progress = Math.max(0, Math.min(1, (start - rect.top) / (rect.height - (start - end))));
        var blend = Math.max(0, Math.min(1, (progress - 0.1) / 0.72));
        block.style.setProperty("--concept-progress", blend.toFixed(3));
        block.classList.toggle("is-concept-visible", blend > 0.52);
      });
    }
    function onScroll() {
      if (!raf) { raf = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  function hideLegacyContent() {
    ["#floor-0", "#floor-1", "#floor-2", ".gorna-property-videos", ".gorna-earth-overview"].forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (node) {
        node.hidden = true;
        node.style.display = "none";
      });
    });
  }

  function init() {
    if (document.body.dataset.singlePageShowcase === "true") return;
    document.body.dataset.singlePageShowcase = "true";

    rebuildNavigation();
    var hero = document.querySelector(".framer-16pzmbf[data-framer-name='Property Cover']");
    var residence = document.getElementById("residence");
    shortenIntroduction(residence);
    mountTopForm(hero);
    hideLegacyContent();

    var plans = document.getElementById("plans");
    var location = document.getElementById("location");
    var concepts = document.getElementById("potencjal");
    var contact = document.getElementById("contact");
    var specification = el("section", "gorna-specification");
    specification.id = "specification";

    if (plans) {
      renderPlans(plans).catch(function (e) { console.error("[Showcase] Floor plans failed to load", e); });
      plans.classList.add("gorna-rebuilt-section");
    }
    if (location) {
      renderLocation(location);
      location.classList.add("gorna-rebuilt-section");
    }
    renderSpecification(specification);
    if (concepts) {
      renderConcepts(concepts);
      concepts.classList.add("gorna-rebuilt-section");
    }
    if (contact) {
      if (plans) plans.after(location || specification);
      if (location) location.after(specification);
      if (concepts) concepts.after(contact);
      else specification.after(contact);
    }

    var embeddedPhotos = readEmbeddedJson("gorna-showcase-photos-data");
    if (embeddedPhotos && typeof embeddedPhotos === "object") {
      renderPhotoGallery(embeddedPhotos);
    } else {
      fetch("/data/showcase-photos.json", { cache: "no-store" })
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (photos) { renderPhotoGallery(photos); })
        .catch(function (e) { console.error("[Showcase] Photo gallery failed to load", e); });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
