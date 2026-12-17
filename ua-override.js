// NetMirror Auto UA - Injected into the main world context at document_start
// Ensures client-side JS feature detection (navigator.userAgent, platform, touch points)
// seamlessly aligns with the network-level User-Agent header (/OS.Gatu v3.0).

(function() {
  if (!/^([a-z0-9-]+\.)?(net\d+\.cc|netmirror\.(app|cc))$/i.test(location.hostname)) return;

  const TARGET_UA = 'Mozilla/5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0';
  const TARGET_PLATFORM = 'Linux armv8l';
  const TARGET_APP_VERSION = '5.0 (Linux; Android 14; Mobile) /OS.Gatu v3.0';

  try {
    Object.defineProperty(navigator, 'userAgent', {
      get: () => TARGET_UA,
      configurable: true
    });

    Object.defineProperty(navigator, 'appVersion', {
      get: () => TARGET_APP_VERSION,
      configurable: true
    });

    Object.defineProperty(navigator, 'platform', {
      get: () => TARGET_PLATFORM,
      configurable: true
    });

    Object.defineProperty(navigator, 'maxTouchPoints', {
      get: () => 5,
      configurable: true
    });
  } catch (err) {
    // Non-fatal if page already sealed navigator properties
    console.debug('[NetMirror Extension] UA property patch notice:', err);
  }
})();
