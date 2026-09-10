// Runs synchronously in <head>, before layout and application initialization.
(() => {
  const touchDevice = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const narrowTouchScreen = window.innerWidth <= 1024 || Math.min(screen.width, screen.height) <= 1024;
  const touchLayout = touchDevice && narrowTouchScreen;
  window.portfolioTouchLayout = touchLayout;
  if (!touchLayout) return;
  document.documentElement.classList.add('touch-layout');
  const viewport = document.querySelector('meta[name="viewport"]');
  // Keep the wide desktop composition, but stay below WebKit/Chromium's
  // minimum-scale viewport cap so the whole canvas actually fits the phone.
  // No scale limits: pinch zoom
  // remains native, and rotation does not overwrite a user-selected zoom.
  viewport.setAttribute('content', 'width=1440');
})();
