(function () {
  "use strict";

  /*
   * Pary zdjęć: normalny pokój -> koncepcja.
   * Pliki umieszczone w /pairs/ są pobierane jako statyczne zasoby.
   * Nazwy można zmienić w tablicy PAIRS poniżej.
   */
  var PAIRS = [
    { room: "01-room.webp", concept: "01-concept.webp", title: "01" },
    { room: "02-room.webp", concept: "02-concept.webp", title: "02" },
    { room: "03-room.webp", concept: "03-concept.webp", title: "03" },
    { room: "04-room.webp", concept: "04-concept.webp", title: "04" }
  ];

  var LANG = (document.documentElement.lang || "pl").slice(0, 2).toLowerCase();
  var TEXT = {
    pl: { current: "Stan obecny", concept: "Wizja koncepcyjna", note: "Wizualizacje mają charakter poglądowy i nie stanowią zatwierdzonego projektu." },
    en: { current: "Existing room", concept: "Concept vision", note: "Visualizations are illustrative and are not approved designs." },
    de: { current: "Bestand", concept: "Konzeptvision", note: "Die Visualisierungen dienen nur zur Veranschaulichung und sind keine genehmigten Entwürfe." }
  }[LANG] || { current: "Stan obecny", concept: "Wizja koncepcyjna", note: "Wizualizacje mają charakter poglądowy i nie stanowią zatwierdzonego projektu." };

  function image(src, alt, cls) {
    var img = document.createElement("img");
    img.className = cls;
    img.src = "/assets/library/concepts/pairs/" + src;
    img.alt = alt;
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function init() {
    var section = document.getElementById("potencjal");
    if (!section || section.dataset.pairsMounted === "true") return;
    section.dataset.pairsMounted = "true";
    section.replaceChildren();

    var heading = document.createElement("header");
    heading.className = "gorna-editorial-heading";
    var kicker = document.createElement("span");
    kicker.className = "gorna-editorial-kicker";
    kicker.textContent = LANG === "en" ? "ROOMS / CONCEPTS" : LANG === "de" ? "RÄUME / KONZEPTE" : "POMIESZCZENIA / KONCEPCJE";
    var title = document.createElement("h2");
    title.textContent = LANG === "en" ? "From the real interior to a new vision" : LANG === "de" ? "Vom realen Innenraum zur neuen Vision" : "Od rzeczywistego wnętrza do nowej wizji";
    var lead = document.createElement("p");
    lead.textContent = LANG === "en"
      ? "Scroll down to move through four room-and-concept pairs."
      : LANG === "de"
        ? "Scrollen Sie durch vier Raum- und Konzeptpaare."
        : "Przewijaj w dół, aby przejść przez cztery pary: rzeczywisty pokój i jego nową koncepcję.";
    heading.append(kicker, title, lead);
    section.appendChild(heading);

    var list = document.createElement("div");
    list.className = "gorna-pairs-list";
    PAIRS.forEach(function (pair, index) {
      var article = document.createElement("article");
      article.className = "gorna-pair";
      article.dataset.pairIndex = String(index);

      var label = document.createElement("div");
      label.className = "gorna-pair__label";
      var num = document.createElement("span");
      num.textContent = String(index + 1).padStart(2, "0");
      var name = document.createElement("h3");
      name.textContent = LANG === "en" ? "Room " + (index + 1) : LANG === "de" ? "Raum " + (index + 1) : "Pokój " + (index + 1);
      label.append(num, name);

      var stage = document.createElement("div");
      stage.className = "gorna-pair__stage";
      stage.append(
        image(pair.room, TEXT.current + " — " + name.textContent, "gorna-pair__image gorna-pair__image--room"),
        image(pair.concept, TEXT.concept + " — " + name.textContent, "gorna-pair__image gorna-pair__image--concept")
      );

      var tags = document.createElement("div");
      tags.className = "gorna-pair__tags";
      var current = document.createElement("span");
      current.textContent = TEXT.current;
      var concept = document.createElement("span");
      concept.textContent = TEXT.concept;
      tags.append(current, concept);
      article.append(label, stage, tags);
      list.appendChild(article);
    });
    section.appendChild(list);

    var note = document.createElement("p");
    note.className = "gorna-concepts-disclaimer";
    note.textContent = TEXT.note;
    section.appendChild(note);

    var cards = Array.prototype.slice.call(list.querySelectorAll(".gorna-pair"));
    var queued = false;
    function update() {
      queued = false;
      var vh = window.innerHeight || 800;
      cards.forEach(function (card) {
        var rect = card.getBoundingClientRect();
        var span = Math.max(1, rect.height + vh * 0.64);
        var progress = Math.max(0, Math.min(1, (vh * 0.82 - rect.top) / span));
        var blend = Math.max(0, Math.min(1, (progress - 0.12) / 0.68));
        card.style.setProperty("--pair-progress", blend.toFixed(3));
        card.classList.toggle("is-concept-visible", blend >= 0.5);
      });
    }
    function onScroll() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();