// Run before styles paint: preserve a visitor's choice without a theme flash.
(() => {
  const meta = document.querySelector('meta[name="theme-color"]');
  const midnightColor = meta.content;
  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    meta.content = theme === 'light' ? meta.dataset.lightColor : midnightColor;
  };

  let choice;
  try { choice = localStorage.getItem('portfolio-theme'); } catch {}
  applyTheme(choice === 'dark' ? 'dark' : 'light');

  // Play once on a direct homepage visit. Never delay a deep link or navigation.
  if (!location.hash && document.currentScript.hasAttribute('data-home') &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      if (!sessionStorage.getItem('pk-intro')) {
        sessionStorage.setItem('pk-intro','1');
        const root = document.documentElement;
        root.dataset.loading = '';
        const dismiss = () => root.removeAttribute('data-loading');
        for (const event of ['keydown','pointerdown','wheel','touchstart']) {
          addEventListener(event,dismiss,{once:true,passive:true});
        }
        setTimeout(dismiss,1600);
      }
    } catch {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (!toggle) return;
    const updateToggle = () => {
      toggle.setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    };
    updateToggle();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('portfolio-theme', theme); } catch {}
      applyTheme(theme);
      updateToggle();
    });
  }, { once: true });
})();
