/* FPL BG CUP GA4 - environment-scoped page tracking. */
(function () {
  'use strict';
  const productionId = 'G-QXM6DSSJVE';
  // Use only an independently configured GA4 test property here; never productionId.
  const testId = '';
  const { hostname, pathname } = window.location;
  const production = hostname === 'stanislaviv.github.io' && (pathname === '/fplbg-cup' || pathname.startsWith('/fplbg-cup/'));
  const test = hostname === 'stanislaviv.github.io' && (pathname === '/fplbg-cup-test' || pathname.startsWith('/fplbg-cup-test/'));
  const id = production ? productionId : (test && testId && testId !== productionId ? testId : '');
  if (!id) return; // Local previews and TEST do not send events to the production property.
  if (window.__fplbgGa4Initialized) return;
  window.__fplbgGa4Initialized = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(script);
})();
