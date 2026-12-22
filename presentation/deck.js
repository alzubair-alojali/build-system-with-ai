/* Slide engine for the workshop deck. No dependencies.

   Markup contract
   - .stage > .slide                 one slide each
   - [data-step="n"]                 appears when the presenter reaches step n (gets .on, and .cur while it is the newest)
   - .slide[data-steps="n"]          forces a step count (used with a marker)
   - [data-marker][data-targets]     highlight that travels: data-targets="a|b|c" are
                                     data-node names, one per step
   - [data-node="name"]              map stage; gets .is-here / .is-done
   - [data-deck="index|total"]       slide counter text
   - .slide[data-kind="quiet"]       copied to <html data-kind>, so the page can hide the background

   Keys: Space, PageDown, ArrowDown, ArrowLeft, Enter = next (the deck reads right to left)
         PageUp, ArrowUp, ArrowRight, Backspace = back · Home/End · R replays · F fullscreen
         a number, then Enter = jump to that slide
         B = show or hide the break slide (.s-break), which is outside the running order
         P = presenter window (presenter.html). Letters are matched by key position, so any keyboard language works.

   index.html?embed=1 is the preview used inside the presenter window. */
(function () {
  'use strict';

  var W = 1920, H = 1080;
  var root = document.documentElement;
  var stage = document.querySelector('.stage');
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide:not(.s-break)'));
  var breakSlide = document.querySelector('.s-break'), onBreak = false;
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
      el.classList.toggle('cur', +el.dataset.step === n);
    });
    paintMarkers(slide, n);
  }

  // The break covers the current slide and its step; hiding it returns to exactly that point.
  function setBreak(on) {
    if (on === onBreak) return;
    onBreak = on;
    root.toggleAttribute('data-break', on);
    root.dataset.kind = on ? '' : slides[cur].dataset.kind || '';
    breakSlide.classList.toggle('is-active', on);
    slides[cur].classList.toggle('is-active', !on);
    if (!on) paintMarkers(slides[cur], step);
    emit('deck:break', { on: on });
  }

  function show(n, atStep) {
    setBreak(false);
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
      root.dataset.kind = slides[n].dataset.kind || '';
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
    if (onBreak) { setBreak(false); return; }
    if (step < maxStep(slides[cur])) show(cur, step + 1);
    else if (cur < slides.length - 1) show(cur + 1, 0);
  }
  function prev() {
    if (onBreak) { setBreak(false); return; }
    if (step > 0) show(cur, step - 1);
    else if (cur > 0) show(cur - 1, maxStep(slides[cur - 1]));
  }
  function replay() {
    if (onBreak) return;
    var s = slides[cur];
    s.classList.remove('is-active');
    void s.offsetWidth;
    s.classList.add('is-active');
    step = 0;
    paintSteps(s, 0);
    emit('deck:slide', { index: cur, slide: s, step: 0, back: false, replay: true });
  }

  // The stage always covers the whole window. Slides stay a centred 1920x1080 frame inside it, so a
  // screen that is not 16:9 gets more background instead of empty bars.
  function fit() {
    scale = Math.min(window.innerWidth / W, window.innerHeight / H);
    var sw = Math.ceil(window.innerWidth / scale), sh = Math.ceil(window.innerHeight / scale);
    stage.style.width = sw + 'px';
    stage.style.height = sh + 'px';
    stage.style.transform = 'translate(-50%, -50%) scale(' + scale + ')';
    emit('deck:fit', { width: sw, height: sh, scale: scale });
    if (cur > -1) paintMarkers(slides[cur], step);
  }

  var NEXT = [' ', 'PageDown', 'ArrowDown', 'ArrowLeft', 'Enter'];
  var PREV = ['PageUp', 'ArrowUp', 'ArrowRight', 'Backspace'];
  // Typing a slide number and pressing Enter jumps straight to it.
  var typed = '', typedAt = 0;
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) {
      typed = (Date.now() - typedAt < 2000 ? typed : '') + e.key;
      typedAt = Date.now();
      return;
    }
    if (e.key === 'Enter' && typed && Date.now() - typedAt < 2000) {
      e.preventDefault();
      show(parseInt(typed, 10) - 1, 0);
      typed = '';
      return;
    }
    typed = '';
    if (NEXT.indexOf(e.key) > -1) { e.preventDefault(); next(); }
    else if (PREV.indexOf(e.key) > -1) { e.preventDefault(); prev(); }
    else if (e.key === 'Home') show(0, 0);
    else if (e.key === 'End') show(slides.length - 1, 0);
    else if (e.code === 'KeyR') replay();
    else if (e.code === 'KeyB') setBreak(!onBreak);
    else if (e.code === 'KeyP') openPresenter();
    else if (e.code === 'KeyF') {
      if (document.fullscreenElement) document.exitFullscreen();
      else root.requestFullscreen();
    }
  });
  document.addEventListener('click', function (e) {
    var prompt = e.target.closest('.prompt');
    if (prompt) { copy(prompt); return; }
    if (e.target.closest('a, button')) return;
    next();
  });
  window.addEventListener('resize', fit);

  // The pointer disappears while the presenter is not moving it.
  var idle;
  document.addEventListener('mousemove', function () {
    document.body.classList.remove('is-idle');
    clearTimeout(idle);
    idle = setTimeout(function () { document.body.classList.add('is-idle'); }, 2500);
  });

  function copy(btn) {
    var text = btn.textContent.trim();
    function done() {
      btn.classList.add('copied');
      setTimeout(function () { btn.classList.remove('copied'); }, 1200);
    }
    btn.blur();
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
  }

  // The presenter window. It says hello every second, so the link survives a reload of either window.
  var embed = /[?&]embed/.test(location.search), presenter = null;
  function openPresenter() {
    if (!embed) presenter = window.open('presenter.html', 'deck-presenter', 'popup,width=1280,height=760');
  }
  function tell() {
    if (presenter && !presenter.closed) presenter.postMessage({ deck: 'state', index: cur, step: step, total: slides.length, onBreak: onBreak }, '*');
  }
  function clean(el) {
    if (!el) return '';
    var c = el.cloneNode(true);
    c.querySelectorAll('small, p, h3, em').forEach(function (n) { n.insertAdjacentText('beforebegin', ' '); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  // What the presenter is about to say: the title of a new slide, or whatever the next press reveals.
  function newest(sameSlide) {
    var s = slides[cur];
    if (!sameSlide) return clean(s.querySelector('h1, h2, blockquote'));
    var here = s.querySelector('.is-here'), out = here ? [clean(here)] : [];
    s.querySelectorAll('[data-step].cur:not(.prompt)').forEach(function (el) {
      var c = el.cloneNode(true);
      c.querySelectorAll('.no').forEach(function (n) { n.remove(); });
      if (clean(c)) out.push(clean(c));
    });
    return out.join(' · ');
  }
  window.addEventListener('message', function (e) {
    var m = e.data || {};
    if (embed) {
      if (m.deck !== 'show' || e.source !== window.parent) return;
      show(m.index, m.step);
      if (!m.ahead) { setBreak(!!m.onBreak); return; }
      if (m.onBreak) return;   // the next press only ends the break
      next();
      var same = cur === m.index;
      window.parent.postMessage({ deck: 'preview', sameSlide: same, end: same && step === m.step, text: newest(same) }, '*');
    } else if (m.deck === 'hello') { presenter = e.source; tell(); }
    else if (m.deck === 'next') next();
    else if (m.deck === 'prev') prev();
    else if (m.deck === 'break') setBreak(!onBreak);
  });
  if (!embed) { document.addEventListener('deck:slide', tell); document.addEventListener('deck:step', tell); document.addEventListener('deck:break', tell); }

  window.Deck = {
    next: next, prev: prev, show: show, place: place,
    scale: function () { return scale; },
    current: function () { return { index: cur, slide: slides[cur], step: step }; }
  };

  fit();
  show(clamp((parseInt(location.hash.slice(1), 10) || 1) - 1, 0, slides.length - 1), 0);
  // Fonts change text widths, so the marker is re-placed once they have loaded.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if (embed) window.parent.postMessage({ deck: 'ready' }, '*');
})();
