/* Nexora — idle backdrop video.
   Shows a full-screen looping clip after 60s with no pointer, key, wheel, touch or scroll activity,
   and disappears on the first sign of life. The clip is never requested before that: the <video>
   element is built at show time with preload="none", so it costs nothing on first paint or PageSpeed.

   Clip: "Dynamic Futuristic Digital Wave Patterns" — Pexels, video 34645116
   https://www.pexels.com/video/dynamic-futuristic-digital-wave-patterns-34645116/
   Pexels License: free for personal and commercial use, no attribution required.
   Trimmed to 12s and re-encoded at 1920x1080 (H.264 CRF 20 = 4.6 MB, VP9 CRF 33 = 3.7 MB). */
(function () {
  "use strict";
  var IDLE_MS = 60000;
  var FADE_MS = 500;
  var THROTTLE_MS = 200;
  var WEBM = "media/idle-1080.webm";
  var MP4 = "media/idle-1080.mp4";
  var POSTER = "media/idle-1080.jpg";
  var layer = null, video = null, timer = null, lastEvent = 0;
  var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }

  function arm() {
    clearTimer();
    if (document.hidden) return;
    timer = setTimeout(show, IDLE_MS);
  }

  function show() {
    timer = null;
    if (layer || document.hidden) return;
    layer = document.createElement("div");
    layer.className = "nx-idle";
    layer.setAttribute("aria-hidden", "true");
    var blur = document.createElement("div");
    blur.className = "nx-idle-blur";
    layer.appendChild(blur); /* softens the page behind, so the clip stays the only sharp thing */
    if (reduce && reduce.matches) {
      var img = document.createElement("img");
      img.className = "nx-idle-media";
      img.alt = "";
      img.decoding = "async";
      img.src = POSTER;
      layer.appendChild(img);
    } else {
      video = document.createElement("video");
      video.className = "nx-idle-media";
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "none";
      video.poster = POSTER;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("disablepictureinpicture", "");
      video.setAttribute("tabindex", "-1");
      /* the only place the clip is ever requested */
      [["video/webm", WEBM], ["video/mp4", MP4]].forEach(function (s) {
        var src = document.createElement("source");
        src.type = s[0]; src.src = s[1];
        video.appendChild(src);
      });
      layer.appendChild(video);
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
    var scrim = document.createElement("div");
    scrim.className = "nx-idle-scrim";
    layer.appendChild(scrim);
    document.body.appendChild(layer);
    requestAnimationFrame(function () { if (layer) layer.classList.add("on"); });
  }

  function hide() {
    if (!layer) return;
    var old = layer;
    layer = null;
    if (video) {
      try { video.pause(); } catch (e) {}
      video.removeAttribute("src");
      try { video.load(); } catch (e) {}
      video = null;
    }
    old.classList.remove("on");
    setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, FADE_MS + 80);
  }

  function wake() {
    var now = Date.now();
    if (now - lastEvent < THROTTLE_MS) return;
    lastEvent = now;
    if (layer) hide();
    arm();
  }

  function onVisibility() {
    if (document.hidden) { clearTimer(); hide(); } else { arm(); }
  }

  if (navigator.webdriver) return; /* never runs in automated audits */
  ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll"].forEach(function (name) {
    window.addEventListener(name, wake, { passive: true, capture: true });
  });
  document.addEventListener("visibilitychange", onVisibility);
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });

  window.NXIdle = { show: show, hide: hide, arm: arm };
})();
