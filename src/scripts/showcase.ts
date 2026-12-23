/**
 * Showcase-only script. Reusable kit behaviour lives in /kit/editorial.js
 * (header state, scroll progress, reveals, copy buttons, toggles, typewriter).
 */

/* ── Copy any value: [data-copy-value] (colour hex, font stack, token) ───────── */
function fallbackCopy(text: string): boolean {
	const area = document.createElement('textarea');
	area.value = text;
	area.setAttribute('readonly', '');
	area.style.position = 'fixed';
	area.style.opacity = '0';
	document.body.appendChild(area);
	area.select();
	let ok = false;
	try {
		ok = document.execCommand('copy');
	} catch {
		ok = false;
	}
	document.body.removeChild(area);
	return ok;
}

function writeClipboard(text: string): Promise<boolean> {
	if (navigator.clipboard && window.isSecureContext) {
		return navigator.clipboard.writeText(text).then(
			() => true,
			() => fallbackCopy(text),
		);
	}
	return Promise.resolve(fallbackCopy(text));
}

document.addEventListener('click', (event) => {
	const target = event.target as HTMLElement | null;
	const button = target?.closest<HTMLElement>('[data-copy-value]');
	if (!button) return;
	const value = button.getAttribute('data-copy-value') ?? '';
	if (!value) return;

	writeClipboard(value).then((ok) => {
		if (!ok) return;
		if (!button.dataset.copyLabel) button.dataset.copyLabel = button.textContent?.trim() ?? '';
		button.textContent = 'Copied ✓';
		button.setAttribute('data-copied', '');
		window.setTimeout(() => {
			button.textContent = button.dataset.copyLabel || '';
			button.removeAttribute('data-copied');
		}, 1400);
	});
});

/* ── Lazy-load Google Fonts for preset previews when they come near ────────── */
const fontNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-fonts]'));

if (fontNodes.length > 0) {
	const load = (el: HTMLElement) => {
		const url = el.dataset.fonts;
		if (!url) return;
		if (!document.querySelector(`link[data-font-loaded="${url}"]`)) {
			const link = document.createElement('link');
			link.rel = 'stylesheet';
			link.href = url;
			link.dataset.fontLoaded = url;
			document.head.appendChild(link);
		}
		el.removeAttribute('data-fonts');
	};

	if ('IntersectionObserver' in window) {
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					load(entry.target as HTMLElement);
					io.unobserve(entry.target);
				});
			},
			{ rootMargin: '700px 0px' },
		);
		fontNodes.forEach((el) => io.observe(el));
	} else {
		fontNodes.forEach(load);
	}
}

/* ── Replay buttons for the motion demos on /foundations ──────────────────── */
document.querySelectorAll<HTMLButtonElement>('[data-replay]').forEach((button) => {
	button.addEventListener('click', () => {
		const selector = button.dataset.replay;
		if (!selector) return;
		const target = document.querySelector<HTMLElement>(selector);
		if (!target) return;
		target.classList.remove('play');
		void target.offsetWidth; // restart the animation
		target.classList.add('play');
	});
});

/* ── Preset search + category filter on /themes ───────────────────────────── */
const search = document.querySelector<HTMLInputElement>('[data-preset-search]');

if (search) {
	const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-preset-card]'));
	const filters = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-preset-filter]'));
	const countEl = document.querySelector<HTMLElement>('[data-preset-count]');
	const emptyEl = document.querySelector<HTMLElement>('[data-preset-empty]');
	const clearEl = document.querySelector<HTMLButtonElement>('[data-preset-clear]');
	let activeCategory = 'All';

	const apply = () => {
		const query = search.value.trim().toLowerCase();
		const terms = query.split(/\s+/).filter(Boolean);
		let shown = 0;

		cards.forEach((card) => {
			const hay = (card.dataset.search ?? '').toLowerCase();
			const category = card.dataset.category ?? '';
			const inCategory = activeCategory === 'All' || category === activeCategory;
			const matchesQuery = terms.length === 0 || terms.every((term) => hay.includes(term));
			const visible = inCategory && matchesQuery;
			card.classList.toggle('is-hidden', !visible);
			if (visible) shown += 1;
		});

		if (countEl) countEl.textContent = `${shown} of ${cards.length} presets`;
		if (emptyEl) emptyEl.hidden = shown > 0;
		if (clearEl) clearEl.hidden = !query && activeCategory === 'All';
	};

	search.addEventListener('input', apply);

	filters.forEach((button) => {
		button.addEventListener('click', () => {
			activeCategory = button.dataset.presetFilter ?? 'All';
			filters.forEach((item) => {
				const active = item === button;
				item.classList.toggle('is-active', active);
				item.setAttribute('aria-pressed', String(active));
			});
			apply();
		});
	});

	if (clearEl) {
		clearEl.addEventListener('click', () => {
			search.value = '';
			activeCategory = 'All';
			filters.forEach((item) => {
				const active = (item.dataset.presetFilter ?? 'All') === 'All';
				item.classList.toggle('is-active', active);
				item.setAttribute('aria-pressed', String(active));
			});
			apply();
			search.focus();
		});
	}

	apply();
}

/* ── Keyboard shortcut: "/" focuses the preset search ─────────────────────── */
const searchInput = document.querySelector<HTMLInputElement>('[data-preset-search]');
if (searchInput) {
	document.addEventListener('keydown', (event) => {
		if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
		const target = event.target as HTMLElement | null;
		const tag = target?.tagName;
		if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) return;
		event.preventDefault();
		searchInput.focus();
		searchInput.select();
	});
}

/* ── Overview hero: live preset switcher ──────────────────────────────────── */
const heroButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-hero-preset]'));

if (heroButtons.length > 0) {
	const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-panel]'));

	const loadFonts = (panel: HTMLElement | undefined) => {
		const holder = panel?.querySelector<HTMLElement>('[data-fonts]');
		const url = holder?.dataset.fonts;
		if (!holder || !url) return;
		if (!document.querySelector(`link[data-font-loaded="${url}"]`)) {
			const link = document.createElement('link');
			link.rel = 'stylesheet';
			link.href = url;
			link.dataset.fontLoaded = url;
			document.head.appendChild(link);
		}
		holder.removeAttribute('data-fonts');
	};

	heroButtons.forEach((button) => {
		button.addEventListener('click', () => {
			const id = button.dataset.heroPreset;
			heroButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
			panels.forEach((panel) => panel.classList.toggle('is-hidden', panel.dataset.heroPanel !== id));
			loadFonts(panels.find((panel) => panel.dataset.heroPanel === id));
		});
	});
}
