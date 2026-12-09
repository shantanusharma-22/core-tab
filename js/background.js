(function() {
  const MAX_RECENT = 20;
  const recentlyClosedKey = 'recentlyClosed';
  const internalProtocols = ['chrome://', 'edge://', 'chrome-extension://'];

  // Live map of tabId → {url, title, favIconUrl}
  const liveTabs = new Map();

  chrome.tabs.onCreated.addListener((tab) => {
    liveTabs.set(tab.id, {
      url: tab.url,
      title: tab.title,
      favIconUrl: tab.favIconUrl
    });
  });

  chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && liveTabs.has(tabId)) {
      liveTabs.set(tabId, {
        url: tab.url,
        title: tab.title,
        favIconUrl: tab.favIconUrl
      });
    }
  });

  chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
    const tab = liveTabs.get(tabId);
    if (!tab || !tab.url) {
      liveTabs.delete(tabId);
      return;
    }

    // Filter out internal URLs
    if (internalProtocols.some((p) => tab.url.startsWith(p))) {
      liveTabs.delete(tabId);
      return;
    }

    chrome.storage.local.get(recentlyClosedKey).then((r) => {
      let items = r[recentlyClosedKey] || [];
      items.push({
        url: tab.url,
        title: tab.title,
        favIconUrl: tab.favIconUrl,
        closedAt: Date.now()
      });
      // Sort newest first, cap at MAX_RECENT
      items = items.sort((a, b) => b.closedAt - a.closedAt).slice(0, MAX_RECENT);
      chrome.storage.local.set({ [recentlyClosedKey]: items });
    });

    liveTabs.delete(tabId);
  });
})();