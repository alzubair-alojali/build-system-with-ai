/* Shared slide engine for the design directions. No dependencies.

   Markup contract
   - .stage > .slide                 one slide each
   - [data-step="n"]                 appears when the presenter reaches step n (gets .on)
   - .slide[data-steps="n"]          forces a step count (used with a marker)
   - [data-marker][data-targets]     highlight that travels: data-targets="a|b|c" are
                                     data-node names, one per step
   - [data-node="name"]              map stage; gets .is-here / .is-done
   - [data-deck="index|total"]       slide counter text

   Keys: Space, PageDown, ArrowDown, ArrowLeft, Enter = next (the deck reads right to left)
         PageUp, ArrowUp, ArrowRight, Backspace = back · Home/End · R replays · F fullscreen */
(function () {
  'use strict';

  var W = 1920, H = 1080;
  var root = document.documentElement;
  var stage = document.querySelector('.stage');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var cur = -1, step = 0, scale = 1;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function emit(name, detail) { document.dispatchEvent(new CustomEvent(name, { detail: detail })); }

  function maxStep(slide) {
    var m = +(slide.dataset.steps || 0);
    slide.querySelectorAll('[data-step]').forEach(function (el) { m = Math.max(m, +el.dataset.step); });
    return m;
  }

  function place(marker, target, padPx) {
    var host = marker.offsetParent;
    if (!host || !target) return;
    var p = host.getBoundingClientRect(), t = target.getBoundingClientRect();
    padPx = padPx || 0;
    marker.style.width = (t.width / scale + padPx * 2) + 'px';
    marker.style.height = (t.height / scale + padPx * 2) + 'px';
    marker.style.transform =
      'translate(' + ((t.left - p.left) / scale - padPx) + 'px,' + ((t.top - p.top) / scale - padPx) + 'px)';
  }

  function paintMarkers(slide, n) {
    slide.querySelectorAll('[data-marker]').forEach(function (marker) {
      var names = (marker.dataset.targets || '').split('|');
      var name = names[Math.min(n, names.length) - 1];
      var nodes = Array.prototype.slice.call(slide.querySelectorAll('[data-node]'));
      var here = name ? slide.querySelector('[data-node="' + name + '"]') : null;
      var hereAt = nodes.indexOf(here);
      nodes.forEach(function (node, k) {
        node.classList.toggle('is-here', node === here);
        node.classList.toggle('is-done', hereAt > -1 && k < hereAt);
      });
      // A node can name a smaller part of itself as the thing to highlight.
      var anchor = here ? (here.querySelector('[data-anchor]') || here) : null;
      var padPx = +(marker.dataset.pad || 0);
      if (anchor && !marker.classList.contains('is-on')) {
        // First appearance: land on the stage directly, without travelling from the corner.
        marker.style.transition = 'none';
        place(marker, anchor, padPx);
        void marker.offsetWidth;
        marker.style.transition = '';
      } else if (anchor) {
        place(marker, anchor, padPx);
      }
      marker.classList.toggle('is-on', !!here);
    });
  }

  function paintSteps(slide, n) {
    slide.dataset.at = n;
    slide.querySelectorAll('[data-step]').forEach(function (el) {
      el.classList.toggle('on', +el.dataset.step <= n);
    });
    paintMarkers(slide, n);
  }

  function show(n, atStep) {
    n = clamp(n, 0, slides.length - 1);
    var changed = n !== cur, back = n < cur;
    if (changed) {
      root.dataset.dir = back ? 'back' : 'fwd';
      slides.forEach(function (s, k) {
        s.classList.toggle('is-active', k === n);
        s.classList.toggle('is-past', k < n);
        s.classList.toggle('is-future', k > n);
        if (k !== n) paintSteps(s, 0);
      });
      cur = n;
      root.dataset.slide = n + 1;
      root.style.setProperty('--deck-progress', slides.length > 1 ? n / (slides.length - 1) : 1);
      document.querySelectorAll('[data-deck="index"]').forEach(function (el) { el.textContent = pad(n + 1); });
      document.querySelectorAll('[data-deck="total"]').forEach(function (el) { el.textContent = pad(slides.length); });
      history.replaceState(null, '', '#' + (n + 1));
    }
    step = clamp(atStep, 0, maxStep(slides[n]));
    paintSteps(slides[n], step);
    emit(changed ? 'deck:slide' : 'deck:step', { index: n, slide: slides[n], step: step, back: back });
  }

  function next() {
    if (step < maxStep(slides[cur])) show(cur, step + 1);
    else if (cur < slides.length - 1) show(cur + 1, 0);
  }
  function prev() {
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, maxStep(slides[cur - 1]));
  }
  function replay() {
    var s = slides[cur];
    s.classList.remove('is-active');
    void s.offsetWidth;
    s.classList.add('is-active');
    step = 0;
    paintSteps(s, 0);
    emit('deck:slide', { index: cur, slide: s, step: 0, back: false, replay: true });
  }

  function fit() {
    scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    stage.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    if (cur > -1) paintMarkers(slides[cur], step);
  }

  var NEXT = [' ', 'PageDown', 'ArrowDown', 'ArrowLeft', 'Enter'];
  var PREV = ['PageUp', 'ArrowUp', 'ArrowRight', 'Backspace'];
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (NEXT.indexOf(e.key) > -1) { e.preventDefault(); next(); }
    else if (PREV.indexOf(e.key) > -1) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') show(0, 0);
    else if (e.key === 'End') show(slides.length - 1, 0);
    else if (e.key === 'r' || e.key === 'R') replay();
    else if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen();
      else root.requestFullscreen();
    }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) return;
    next();
  });
  window.addEventListener('resize', fit);

  window.Deck = {
    next: next, prev: prev, show: show, place: place,
    scale: function () { return scale; },
    current: function () { return { index: cur, slide: slides[cur], step: step }; }
  };

  fit();
  show(clamp((parseInt(location.hash.slice(1), 10) || 1) - 1, 0, slides.length - 1), 0);
  // Fonts change text widths, so the marker is re-placed once they have loaded.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
})();
