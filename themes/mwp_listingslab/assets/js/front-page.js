(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    // 1. Header dropdown & mobile drawer
    const dropdown = document.querySelector('[data-ll-dropdown]');
    if (dropdown) {
      const toggle = dropdown.querySelector('[data-ll-dropdown-toggle]');
      const menu = dropdown.querySelector('[data-ll-dropdown-menu]');
      if (toggle && menu) {
        toggle.addEventListener('click', () => {
          const open = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', open ? 'false' : 'true');
          menu.hidden = open;
        });
        document.addEventListener('click', (e) => {
          if (!dropdown.contains(e.target)) {
            toggle.setAttribute('aria-expanded', 'false');
            menu.hidden = true;
          }
        });
      }
    }

    const mobileToggle = document.querySelector('[data-ll-mobile-toggle]');
    const mobileDrawer = document.querySelector('[data-ll-mobile-drawer]');
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const open = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        mobileDrawer.hidden = open;
      });
    }

    // 2. Front Page Search & Filter
    const root = document.querySelector('[data-ll-front-page]');
    if (!root) {
      return;
    }

    const keywordInput = root.querySelector('[data-ll-keyword]');
    const locationInput = root.querySelector('[data-ll-location]');
    const keywordDropdown = root.querySelector('[data-ll-keyword-dropdown]');
    const locationDropdown = root.querySelector('[data-ll-location-dropdown]');
    const searchWrap = root.querySelector('[data-ll-search-wrap]');
    const searchForm = root.querySelector('[data-ll-search-form]');
    const resultsSection = root.querySelector('#directory-results');
    const resultsHeading = root.querySelector('[data-ll-results-heading]');
    const resetButtons = root.querySelectorAll('[data-ll-reset]');
    const noResults = root.querySelector('[data-ll-no-results]');
    const paginationNav = root.querySelector('[data-ll-pagination]');
    const cards = Array.from(root.querySelectorAll('[data-ll-card]'));
    const PER_PAGE = 12;
    let currentPage = 1;

    const renderPagination = (totalPages) => {
      if (!paginationNav) return;
      if (totalPages <= 1) {
        paginationNav.hidden = true;
        paginationNav.innerHTML = '';
        return;
      }

      paginationNav.hidden = false;
      paginationNav.innerHTML = '';

      const makeBtn = (label, page, { disabled = false, active = false, ariaLabel = '' } = {}) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'll-pagination__btn';
        btn.textContent = label;
        if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
        if (active) btn.setAttribute('aria-current', 'page');
        btn.disabled = disabled;
        if (!disabled && !active) {
          btn.addEventListener('click', () => {
            currentPage = page;
            applyFilter(true, false);
          });
        }
        return btn;
      };

      paginationNav.appendChild(
        makeBtn('Previous', currentPage - 1, {
          disabled: currentPage <= 1,
          ariaLabel: 'Previous page',
        })
      );

      const pages = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
      const sorted = Array.from(pages)
        .filter((p) => p >= 1 && p <= totalPages)
        .sort((a, b) => a - b);

      let prev = 0;
      sorted.forEach((p) => {
        if (prev && p - prev > 1) {
          const dots = document.createElement('span');
          dots.className = 'll-pagination__ellipsis';
          dots.setAttribute('aria-hidden', 'true');
          dots.textContent = '…';
          paginationNav.appendChild(dots);
        }
        paginationNav.appendChild(
          makeBtn(String(p), p, {
            active: p === currentPage,
            ariaLabel: `Page ${p}`,
          })
        );
        prev = p;
      });

      paginationNav.appendChild(
        makeBtn('Next', currentPage + 1, {
          disabled: currentPage >= totalPages,
          ariaLabel: 'Next page',
        })
      );
    };

    const applyFilter = (scrollToResults = false, resetPage = true) => {
      if (resetPage) {
        currentPage = 1;
      }
      const q = (keywordInput?.value || '').trim().toLowerCase();
      const loc = (locationInput?.value || '').trim().toLowerCase();

      const matched = [];
      cards.forEach((card) => {
        const blob = card.getAttribute('data-search') || '';
        const matchesQ = !q || blob.includes(q);
        const matchesLoc = !loc || blob.includes(loc);
        if (matchesQ && matchesLoc) {
          matched.push(card);
        } else {
          card.hidden = true;
        }
      });

      const totalPages = Math.max(1, Math.ceil(matched.length / PER_PAGE));
      if (currentPage > totalPages) currentPage = totalPages;

      const start = (currentPage - 1) * PER_PAGE;
      const end = start + PER_PAGE;
      matched.forEach((card, idx) => {
        card.hidden = idx < start || idx >= end;
      });

      const hasFilter = Boolean(q || loc);
      if (resultsHeading) {
        if (hasFilter) {
          const label = [keywordInput?.value.trim(), locationInput?.value.trim()]
            .filter(Boolean)
            .join(' in ');
          resultsHeading.textContent = `Showing results for "${label}" (${matched.length})`;
        } else {
          resultsHeading.textContent = 'Latest Listings';
        }
      }

      resetButtons.forEach((btn) => {
        if (btn.closest('.ll-no-results')) {
          return;
        }
        btn.hidden = !hasFilter;
      });

      if (noResults) {
        noResults.hidden = matched.length > 0;
      }

      renderPagination(totalPages);

      if (scrollToResults && resultsSection) {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    applyFilter(false, true);

    if (keywordInput && keywordDropdown) {
      keywordInput.addEventListener('focus', () => {
        keywordDropdown.hidden = false;
      });
      keywordInput.addEventListener('input', () => {
        keywordDropdown.hidden = false;
        applyFilter(false);
      });
    }

    if (locationInput && locationDropdown) {
      locationInput.addEventListener('focus', () => {
        locationDropdown.hidden = false;
      });
      locationInput.addEventListener('input', () => {
        locationDropdown.hidden = false;
        applyFilter(false);
      });
    }

    if (searchWrap) {
      document.addEventListener('click', (e) => {
        if (!searchWrap.contains(e.target)) {
          if (keywordDropdown) keywordDropdown.hidden = true;
          if (locationDropdown) locationDropdown.hidden = true;
        }
      });
    }

    root.querySelectorAll('[data-ll-trending]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (keywordInput) keywordInput.value = btn.getAttribute('data-ll-trending') || '';
        if (keywordDropdown) keywordDropdown.hidden = true;
        applyFilter(true);
      });
    });

    root.querySelectorAll('[data-ll-use-location]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locationInput) locationInput.value = btn.getAttribute('data-ll-use-location') || '';
        if (locationDropdown) locationDropdown.hidden = true;
        applyFilter(true);
      });
    });

    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (keywordDropdown) keywordDropdown.hidden = true;
        if (locationDropdown) locationDropdown.hidden = true;
        applyFilter(true);
      });
    }

    resetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (keywordInput) keywordInput.value = '';
        if (locationInput) locationInput.value = '';
        applyFilter(false);
      });
    });

    root.querySelectorAll('[data-ll-filter-location]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locationInput) locationInput.value = btn.getAttribute('data-ll-filter-location') || '';
        applyFilter(true);
      });
    });

    root.querySelectorAll('[data-ll-filter-keyword]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (keywordInput) keywordInput.value = btn.getAttribute('data-ll-filter-keyword') || '';
        applyFilter(true);
      });
    });

    // 3. Reviews Carousel
    const reviewCards = Array.from(root.querySelectorAll('[data-ll-review-card]'));
    const prevBtn = root.querySelector('[data-ll-rev-prev]');
    const nextBtn = root.querySelector('[data-ll-rev-next]');
    let reviewOffset = 0;

    const renderReviews = () => {
      if (reviewCards.length === 0) return;
      const visible = new Set([
        reviewOffset % reviewCards.length,
        (reviewOffset + 1) % reviewCards.length,
        (reviewOffset + 2) % reviewCards.length,
      ]);
      reviewCards.forEach((card, idx) => {
        card.hidden = !visible.has(idx);
      });
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        reviewOffset = (reviewOffset - 1 + reviewCards.length) % reviewCards.length;
        renderReviews();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        reviewOffset = (reviewOffset + 1) % reviewCards.length;
        renderReviews();
      });
    }

    // 4. Accordion (Own a Local Business)
    const accItems = Array.from(root.querySelectorAll('[data-ll-acc-item]'));
    accItems.forEach((item) => {
      const trigger = item.querySelector('[data-ll-acc-trigger]');
      const panel = item.querySelector('[data-ll-acc-panel]');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';
        accItems.forEach((other) => {
          const t = other.querySelector('[data-ll-acc-trigger]');
          const p = other.querySelector('[data-ll-acc-panel]');
          if (t && p) {
            t.setAttribute('aria-expanded', 'false');
            p.hidden = true;
            other.classList.remove('is-open');
          }
        });
        if (!isOpen) {
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
          item.classList.add('is-open');
        }
      });
    });
  });
})();
