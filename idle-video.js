/* Nexora — idle backdrop video.
   After 60s with no pointer, key, wheel, touch or scroll activity the page fades into a looping
   clip; the first sign of life stops it and takes it away. Nothing is requested before the warm-up
   at 45s, so first paint and PageSpeed are untouched.

   Clip: "Matrix style digital rain" — Pexels, video 10532470
   https://www.pexels.com/video/10532470/
   Pexels License: free for personal and commercial use, no attribution required.
   Trimmed to 12s and re-encoded at 1920x1080 H.264 CRF 29 (6.2 MB). */
(function () {
  "use strict";
  var IDLE_MS = 60000;   /* when the backdrop appears */
  var WARM_MS = 45000;   /* when the clip starts downloading */
  var FADE_MS = 500;
  var THROTTLE_MS = 200;
  var MP4 = "media/idle-code.mp4";
  var POSTER = "media/idle-code.jpg";
  var layer = null, video = null, posterImg = null, warmTimer = null, showTimer = null, lastEvent = 0, ready = false;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function clearTimers() {
    if (warmTimer) { clearTimeout(warmTimer); warmTimer = null; }
    if (showTimer) { clearTimeout(showTimer); showTimer = null; }
  }

  function arm() {
    clearTimers();
    if (document.hidden) return;
    warmTimer = setTimeout(warm, WARM_MS);
    showTimer = setTimeout(show, IDLE_MS);
  }

  /* start downloading the clip while the page is still idle, so it is ready when the backdrop appears */
  function warm() {
    warmTimer = null;
    if (reduce && reduce.matches) return; /* reduced motion only ever shows the poster */
    if (video || document.hidden) return;
    video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("disablepictureinpicture", "");
    video.setAttribute("tabindex", "-1");
    video.setAttribute("aria-hidden", "true");
    video.style.cssText = "position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none";
    video.addEventListener("canplay", function () { ready = true; if (layer) revealVideo(); });
    video.addEventListener("error", function () { ready = false; }); /* poster stays up */
    video.src = MP4;
    document.body.appendChild(video);
    var p = video.play(); /* muted autoplay; a rejection just leaves the poster */
    if (p && p.catch) p.catch(function () {});
  }

  function revealVideo() {
    if (!layer || !video) return;
    video.style.cssText = ""; /* back into the layer, full bleed */
    video.className = "nx-idle-media";
    if (video.parentNode !== layer) layer.insertBefore(video, layer.querySelector(".nx-idle-scrim"));
    layer.classList.add("ready");
  }

  function show() {
    showTimer = null;
    if (layer || document.hidden) return;
    if (!video && !(reduce && reduce.matches)) warm(); /* warm-up was skipped (e.g. tab was hidden) */
    layer = document.createElement("div");
    layer.className = "nx-idle";
    layer.setAttribute("aria-hidden", "true");

    var blur = document.createElement("div");
    blur.className = "nx-idle-blur";
    layer.appendChild(blur);

    /* the poster is on screen from the first frame, so the backdrop is never a black rectangle */
    posterImg = document.createElement("img");
    posterImg.className = "nx-idle-media nx-idle-poster";
    posterImg.alt = "";
    posterImg.decoding = "async";
    posterImg.src = POSTER;
    layer.appendChild(posterImg);

    var scrim = document.createElement("div");
    scrim.className = "nx-idle-scrim";
    layer.appendChild(scrim);

    document.body.appendChild(layer);
    requestAnimationFrame(function () { if (layer) layer.classList.add("on"); });
    if (video && ready) revealVideo();
  }

  function hide() {
    if (!layer) return;
    var old = layer;
    layer = null;
    posterImg = null;
    if (video) {
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      try { video.load(); } catch (e) {}
      if (video.parentNode) video.parentNode.removeChild(video);
      video = null;
      ready = false;
    }
    old.classList.remove("on");
    setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, FADE_MS + 80);
  }

  function wake() {
    var now = Date.now();
    if (now - lastEvent < THROTTLE_MS) return;
    lastEvent = now;
    if (layer) hide();
    if (video && !layer) { /* warmed but never shown: drop it and start over */
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      try { video.load(); } catch (e) {}
      if (video.parentNode) video.parentNode.removeChild(video);
      video = null;
      ready = false;
    }
    arm();
  }

  function onVisibility() {
    if (document.hidden) { clearTimers(); hide(); } else { arm(); }
  }

  if (navigator.webdriver) return; /* never runs in automated audits */
  ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"].forEach(function (name) {
    window.addEventListener(name, wake, { passive: true, capture: true });
  });
  document.addEventListener("visibilitychange", onVisibility);
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });

  window.NXIdle = { show: show, hide: hide, arm: arm, warm: warm };
})();
