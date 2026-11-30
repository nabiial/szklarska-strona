/*
 * GÓRNA 22A — HERO VIDEO
 * Show the real property cover immediately, while the drone footage starts
 * downloading and buffers in the background.
 */
(function () {
  "use strict";
  var HERO_VIDEO_URL = "/media/hero/gorna-22a-drone.mp4?v=20261130-stream-cache-v2";
  var HERO_VIDEO_FALLBACK_URL = "https://pub-f288736ea0904e60ac1a937066c46821.r2.dev/hero/gorna-22a-drone.mp4?v=20261117-hero-fix";
  var POSTER_URL = "/assets/library/property/cover.webp";
  var hero = document.querySelector(".framer-16pzmbf[data-framer-name='Property Cover']");
  if (!hero || hero.querySelector(".gorna-hero-video")) return;
  var wrapper = hero.querySelector("[data-framer-background-image-wrapper]");
  if (!wrapper) return;

  var poster = wrapper.querySelector("img");
  if (!poster) {
    poster = document.createElement("img");
    poster.src = POSTER_URL;
    poster.width = 2400;
    poster.height = 1596;
    wrapper.appendChild(poster);
  }
  poster.classList.add("gorna-hero-poster");
  poster.alt = "";
  poster.loading = "eager";
  poster.decoding = "async";
  poster.fetchPriority = "high";
  poster.setAttribute("aria-hidden", "true");

  var connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = connection && connection.saveData === true;
  if (reducedMotion || saveData) return;

  var video = document.createElement("video");
  video.className = "gorna-hero-video";
  video.setAttribute("aria-hidden", "true");
  video.setAttribute("tabindex", "-1");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.setAttribute("muted", "");
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.autoplay = true;
  video.preload = "auto";
  video.disablePictureInPicture = true;
  video.poster = POSTER_URL;
  video.setAttribute("fetchpriority", "high");

  var sources = [HERO_VIDEO_URL, HERO_VIDEO_FALLBACK_URL];
  var sourceIndex = 0;
  var finished = false;
  function restoreCoverImage() {
    if (finished) return;
    finished = true;
    hero.classList.remove("gorna-hero-video-playing", "gorna-hero-video-ready");
    hero.classList.add("gorna-hero-video-failed");
    video.remove();
  }
  function tryNextSource() {
    if (sourceIndex + 1 >= sources.length) { restoreCoverImage(); return; }
    sourceIndex += 1;
    video.src = sources[sourceIndex];
    video.load();
    var retry = video.play();
    if (retry && typeof retry.catch === "function") retry.catch(restoreCoverImage);
  }
  video.addEventListener("playing", function () {
    hero.classList.remove("gorna-hero-video-failed");
    hero.classList.add("gorna-hero-video-ready", "gorna-hero-video-playing");
  });
  video.addEventListener("error", tryNextSource);
  document.addEventListener("visibilitychange", function () {
    if (finished) return;
    if (document.hidden) { video.pause(); return; }
    var playback = video.play();
    if (playback && typeof playback.catch === "function") playback.catch(restoreCoverImage);
  });
  wrapper.insertBefore(video, wrapper.firstChild);
  video.src = sources[sourceIndex];
  video.load();
  var playback = video.play();
  if (playback && typeof playback.catch === "function") playback.catch(restoreCoverImage);
})();
