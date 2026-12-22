/* Animated backgrounds, drawn on <canvas data-fx="orbits|flow|dots|beams">.
   Colour comes from the CSS variable --fx (an "r,g,b" triplet), so each direction tints its own.
   One requestAnimationFrame loop, capped at about 30 redraws a second; it stops while the tab is hidden and draws a single
   still frame when the viewer asks for reduced motion. */
(function () {
  'use strict';
  var canvas = document.querySelector('canvas[data-fx]');
  if (!canvas) return;

  var W = 1920, H = 1080, TAU = Math.PI * 2;
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext('2d');
  var rgb = (getComputedStyle(document.documentElement).getPropertyValue('--fx') || '128,128,128').trim();
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ink(a) { return 'rgba(' + rgb + ',' + a + ')'; }
  // Repeatable pseudo-random numbers, so the background looks the same on every load.
  function rand(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  var effects = {
    /* Rings around a centre, each with a small body moving along it. */
    orbits: function (t) {
      var cx = +(canvas.dataset.cx || 960), cy = +(canvas.dataset.cy || 540);
      for (var i = 0; i < 6; i++) {
        var r = 210 + i * 150;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU);
        ctx.strokeStyle = ink(.09 - i * .008); ctx.lineWidth = 1.5; ctx.stroke();
        var a = t * (.22 - i * .025) * (i % 2 ? -1 : 1) + i * 1.7;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, 0, TAU);
        ctx.fillStyle = ink(.5); ctx.fill();
      }
    },
    /* Long lines that drift like a slow current. */
    flow: function (t) {
      for (var i = 0; i < 9; i++) {
        var base = 120 + i * 105, amp = 46 + rand(i) * 40, k = .0016 + rand(i + 9) * .0012;
        ctx.beginPath();
        for (var x = -20; x <= W + 20; x += 20) {
          var y = base + Math.sin(x * k + t * (.35 + rand(i + 3) * .25) + i) * amp
                       + Math.sin(x * k * 2.3 - t * .22 + i * 2) * amp * .35;
          if (x < 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ink(.07 + rand(i + 5) * .09); ctx.lineWidth = 1.6; ctx.stroke();
      }
    },
    /* A dot grid with a wave travelling through it. */
    dots: function (t) {
      var gap = 48, ox = 960 + Math.cos(t * .21) * 520, oy = 540 + Math.sin(t * .17) * 300;
      for (var y = gap / 2; y < H; y += gap) {
        for (var x = gap / 2; x < W; x += gap) {
          var d = Math.hypot(x - ox, y - oy);
          var wave = Math.max(0, Math.sin(d * .016 - t * 1.5));
          ctx.beginPath(); ctx.arc(x, y, 1.6 + wave * 2.6, 0, TAU);
          ctx.fillStyle = ink(.1 + wave * .26); ctx.fill();
        }
      }
    },
    /* A hairline grid with short beams of light running along its lines. */
    beams: function (t) {
      var gap = 96, x, y;
      ctx.lineWidth = 1; ctx.strokeStyle = ink(+(canvas.dataset.grid || .055)); ctx.beginPath();
      for (x = gap / 2; x < W; x += gap) { ctx.moveTo(x, 0); ctx.lineTo(x, H); }
      for (y = gap / 2 - 6; y < H; y += gap) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
      ctx.stroke();
      for (var i = 0; i < 9; i++) {
        var vertical = i % 3 === 0, span = vertical ? H : W, len = 240;
        var speed = 190 + rand(i) * 210;
        var lap = Math.floor((t * speed + rand(i + 20) * 4000) / (span + len * 2));
        var pos = (t * speed + rand(i + 20) * 4000) % (span + len * 2) - len;
        var lanes = Math.floor((vertical ? W : H) / gap);
        var lane = gap / 2 - (vertical ? 0 : 6) + Math.floor(rand(i * 7 + lap) * lanes) * gap;
        var g = vertical
          ? ctx.createLinearGradient(lane, pos - len, lane, pos)
          : ctx.createLinearGradient(W - pos + len, lane, W - pos, lane);   // runs right to left
        g.addColorStop(0, ink(0)); g.addColorStop(1, ink(.75));
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath();
        if (vertical) { ctx.moveTo(lane, pos - len); ctx.lineTo(lane, pos); }
        else { ctx.moveTo(W - pos + len, lane); ctx.lineTo(W - pos, lane); }
        ctx.stroke();
      }
    }
  };

  var draw = effects[canvas.dataset.fx];
  if (!draw) return;
  var running = false, last = -1000;
  // These backgrounds drift slowly, so 30 redraws a second is plenty and leaves the rest
  // of each second to the slide itself.
  function frame(ms) {
    if (ms - last >= 32) {
      last = ms;
      ctx.clearRect(0, 0, W, H);
      draw(ms / 1000);
    }
    running = !still && !document.hidden;
    if (running) requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && !running && !still) requestAnimationFrame(frame);
  });
  requestAnimationFrame(frame);
})();
