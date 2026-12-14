/**
 * MWP Reader frontend script.
 *
 * Opens a full-screen <dialog> over the active page and renders the
 * book metadata placeholder card centred in the viewport.
 */

(function () {
	'use strict';

	const config = window.mwpReaderConfig || {};
	const dialog = document.getElementById('mwp-reader-dialog');
	const viewportEl = document.getElementById('mwp-reader-viewport');
	const closeBtn = document.getElementById('mwp-reader-close');
	if (!dialog || !viewportEl || !closeBtn) {
		return;
	}

	let lastTrigger = null;
	let previousHtmlOverflow = '';
	let currentLoadToken = 0;
	let activeSharePanel = null;

	function parseBookMeta(trigger) {
		const fallback = {
			id: trigger.getAttribute('data-book-id') || '',
			slug: trigger.getAttribute('data-book-slug') || '',
			title: trigger.getAttribute('data-book-title') || 'Book Reader',
			subtitle: '',
			author: trigger.getAttribute('data-book-author') || '',
			publisher: '',
			language: '',
			version: '',
			year: '',
			status: '',
			icon: '',
			cover: '',
			ogImage: '',
			pdfUrl: trigger.getAttribute('data-pdf-url') || '',
			epubUrl: trigger.getAttribute('data-epub-url') || '',
			shareUrl: trigger.getAttribute('data-share-url') || '',
		};

		const raw = trigger.getAttribute('data-book-meta');
		if (!raw) {
			return fallback;
		}

		try {
			const parsed = JSON.parse(raw);
			return Object.assign(fallback, parsed && typeof parsed === 'object' ? parsed : {});
		} catch (_e) {
			return fallback;
		}
	}

	function createMediaFigure(labelText, src, altText, modifierClass) {
		const figure = document.createElement('figure');
		figure.className = `mwp-reader-card-media ${modifierClass}`;

		if (src) {
			const img = document.createElement('img');
			img.className = 'mwp-reader-card-media-img';
			img.src = src;
			img.alt = altText;
			img.loading = 'eager';
			figure.appendChild(img);
		} else {
			const empty = document.createElement('div');
			empty.className = 'mwp-reader-card-media-empty';
			empty.textContent = `No ${labelText.toLowerCase()}`;
			figure.appendChild(empty);
		}

		return figure;
	}

	function getDomainFromUrl(url) {
		if (!url) {
			return window.location.host || '';
		}
		try {
			return new URL(url, window.location.origin).host;
		} catch (_e) {
			return window.location.host || '';
		}
	}

	function createTwitterCard(meta) {
		const figure = document.createElement('figure');
		figure.className = 'mwp-reader-card-media mwp-reader-card-media--og';

		const card = document.createElement('div');
		card.className = 'mwp-reader-twitter-card';

		if (meta.ogImage) {
			const img = document.createElement('img');
			img.className = 'mwp-reader-twitter-card-img';
			img.src = meta.ogImage;
			img.alt = `${meta.title || 'Book'} share image`;
			img.loading = 'eager';
			card.appendChild(img);
		} else {
			const empty = document.createElement('div');
			empty.className = 'mwp-reader-card-media-empty';
			empty.textContent = 'No share image';
			card.appendChild(empty);
		}

		const body = document.createElement('div');
		body.className = 'mwp-reader-twitter-card-body';

		const title = document.createElement('div');
		title.className = 'mwp-reader-twitter-card-title';
		title.textContent = meta.title || 'Untitled Book';
		body.appendChild(title);

		const descText = meta.description || meta.subtitle || '';
		if (descText) {
			const desc = document.createElement('div');
			desc.className = 'mwp-reader-twitter-card-desc';
			desc.textContent = descText;
			body.appendChild(desc);
		}

		card.appendChild(body);
		figure.appendChild(card);

		return figure;
	}

	function renderMetadataPlaceholder(meta) {
		const restoreCloseFocus = document.activeElement === closeBtn;
		if (activeSharePanel && window.MwpReaderShare && typeof window.MwpReaderShare.unmount === 'function') {
			window.MwpReaderShare.unmount(activeSharePanel);
		}
		activeSharePanel = null;
		viewportEl.innerHTML = '';

		const card = document.createElement('article');
		card.className = 'mwp-reader-placeholder-card';

		const top = document.createElement('div');
		top.className = 'mwp-reader-card-header';

		const iconWrap = document.createElement('div');
		iconWrap.className = 'mwp-reader-card-icon-wrap';
		if (meta.icon) {
			const iconImg = document.createElement('img');
			iconImg.className = 'mwp-reader-card-icon';
			iconImg.src = meta.icon;
			iconImg.alt = `${meta.title || 'Book'} icon`;
			iconWrap.appendChild(iconImg);
		} else {
			const iconEmpty = document.createElement('div');
			iconEmpty.className = 'mwp-reader-card-icon-empty';
			iconEmpty.textContent = 'No icon';
			iconWrap.appendChild(iconEmpty);
		}
		top.appendChild(iconWrap);

		const headingGroup = document.createElement('div');
		headingGroup.className = 'mwp-reader-card-heading';

		const h3 = document.createElement('h3');
		h3.className = 'mwp-reader-card-title';
		h3.textContent = meta.title || 'Untitled Book';
		headingGroup.appendChild(h3);

		if (meta.author) {
			const byline = document.createElement('p');
			byline.className = 'mwp-reader-card-author';
			byline.textContent = `By ${meta.author}`;
			headingGroup.appendChild(byline);
		}

		top.appendChild(headingGroup);
		top.appendChild(closeBtn);
		card.appendChild(top);

		const visuals = document.createElement('div');
		visuals.className = 'mwp-reader-card-visuals';
		visuals.appendChild(createTwitterCard(meta));

		const sharePanel = document.createElement('div');
		sharePanel.className = 'mwp-reader-share-panel';
		visuals.appendChild(sharePanel);
		card.appendChild(visuals);

		if (window.MwpReaderShare && typeof window.MwpReaderShare.mount === 'function') {
			activeSharePanel = sharePanel;
			window.MwpReaderShare.mount(sharePanel, {
				url: meta.shareUrl || meta.permalink || window.location.href,
				title: meta.title || document.title || 'Book',
				description: meta.description || meta.subtitle || '',
			});
		}

		viewportEl.appendChild(card);
		if (restoreCloseFocus) {
			closeBtn.focus();
		}
	}

	async function fetchBookMeta(bookId, fallbackMeta, token) {
		if (!bookId || !config.restBase) {
			return;
		}
		try {
			const response = await fetch(`${config.restBase}${encodeURIComponent(bookId)}`, {
				credentials: 'same-origin',
			});
			if (!response.ok || token !== currentLoadToken) {
				return;
			}
			const remoteMeta = await response.json();
			if (token !== currentLoadToken || !remoteMeta || typeof remoteMeta !== 'object') {
				return;
			}
			renderMetadataPlaceholder(Object.assign({}, fallbackMeta, remoteMeta));
		} catch (_e) {
			// Keep the fallback trigger metadata if the REST request fails.
		}
	}

	function openDialog(trigger) {
		lastTrigger = trigger;
		currentLoadToken += 1;
		const token = currentLoadToken;
		const meta = parseBookMeta(trigger);

		renderMetadataPlaceholder(meta);
		viewportEl.scrollTop = 0;

		previousHtmlOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';

		if (typeof dialog.showModal === 'function') {
			if (!dialog.open) {
				dialog.showModal();
			}
		} else {
			dialog.setAttribute('open', '');
		}

		closeBtn.focus();
		fetchBookMeta(meta.id, meta, token);
	}

	function closeDialog() {
		currentLoadToken += 1;
		dialog.insertBefore(closeBtn, viewportEl);
		viewportEl.innerHTML = '';

		if (typeof dialog.close === 'function') {
			if (dialog.open) {
				dialog.close();
			}
		} else {
			dialog.removeAttribute('open');
		}

		document.documentElement.style.overflow = previousHtmlOverflow;
		if (lastTrigger && typeof lastTrigger.focus === 'function') {
			lastTrigger.focus();
		}
	}

	document.addEventListener('click', (event) => {
		const trigger = event.target.closest('.mwp-book-reader-trigger');
		if (!trigger) {
			return;
		}
		event.preventDefault();
		openDialog(trigger);
	});

	closeBtn.addEventListener('click', closeDialog);

	viewportEl.addEventListener('click', (event) => {
		if (event.target === viewportEl) {
			closeDialog();
		}
	});

	dialog.addEventListener('cancel', (event) => {
		event.preventDefault();
		closeDialog();
	});
})();
