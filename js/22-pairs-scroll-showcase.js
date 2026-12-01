(function () {
  "use strict";

  // Osiem obrazów w kolejności: pokój, koncepcja, pokój, koncepcja...
  // Wszystkie pliki są WebP i znajdują się w assets/library/concepts/pairs/.
  var IMAGES = [
    "/assets/library/concepts/pairs-normalized/Jadalnia.webp",
    "/assets/library/concepts/pairs-normalized/Jadalnia-koncept.webp",
    "/assets/library/concepts/pairs-normalized/Ogrod-zimowy.webp",
    "/assets/library/concepts/pairs-normalized/Ogrod-zimowy-koncept.webp",
    "/assets/library/concepts/pairs-normalized/kuchnia.webp",
    "/assets/library/concepts/pairs-normalized/kuchnia-koncept.webp",
    "/assets/library/concepts/pairs/sauna.webp",
    "/assets/library/concepts/pairs/sauna-koncept.webp"
  ];

  function init() {
    var section = document.getElementById("potencjal");
    if (!section || section.dataset.pairsMounted === "true") return;
    section.dataset.pairsMounted = "true";
    section.replaceChildren();

    var gallery = document.createElement("div");
    gallery.className = "gorna-pairs-showcase";

    var stage = document.createElement("div");
    stage.className = "gorna-pairs-stage";
    stage.setAttribute("aria-hidden", "true");

    var layers = IMAGES.map(function (src, index) {
      var img = document.createElement("img");
      img.className = "gorna-pairs-image" + (index >= 6 ? " gorna-pairs-image--portrait" : "");
      img.alt = "";
      img.src = src;
      img.loading = "eager";
      img.decoding = "async";
      if (index === 0) img.fetchPriority = "high";
      img.addEventListener("error", function () {
        // Horizontal images can fall back to their untouched originals.
        if (src.indexOf("/pairs-normalized/") !== -1 && img.dataset.originalFallback !== "true") {
          img.dataset.originalFallback = "true";
          img.src = src.replace("/pairs-normalized/", "/pairs/");
          return;
        }
        console.error("[Pairs gallery] Nie udało się wczytać obrazu:", img.src);
      });
      stage.appendChild(img);
      return img;
    });

    var scrollHint = document.createElement("span");
    scrollHint.className = "gorna-pairs-scroll-hint";
    scrollHint.setAttribute("aria-hidden", "true");
    scrollHint.textContent = "PRZEWIŃ ↓";
    stage.appendChild(scrollHint);

    var scrollSpace = document.createElement("div");
    scrollSpace.className = "gorna-pairs-scroll-space";
    scrollSpace.setAttribute("aria-hidden", "true");

    gallery.append(stage, scrollSpace);
    section.appendChild(gallery);

    var frameQueued = false;
    function update() {
      frameQueued = false;
      var galleryRect = gallery.getBoundingClientRect();
      var travel = scrollSpace.getBoundingClientRect().height;
      var stickyTop = parseFloat(window.getComputedStyle(stage).top) || 80;
      var progress = travel > 0
        ? Math.max(0, Math.min(1, (stickyTop - galleryRect.top) / travel))
        : 0;
      var imagePosition = progress * (layers.length - 1);
      stage.style.setProperty("--pairs-progress", progress.toFixed(3));
      scrollHint.style.opacity = Math.max(0, 1 - progress * 5).toFixed(3);

      var currentIndex = Math.min(layers.length - 1, Math.floor(imagePosition));
      var transition = imagePosition - currentIndex;

      // Current image remains fully visible; the next image fades over it.
      // This avoids a dark gap or a separate-looking crossfade between images.
      layers.forEach(function (img, index) {
        var opacity = index === currentIndex ? 1 :
          (index === currentIndex + 1 ? transition : 0);
        img.style.opacity = opacity.toFixed(3);
        img.style.zIndex = index === currentIndex + 1 ? "3" : "2";
      });
    }

    function requestUpdate() {
      if (frameQueued) return;
      frameQueued = true;
      window.requestAnimationFrame(update);
    }
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("pageshow", requestUpdate);
    update();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();