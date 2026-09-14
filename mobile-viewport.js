// Runs synchronously in <head>, before layout and application initialization.
(() => {
  // The local phone preview can navigate from its bootstrap document to
  // index.html#section. Keep that iframe in touch layout after such in-frame
  // navigations; otherwise browser Back reinitializes the page as desktop.
  const forcedPhonePreview = window.parent !== window && window.frameElement?.id === 'preview';
  const touchDevice = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const narrowTouchScreen = window.innerWidth <= 1024 || Math.min(screen.width, screen.height) <= 1024;
  const touchLayout = forcedPhonePreview || (touchDevice && narrowTouchScreen);
  window.portfolioTouchLayout = touchLayout;
  if (!touchLayout) return;
  document.documentElement.classList.add('touch-layout');
  // A project-page return link creates a new history entry. Transfer the
  // saved homepage state before the loading gate and hero initialize.
  if (location.pathname === '/' || /\/index\.html$/.test(location.pathname)) {
    try {
      const snapshot = JSON.parse(sessionStorage.getItem('leeCodingMobileProjectReturn') || 'null');
      if (snapshot && Number.isFinite(snapshot.scrollY) && Date.now() - snapshot.savedAt < 30 * 60 * 1000) {
        history.replaceState({ ...history.state, leeCodingProjectReturn: snapshot }, '', location.href);
      }
    } catch {}
  }
  const viewport = document.querySelector('meta[name="viewport"]');
  // Keep the wide desktop composition, but stay below WebKit/Chromium's
  // minimum-scale viewport cap so the whole canvas actually fits the phone.
  // No scale limits: pinch zoom
  // remains native, and rotation does not overwrite a user-selected zoom.
  viewport.setAttribute('content', 'width=1440');
})();
