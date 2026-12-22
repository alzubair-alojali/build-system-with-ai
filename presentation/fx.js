/* The animated background: faint rings that open slowly outwards from the centre.
   Drawn on <canvas data-fx>, in the colour of the CSS variable --fx (an "r,g,b" triplet).
   The canvas follows the stage size (deck.js announces it), so the rings reach the edges of any screen.
   One requestAnimationFrame loop, capped at about 30 redraws a second; it stops while the tab is hidden
   and draws a single still frame when the viewer asks for reduced motion. */
(function () {
  'use strict';
  var canvas = document.querySelector('canvas[data-fx]');
  if (!canvas) return;

  var W = 1920, H = 1080, TAU = Math.PI * 2, GAP = 150;
  var ctx = canvas.getContext('2d');
  var rgb = (getComputedStyle(document.documentElement).getPropertyValue('--fx') || '128,128,128').trim();
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]embed/.test(location.search);
  function ink(a) { return 'rgba(' + rgb + ',' + a + ')'; }

  function size(w, h) {
    W = w; H = h;
    canvas.width = w; canvas.height = h;
    if (still) draw(0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    var cx = W / 2, cy = H / 2, reach = Math.hypot(cx, cy);
    // The rings open outwards very slowly, like a ripple. Nothing travels across the slide,
    // so the background never lands on top of a word.
    var drift = (t * 9) % GAP;
    ctx.lineWidth = 1.5;
    for (var r = 120 + drift; r < reach; r += GAP) {
      var born = Math.min(1, (r - 120) / GAP);          // fades in as it leaves the centre
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU);
      ctx.strokeStyle = ink(.075 * born); ctx.stroke();
    }
  }

  var running = false, last = -1000;
  function frame(ms) {
    if (ms - last >= 32) { last = ms; draw(ms / 1000); }
    running = !still && !document.hidden;
    if (running) requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !running && !still) requestAnimationFrame(frame);
  });
  document.addEventListener('deck:fit', function (e) { size(e.detail.width, e.detail.height); });

  size(W, H);
  requestAnimationFrame(frame);
})();
