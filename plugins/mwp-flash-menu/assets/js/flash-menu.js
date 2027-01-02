(() => {
  'use strict';

  const stage = document.getElementById('mwp-flash-menu-stage');
  const fab = document.getElementById('mwp-flash-menu-fab');
  const modernAuth = document.querySelector('modern-auth[flash-menu="true"]');
  if (!stage || (!fab && !modernAuth)) {
    return;
  }

  const swfSrc = stage.getAttribute('data-swf-src') || '';
  let isOpen = stage.getAttribute('data-default-open') === 'true';
  let closeTimer = null;

  const mountPlayer = () => {
    if (stage.querySelector('flash-player') || !swfSrc) {
      return;
    }
    const player = document.createElement('flash-player');
    player.setAttribute('src', swfSrc);
    player.setAttribute('scale-mode', 'exactFit');
    player.setAttribute('autoplay', 'true');
    player.setAttribute('loop', 'true');
    player.style.display = 'block';
    player.style.width = '100%';
    player.style.height = '100%';
    stage.appendChild(player);
  };

  const syncState = (open) => {
    if (modernAuth) {
      modernAuth.setAttribute('flash-menu-open', open ? 'true' : 'false');
    }
    if (fab) {
      const label = open ? 'Close Flash menu' : 'Open Flash menu';
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      fab.setAttribute('aria-label', label);
      fab.setAttribute('title', label);
    }
    if (document.body) {
      document.body.classList.toggle('mwp-flash-menu-open', Boolean(open));
    }
  };

  const openMenu = () => {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    isOpen = true;
    stage.hidden = false;
    stage.classList.remove('mwp-flash-menu-stage--closing');
    mountPlayer();
    syncState(true);
  };

  const closeMenu = () => {
    if (!isOpen && stage.hidden) {
      return;
    }
    isOpen = false;
    stage.classList.add('mwp-flash-menu-stage--closing');
    syncState(false);
    if (closeTimer) {
      window.clearTimeout(closeTimer);
    }
    closeTimer = window.setTimeout(() => {
      stage.hidden = true;
      const existing = stage.querySelector('flash-player');
      if (existing) {
        existing.remove();
      }
    }, 220);
  };

  syncState(isOpen);

  stage.addEventListener('flash:exit', closeMenu);

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  if (modernAuth) {
    modernAuth.addEventListener('modern-auth:flash-menu-toggle', toggleMenu);
  }

  if (fab) {
    fab.addEventListener('click', toggleMenu);
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen) {
        closeMenu();
        fab.focus();
      }
    });
  }
})();
