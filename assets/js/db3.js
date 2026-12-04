/* DeviceBee v3 front end: dot spheres, app showcase, live steps, service cards, projects rail, phone menu. No dependencies. */
(function () {
	'use strict';
	var d = document, root = d.documentElement;
	root.classList.add('db-js');
	var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
	var still = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
	var canHover = window.matchMedia('(hover:hover)').matches;

	/* rotating dot sphere, drawn only while on screen */
	function sphere(cv) {
		var c = cv.getContext('2d'), W = cv.width, R = W * 0.4, n = +cv.getAttribute('data-n') || 700, rgb = cv.getAttribute('data-rgb') || '255,255,255', pts = [], a = 0, vis = false, run = false;
		for (var i = 0; i < n; i++) { var y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), t = i * 2.399963; pts.push([Math.cos(t) * r, y, Math.sin(t) * r]); }
		function frame() {
			c.clearRect(0, 0, W, W);
			var s = Math.sin(a), k = Math.cos(a);
			for (var j = 0; j < n; j++) {
				var p = pts[j], x = p[0] * k + p[2] * s, z = p[2] * k - p[0] * s, yy = p[1] * 0.96 + z * 0.26, dd = (z + 1) / 2, q = 1.2 + dd * 3.4;
				c.fillStyle = 'rgba(' + rgb + ',' + (0.12 + dd * 0.8) + ')';
				c.fillRect(W / 2 + x * R - q / 2, W / 2 - yy * R - q / 2, q, q * 0.8);
			}
			a += 0.004;
			if (vis && !still) requestAnimationFrame(frame); else run = false;
		}
		new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis && !run) { run = true; requestAnimationFrame(frame); } }).observe(cv);
	}
	function init() {
		/* CTA sphere is injected so the section stays plain Elementor widgets */
		$$('.db-cta').forEach(function (el) { if (el.querySelector(':scope > .db-sph')) return; var cv = d.createElement('canvas'); cv.className = 'db-sph'; cv.width = cv.height = 560; cv.setAttribute('aria-hidden', 'true'); el.insertBefore(cv, el.firstChild); });
		$$('canvas.db-sph').forEach(sphere);

		/* hero app showcase */
		$$('[data-db=showcase]').forEach(function (w) {
			var tb = $$('.db-tabs button', w), im = $$('.db-shot img', w), cap = w.querySelector('.db-capn'), i = 0, t;
			function show(k) { i = k; tb.forEach(function (b, j) { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); }); im.forEach(function (m, j) { m.classList.toggle('on', j === k); }); if (cap) cap.textContent = tb[k].getAttribute('data-cap') || ''; }
			function auto() { clearInterval(t); if (!still && tb.length > 1) t = setInterval(function () { show((i + 1) % tb.length); }, +w.getAttribute('data-speed') || 3600); }
			tb.forEach(function (b, k) { b.addEventListener('click', function () { show(k); auto(); }); });
			auto();
		});

		/* hero live steps */
		$$('[data-db=steps]').forEach(function (w) {
			var st = $$('.db-stp', w), si = 0, sk = 0;
			if (!st.length || still) return;
			var pill = function (el, txt) { el.querySelector('.db-pill').textContent = txt; };
			setInterval(function () {
				var lis = $$('li', st[si]);
				if (sk < lis.length) { lis[sk++].classList.add('ok'); return; }
				st[si].classList.remove('on'); st[si].classList.add('done'); pill(st[si], 'Done'); si++; sk = 0;
				if (si >= st.length) { si = 0; st.forEach(function (s) { s.classList.remove('done'); pill(s, 'Waiting'); $$('li', s).forEach(function (l) { l.classList.remove('ok'); }); }); }
				st[si].classList.add('on'); pill(st[si], 'In progress');
			}, 900);
		});

		/* service cards: moving row highlight, reveal on phones when centred, soft parallax */
		$$('.db-mc').forEach(function (m, k) {
			var r = $$('.db-mr', m), i = 0; if (!r.length) return; r[0].classList.add('cur');
			if (!still) setInterval(function () { r[i].classList.remove('cur'); i = (i + 1) % r.length; r[i].classList.add('cur'); }, 1800 + k * 130);
		});
		if (!canHover) { var ao = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('act', e.isIntersecting); }); }, { threshold: 0.75 }); $$('.db-sc').forEach(function (s) { ao.observe(s); }); }
		var minis = $$('.db-mini'), tk = 0;
		if (minis.length && !still) window.addEventListener('scroll', function () {
			if (tk) return;
			tk = requestAnimationFrame(function () { tk = 0; var vh = window.innerHeight; minis.forEach(function (m) { var r = m.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return; m.style.setProperty('--p', ((r.top + r.height / 2) / vh - 0.5).toFixed(3)); }); });
		}, { passive: true });

		/* projects rail */
		$$('.db-railw').forEach(function (w) {
			var rail = w.querySelector('.db-rail'), fb = $$('.db-filters button', w);
			fb.forEach(function (b) { b.addEventListener('click', function () {
				var f = b.getAttribute('data-f');
				fb.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
				$$('.db-pj', rail).forEach(function (c) { c.classList.toggle('hide', f !== '*' && (c.getAttribute('data-c') || '').split(' ').indexOf(f) === -1); });
				rail.scrollTo({ left: 0, behavior: 'smooth' });
			}); });
			var step = function () { var c = rail.querySelector('.db-pj:not(.hide)'); return c ? c.getBoundingClientRect().width + 16 : 300; };
			var n = w.querySelector('.db-pn'), p = w.querySelector('.db-pp');
			if (n) n.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
			if (p) p.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
		});

		/* header state, phone bottom sheet */
		var nav = d.getElementById('db-nav');
		if (nav) { var on = function () { nav.classList.toggle('s', window.scrollY > 10); }; window.addEventListener('scroll', on, { passive: true }); on(); }
		var btn = d.getElementById('db-mbtn'), scrim = d.getElementById('db-scrim'), sheet = d.getElementById('db-sheet');
		var tog = function (o) { d.body.classList.toggle('db-open', o); if (btn) btn.setAttribute('aria-expanded', o ? 'true' : 'false'); };
		if (btn) btn.addEventListener('click', function () { tog(!d.body.classList.contains('db-open')); });
		if (scrim) scrim.addEventListener('click', function () { tog(false); });
		if (sheet) $$('a', sheet).forEach(function (a) { a.addEventListener('click', function () { tog(false); }); });
		d.addEventListener('keydown', function (e) { if (e.key === 'Escape') tog(false); });

		/* reveal on scroll */
		var io = new IntersectionObserver(function (es) { es.forEach(function (e, i) { if (e.isIntersecting) { setTimeout(function () { e.target.classList.add('in'); }, i * 90); io.unobserve(e.target); } }); }, { threshold: 0.12 });
		$$('.db-sc,.db-lg,.db-pj,.db-lc,.db-st').forEach(function (el) { el.classList.add('db-rv'); io.observe(el); });
	}
	if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
