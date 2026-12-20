(function () {
  const MAX_RECENT = 10;
  const recentlyClosedKey = 'recentlyClosed';
  const internalProtocols = ['chrome://', 'edge://', 'chrome-extension://', 'about:'];

  // Live map of tabId → { url, title, favIconUrl, thumb }
  const liveTabs = new Map();
  const lastCap = new Map(); // tabId → timestamp (throttle captures)

  const isInternal = (url) => !url || internalProtocols.some((p) => url.startsWith(p));

  function trackTab(tab) {
    if (!tab?.id || isInternal(tab.url)) return;
    const prev = liveTabs.get(tab.id) || {};
    liveTabs.set(tab.id, {
      url: tab.url,
      title: tab.title || prev.title || '',
      favIconUrl: tab.favIconUrl || prev.favIconUrl || '',
      thumb: prev.url === tab.url ? prev.thumb : '',
    });
  }

  function captureTab(tabId, windowId) {
    const now = Date.now();
    if (now - (lastCap.get(tabId) || 0) < 2500) return;
    lastCap.set(tabId, now);
    chrome.tabs.get(tabId, (tab) => {
      if (chrome.runtime.lastError || !tab || !tab.active || isInternal(tab.url)) return;
      trackTab(tab);
      chrome.tabs.captureVisibleTab(windowId ?? tab.windowId, { format: 'jpeg', quality: 32 }, (dataUrl) => {
        if (chrome.runtime.lastError || !dataUrl) return;
        const cur = liveTabs.get(tabId);
        if (cur && cur.url === tab.url) cur.thumb = dataUrl;
      });
    });
  }

  chrome.tabs.onCreated.addListener(trackTab);

  chrome.tabs.onActivated.addListener(({ tabId, windowId }) => {
    captureTab(tabId, windowId);
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (isInternal(tab.url)) { liveTabs.delete(tabId); return; }
    trackTab(tab);
    if (changeInfo.status === 'complete' && tab.active) captureTab(tabId, tab.windowId);
  });

  chrome.tabs.onRemoved.addListener((tabId) => {
    const tab = liveTabs.get(tabId);
    liveTabs.delete(tabId);
    lastCap.delete(tabId);
    if (!tab || isInternal(tab.url)) return;

    chrome.storage.local.get(recentlyClosedKey).then((r) => {
      let items = (r[recentlyClosedKey] || []).filter((x) => x.url !== tab.url);
      items.unshift({
        url: tab.url,
        title: tab.title,
        favIconUrl: tab.favIconUrl,
        thumb: tab.thumb || '',
        closedAt: Date.now(),
      });
      items = items.sort((a, b) => b.closedAt - a.closedAt).slice(0, MAX_RECENT);
      chrome.storage.local.set({ [recentlyClosedKey]: items });
    });
  });

  // Seed tabs that were already open when the extension started/reloaded.
  chrome.tabs.query({}).then((tabs) => {
    for (const tab of tabs) {
      trackTab(tab);
      if (tab.active) captureTab(tab.id, tab.windowId);
    }
  }).catch(() => {});
})();
