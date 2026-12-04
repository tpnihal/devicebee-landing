/* DeviceBee Core front-end: sticky header state, mobile menu, project filters, enquiry form. No dependencies. */
(function () {
	'use strict';
	var header = document.getElementById('site-header');
	if (header) {
		var setH = function () { document.documentElement.style.setProperty('--dbc-head-h', header.getBoundingClientRect().bottom + 'px'); };
		var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', setH, { passive: true });
		onScroll(); setH();
	}

	document.querySelectorAll('.dbc-nav').forEach(function (nav) {
		var btn = nav.querySelector('.dbc-nav__toggle');
		if (!btn) return;
		var close = function () { nav.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('dbc-menu-open'); };
		btn.addEventListener('click', function () {
			var open = !nav.classList.contains('is-open');
			if (header) document.documentElement.style.setProperty('--dbc-head-h', header.getBoundingClientRect().bottom + 'px');
			nav.classList.toggle('is-open', open);
			btn.setAttribute('aria-expanded', open ? 'true' : 'false');
			document.body.classList.toggle('dbc-menu-open', open);
		});
		nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
		document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
	});

	document.querySelectorAll('.dbc-filters').forEach(function (bar) {
		var grid = bar.nextElementSibling;
		bar.addEventListener('click', function (e) {
			var b = e.target.closest('button');
			if (!b || !grid) return;
			var f = b.getAttribute('data-filter');
			bar.querySelectorAll('button').forEach(function (x) { var on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
			grid.querySelectorAll('.dbc-pcard').forEach(function (c) {
				var cats = (c.getAttribute('data-cats') || '').split(' ');
				c.hidden = !(f === '*' || cats.indexOf(f) !== -1);
			});
		});
	});

	document.querySelectorAll('[data-dbc-form]').forEach(function (form) {
		var ts = form.querySelector('[name=ts]');
		if (ts) ts.value = Math.floor(Date.now() / 1000);
		var status = form.querySelector('.dbc-form__status');
		var btn = form.querySelector('[type=submit]');
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var ok = true;
			form.querySelectorAll('[required]').forEach(function (f) {
				var bad = !f.value.trim() || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
				f.setAttribute('aria-invalid', bad ? 'true' : 'false');
				if (bad && ok) { f.focus(); ok = false; }
			});
			if (!ok) { status.className = 'dbc-form__status is-err'; status.textContent = 'Please fill in the highlighted fields.'; return; }
			var data = new FormData(form);
			data.append('page', location.href);
			btn.disabled = true;
			status.className = 'dbc-form__status'; status.textContent = 'Sending…';
			fetch((window.dbcData && dbcData.ajax) || '/wp-admin/admin-ajax.php', { method: 'POST', body: data, credentials: 'same-origin' })
				.then(function (r) { return r.json(); })
				.then(function (r) {
					var msg = r && r.data && r.data.message;
					if (r && r.success) { form.reset(); status.className = 'dbc-form__status is-ok'; status.textContent = msg || 'Thank you!'; if (ts) ts.value = Math.floor(Date.now() / 1000) - 10; }
					else { status.className = 'dbc-form__status is-err'; status.textContent = msg || 'Something went wrong. Please call us.'; }
				})
				.catch(function () { status.className = 'dbc-form__status is-err'; status.textContent = 'Network error. Please call or WhatsApp us.'; })
				.then(function () { btn.disabled = false; });
		});
	});
})();
