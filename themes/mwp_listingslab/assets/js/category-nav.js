(() => {
  'use strict';

  const CHEVRON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

  const setExpanded = (button, panel, expanded, item = null) => {
    button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    panel.hidden = !expanded;
    if (item) {
      item.classList.toggle('is-expanded', expanded);
    }
  };

  const formatCountNodes = (row) => {
    for (const node of Array.from(row.childNodes)) {
      if (node.nodeType !== Node.TEXT_NODE) {
        continue;
      }
      const match = node.textContent.match(/^\s*\((\d+)\)\s*$/);
      if (match) {
        const badge = document.createElement('span');
        badge.className = 'll-cat-count';
        badge.textContent = match[1];
        row.replaceChild(badge, node);
      } else if (!node.textContent.trim()) {
        node.remove();
      }
    }
  };

  const initCategoryTree = (nav) => {
    const items = nav.querySelectorAll('.wp-block-categories-list .cat-item');
    items.forEach((item) => {
      const children = item.querySelector(':scope > ul.children');
      const link = item.querySelector(':scope > a');
      if (!link) {
        return;
      }

      const row = document.createElement('div');
      row.className = 'll-cat-row';

      // Move the link and any inline count text node into the flex row.
      const nodesToMove = [];
      for (const node of Array.from(item.childNodes)) {
        if (children && node === children) {
          break;
        }
        nodesToMove.push(node);
      }

      if (children) {
        item.insertBefore(row, children);
      } else {
        item.appendChild(row);
      }
      nodesToMove.forEach((node) => row.appendChild(node));
      formatCountNodes(row);

      if (!children) {
        return;
      }

      item.classList.add('has-children');

      const isActiveBranch =
        item.classList.contains('current-cat') ||
        item.classList.contains('current-cat-parent') ||
        item.classList.contains('current-cat-ancestor') ||
        Boolean(item.querySelector('.current-cat'));

      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'll-cat-toggle';
      toggle.setAttribute('aria-label', `Toggle ${link.textContent.trim()} subcategories`);
      toggle.innerHTML = CHEVRON_SVG;

      row.appendChild(toggle);
      setExpanded(toggle, children, isActiveBranch, item);

      toggle.addEventListener('click', () => {
        const next = toggle.getAttribute('aria-expanded') !== 'true';
        setExpanded(toggle, children, next, item);
      });
    });
  };

  const initCategoryNav = (nav) => {
    initCategoryTree(nav);
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.ll-category-nav').forEach(initCategoryNav);

    document.querySelectorAll('[data-ll-health-accordion]').forEach((card) => {
      const toggle = card.querySelector('.ll-claim-score-card__toggle');
      const panelId = toggle?.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!toggle || !panel) {
        return;
      }
      toggle.addEventListener('click', () => {
        const next = toggle.getAttribute('aria-expanded') !== 'true';
        toggle.setAttribute('aria-expanded', next ? 'true' : 'false');
        panel.hidden = !next;
        card.classList.toggle('is-expanded', next);
      });
    });
  });
})();
