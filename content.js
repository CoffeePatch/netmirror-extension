// NetMirror Helper - Content Script
// Automatically enables smooth mouse wheel horizontal scrolling and click-and-drag panning on mobile trays.

(function() {
  if (!/^([a-z0-9-]+\.)?(net\d+\.cc|netmirror\.(app|cc))$/i.test(location.hostname)) return;

  const TRAY_SELECTORS = [
    '.ott-apps',
    '.inner-mob-tray-container',
    '.top10-posts',
    '.audio_lang_list',
    '.tray-container',
    '.horizontal-tray',
    '.mob-trays'
  ].join(', ');

  // 1. Mouse wheel horizontal scrolling
  window.addEventListener('wheel', (e) => {
    const tray = e.target.closest(TRAY_SELECTORS);
    if (!tray) return;

    // Check if tray has horizontal overflow
    if (tray.scrollWidth <= tray.clientWidth) return;

    // Translate vertical wheel scroll to horizontal tray movement
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      tray.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  // 2. Click and Drag to Pan on desktop
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;
  let activeTray = null;
  let hasMoved = false;

  document.addEventListener('mousedown', (e) => {
    // Only trigger on primary left mouse button
    if (e.button !== 0) return;

    const tray = e.target.closest(TRAY_SELECTORS);
    if (!tray || tray.scrollWidth <= tray.clientWidth) return;

    // Don't intercept clicks directly on inputs, select, or buttons inside trays
    if (e.target.closest('input, select, textarea, button')) return;

    isDown = true;
    activeTray = tray;
    startX = e.pageX;
    scrollStart = tray.scrollLeft;
    hasMoved = false;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDown || !activeTray) return;

    const delta = e.pageX - startX;
    if (Math.abs(delta) > 4) {
      hasMoved = true;
      activeTray.scrollLeft = scrollStart - delta;
      activeTray.style.cursor = 'grabbing';
      activeTray.style.userSelect = 'none';
    }
  });

  const stopDrag = () => {
    if (!isDown) return;
    isDown = false;
    if (activeTray) {
      activeTray.style.cursor = '';
      activeTray.style.userSelect = '';
      activeTray = null;
    }
  };

  document.addEventListener('mouseup', (e) => {
    if (hasMoved) {
      // Prevent accidental triggering of links/post modals after panning
      const captureClick = (clickEvent) => {
        clickEvent.stopPropagation();
        clickEvent.preventDefault();
        window.removeEventListener('click', captureClick, true);
      };
      window.addEventListener('click', captureClick, true);
    }
    stopDrag();
  }, true);

  document.addEventListener('mouseleave', stopDrag);
})();
