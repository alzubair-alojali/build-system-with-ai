/* Portfolio v6 — page background motion (review option "bg").
   One fixed layer behind everything. Each option is quiet on purpose: low contrast,
   slow, and driven by the shared loop so it stops when the tab is hidden. */
(() => {
  const { state, loop, lerp, reduced } = window.V6;
  let layer, cleanup = [];

  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const pointer = { x: innerWidth / 2, y: innerHeight * 0.35, sx: innerWidth / 2, sy: innerHeight * 0.35 };
  const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; };
  addEventListener('pointermove', onMove, { passive: true });

  // canvas helper: sized to the viewport, capped DPR, redrawn by fn(ctx, w, h, t)
  const canvasLayer = (draw) => {
    const cv = document.createElement('canvas');
    layer.append(cv);
    const ctx = cv.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(1.5, devicePixelRatio || 1);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    addEventListener('resize', size);
    let ink = css('--ink'), accent = css('--accent');
    const recolor = () => { ink = css('--ink'); accent = css('--accent'); };
    const mo = new MutationObserver(recolor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-palette'] });
    const stop = loop(layer, (t) => { ctx.clearRect(0, 0, w, h); draw(ctx, w, h, t, ink, accent); });
    if (reduced) { ctx.clearRect(0, 0, w, h); draw(ctx, w, h, 0, ink, accent); }
    cleanup.push(stop, () => removeEventListener('resize', size), () => mo.disconnect());
  };

  const options = {
    1: () => {},

    // 2 — soft halo: three large, very light colour fields drifting slowly
    2: () => {
      layer.innerHTML = '<i class="bg-halo h1"></i><i class="bg-halo h2"></i><i class="bg-halo h3"></i>';
      const els = [...layer.children];
      const stop = loop(layer, () => {
        pointer.sx = lerp(pointer.sx, pointer.x, 0.03); pointer.sy = lerp(pointer.sy, pointer.y, 0.03);
        const dx = pointer.sx / innerWidth - 0.5, dy = pointer.sy / innerHeight - 0.5;
        const sy = scrollY * 0.04;
        els.forEach((el, i) => {
          const k = (i + 1) * 18;
          el.style.translate = `${dx * k}px ${dy * k - sy * (i + 1)}px`;
        });
      });
      cleanup.push(stop);
    },

    // 3 — flowing lines: soft horizontal waves, scroll nudges the phase
    3: () => canvasLayer((ctx, w, h, t, ink) => {
      const n = w < 700 ? 9 : 14;
      const s = scrollY * 0.0015;
      ctx.lineWidth = 1;
      ctx.strokeStyle = ink;
      for (let i = 0; i < n; i++) {
        const base = h * (0.18 + (i / (n - 1)) * 0.78);
        ctx.globalAlpha = 0.08 + 0.05 * Math.sin(i * 0.7 + 1);
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 18) {
          const u = x / w;
          const y = base
            + Math.sin(u * 4.2 + t * 0.00022 + i * 0.45 + s) * (h * 0.045)
            + Math.sin(u * 9.1 - t * 0.00016 + i * 0.9) * (h * 0.012);
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }),

    // 4 — grid that follows you: a faint grid, a brighter patch where the pointer is
    4: () => {
      layer.innerHTML = '<i class="bg-grid"></i><i class="bg-grid lit"></i>';
      const grids = [...layer.children];
      const lit = grids[1];
      const stop = loop(layer, () => {
        pointer.sx = lerp(pointer.sx, pointer.x, 0.09); pointer.sy = lerp(pointer.sy, pointer.y, 0.09);
        lit.style.setProperty('--gx', pointer.sx + 'px');
        lit.style.setProperty('--gy', pointer.sy + 'px');
        const y = -(scrollY * 0.25) % 64;
        grids.forEach((g) => { g.style.backgroundPosition = `center ${y}px`; });
      });
      cleanup.push(stop);
    },

    // 5 — orbits: thin rings turning slowly around the top of the page, one marker on each
    5: () => {
      const rings = [0.42, 0.62, 0.84, 1.08];
      layer.innerHTML = `<div class="bg-orbits">${rings.map((r, i) => `<div class="bg-orbit" style="--r:${r};--d:${70 + i * 24}s;--a:${i * 70}deg"><b></b></div>`).join('')}</div>`;
      const box = layer.firstElementChild;
      const stop = loop(layer, () => { box.style.translate = `0 ${-scrollY * 0.12}px`; });
      cleanup.push(stop);
    },

    // 6 — contour lines: nested organic rings that slowly breathe, like a topographic map
    6: () => canvasLayer((ctx, w, h, t, ink, accent) => {
      const cx = w * 0.82, cy = h * 0.2 - scrollY * 0.08;
      const R = Math.max(w, h) * 0.075;
      const rings = 11;
      for (let k = 1; k <= rings; k++) {
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 60) {
          const wob = Math.sin(a * 3 + t * 0.00018 + k * 0.35) * 0.09
            + Math.sin(a * 5 - t * 0.00013 + k * 0.6) * 0.05
            + Math.sin(a * 2 + t * 0.0001) * 0.07;
          const r = R * k * (1 + wob);
          const x = cx + Math.cos(a) * r * 1.15, y = cy + Math.sin(a) * r;
          a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = k === 4 ? accent : ink;
        ctx.globalAlpha = k === 4 ? 0.22 : 0.075;
        ctx.lineWidth = k === 4 ? 1.4 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    })
  };

  const render = () => {
    cleanup.forEach((f) => f && f()); cleanup = [];
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'bgfx';
      layer.setAttribute('aria-hidden', 'true');
      document.body.prepend(layer);
    }
    layer.innerHTML = '';
    const v = state.v.bg || 1;
    layer.dataset.v = v;
    (options[v] || options[1])();
  };

  window.BG = { render };
})();
