/* ──────────────────────────────────────────────────────────────────────────
   The Editorial Kit — editorial.js
   Optional, dependency-free helpers. Everything is progressive enhancement:
   without this file the page is fully readable and every element stays visible.

   Hooks (all optional):
     <header class="site-header">            compact + shadow when scrolled
     <div class="scroll-progress" data-scroll-progress></div>   reading progress
     [data-reveal] / [data-reveal-group]     scroll-in reveals (staggered)
     [data-typewriter]                       typewriter text (value = full text)
     [data-copy]                             copy button (nearest figure's <code>)
     [data-toggle]                           aria-pressed toggle button (demo)
   ────────────────────────────────────────────────────────────────────────── */
(function () {
	'use strict';

	var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	var root = document.documentElement;

	/* ── Header state + reading progress (functional, runs with reduced motion) */
	var header = document.querySelector('.site-header');
	var bar = document.querySelector('[data-scroll-progress]');
	var ticking = false;

	function onScroll() {
		ticking = false;
		var y = window.scrollY || 0;
		if (header) {
			if (y > 12) header.setAttribute('data-scrolled', '');
			else header.removeAttribute('data-scrolled');
		}
		if (bar) {
			var max = document.documentElement.scrollHeight - window.innerHeight;
			var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
			bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
		}
	}

	function requestScroll() {
		if (ticking) return;
		ticking = true;
		window.requestAnimationFrame(onScroll);
	}

	window.addEventListener('scroll', requestScroll, { passive: true });
	window.addEventListener('resize', requestScroll, { passive: true });
	onScroll();

	/* ── Copy buttons ([data-copy]) ─────────────────────────────────────────── */
	document.querySelectorAll('[data-copy]').forEach(function (button) {
		var original = button.textContent;
		button.addEventListener('click', function () {
			var scope = button.closest('figure') || button.closest('[data-copy-scope]') || document;
			var code = scope.querySelector('code');
			if (!code) return;
			var text = code.textContent || '';
			var done = function () {
				button.textContent = 'Copied ✓';
				button.setAttribute('data-copied', '');
				window.setTimeout(function () {
					button.textContent = original;
					button.removeAttribute('data-copied');
				}, 1400);
			};
			if (navigator.clipboard && window.isSecureContext) {
				navigator.clipboard.writeText(text).then(done, function () {});
			} else {
				var range = document.createRange();
				range.selectNodeContents(code);
				var sel = window.getSelection();
				sel.removeAllRanges();
				sel.addRange(range);
				try { document.execCommand('copy'); done(); } catch (e) {}
				sel.removeAllRanges();
			}
		});
	});

	/* ── aria-pressed demo toggles ([data-toggle]) ──────────────────────────── */
	document.querySelectorAll('[data-toggle]').forEach(function (button) {
		button.addEventListener('click', function () {
			var on = button.getAttribute('aria-pressed') === 'true';
			button.setAttribute('aria-pressed', String(!on));
			button.classList.remove('pulse');
			void button.offsetWidth;
			button.classList.add('pulse');
		});
	});

	/* ── Everything below is skipped for reduced-motion users ───────────────── */
	if (reduceMotion) return;

	// Stagger groups: every direct child of [data-reveal-group] becomes a reveal item.
	document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
		Array.prototype.forEach.call(group.children, function (child, index) {
			if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', '');
			if (!child.style.getPropertyValue('--reveal-delay')) {
				child.style.setProperty('--reveal-delay', Math.min(index, 8) * 65 + 'ms');
			}
		});
	});

	root.classList.add('js-motion');

	var revealTargets = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

	if (!('IntersectionObserver' in window)) {
		revealTargets.forEach(function (el) { el.classList.add('is-in'); });
	} else {
		var revealObserver = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				entry.target.classList.add('is-in');
				revealObserver.unobserve(entry.target);
			});
		}, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
		revealTargets.forEach(function (el) { revealObserver.observe(el); });
	}

	// Typewriter ([data-typewriter] holds the full text in its attribute or content).
	var typewriters = Array.prototype.slice.call(document.querySelectorAll('[data-typewriter]'));

	function typeInto(el) {
		var full = el.getAttribute('data-typewriter') || el.textContent || '';
		if (!full) return;
		var duration = Math.min(1700, Math.max(650, full.length * 9));
		var started = performance.now();
		function step(now) {
			var p = Math.min(1, (now - started) / duration);
			el.textContent = full.slice(0, Math.ceil(full.length * p));
			if (p < 1) window.requestAnimationFrame(step);
			else el.textContent = full;
		}
		window.requestAnimationFrame(step);
	}

	typewriters.forEach(function (el) {
		el.textContent = '';
		if (!('IntersectionObserver' in window)) { typeInto(el); return; }
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				io.disconnect();
				typeInto(el);
			});
		}, { threshold: 0.35 });
		io.observe(el);
	});
})();
