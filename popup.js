document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('open-netmirror-btn');
  const copyBtn = document.getElementById('copy-ua-btn');
  const uaDisplay = document.getElementById('ua-display');

  const NETMIRROR_URL = 'https://net89.cc/mobile/home?app=1';

  if (openBtn) {
    openBtn.addEventListener('click', async () => {
      try {
        const candidates = await chrome.tabs.query({ url: ['*://*.cc/*', '*://*.netmirror.app/*'] });
        const tabs = candidates.filter((t) =>
          t.url && /^https?:\/\/([a-z0-9-]+\.)?(net\d+\.cc|netmirror\.(app|cc))(\/|$)/i.test(t.url)
        );
        if (tabs && tabs.length > 0) {
          // Focus existing tab
          await chrome.windows.update(tabs[0].windowId, { focused: true });
          await chrome.tabs.update(tabs[0].id, { active: true });
        } else {
          // Open new tab
          await chrome.tabs.create({ url: NETMIRROR_URL });
        }
      } catch {
        // Fallback
        window.open(NETMIRROR_URL, '_blank');
      }
    });
  }

  if (copyBtn && uaDisplay) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(uaDisplay.textContent.trim());
        copyBtn.textContent = 'Copied!';
        copyBtn.style.color = '#4ade80';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.style.color = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy UA', err);
      }
    });
  }
});
