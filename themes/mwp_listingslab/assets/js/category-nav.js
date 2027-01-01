(() => {
  'use strict';

  const CHEVRON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';

  const setExpanded = (button, panel, expanded) => {
    button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    panel.hidden = !expanded;
  };

  const initCategoryTree = (nav) => {
    const items = nav.querySelectorAll('.wp-block-categories-list .cat-item');
    items.forEach((item) => {
      const children = item.querySelector(':scope > ul.children');
      const link = item.querySelector(':scope > a');
      if (!children || !link) {
        return;
      }

      const row = document.createElement('div');
      row.className = 'll-cat-row';

      // Move the link and any inline count text node into the flex row.
      const nodesToMove = [];
      for (const node of Array.from(item.childNodes)) {
        if (node === children) {
          break;
        }
        nodesToMove.push(node);
      }

      item.insertBefore(row, children);
      nodesToMove.forEach((node) => row.appendChild(node));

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
      setExpanded(toggle, children, isActiveBranch);

      toggle.addEventListener('click', () => {
        const next = toggle.getAttribute('aria-expanded') !== 'true';
        setExpanded(toggle, children, next);
      });
    });
  };

  const initCategoryNav = (nav) => {
    const toggle = nav.querySelector('.ll-category-nav__toggle');
    const panel = nav.querySelector('.ll-category-nav__panel');
    if (!toggle || !panel) {
      return;
    }

    initCategoryTree(nav);
    setExpanded(toggle, panel, false);

    toggle.addEventListener('click', () => {
      const next = toggle.getAttribute('aria-expanded') !== 'true';
      setExpanded(toggle, panel, next);
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.ll-category-nav').forEach(initCategoryNav);
  });
})();
