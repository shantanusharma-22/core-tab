(() => {
  const W = window.CoreTabWatch;
  if (!W || window.__betterTabDisney) return;
  window.__betterTabDisney = true;

  const ART_KEY = 'watch:disney-art';
  const watchId = () => {
    const m = location.pathname.match(/\/espisode\/(\d+)/) || location.pathname.match(/\/watch\/(\d+)/);
    return m ? m[1] : null;
  };
  const seen = new Map(); // episode id -> { title, ep }

  // Learn title → box art while browsing.
  let art = {};
  if (W.alive()) chrome.storage.local.get(ART_KEY).then((r) => { art = r[ART_KEY] || {}; }).catch(() => {});
  function learnArt() {
    if (watchId() || !W.alive()) return;
    // Look for title cards and poster images
    for (const img of document.querySelectorAll('img, .card-image, .poster-img, img[src*="disney"]')) {
      const t = W.norm(img.alt || img.getAttribute('alt') || img.title || '');
      const src = img.currentSrc || img.src;
      if (t && src && /^https?:/.test(src) && art[t] !== src) { art[t] = src; }
    }
    if (Object.keys(art).length > 0) {
      const keys = Object.keys(art);
      if (keys.length > 300) for (const k of keys.slice(0, keys.length - 300)) delete art[k];
      W.put({ [ART_KEY]: art });
    }
  }
  setInterval(learnArt, 4000);

  // Remember the title whenever the player shows it.
  function readOverlay() {
    const id = watchId();
    if (!id) return;
    // Try selectors for Disney+ title
    const box = document.querySelector('.full-episode-title') ||
                document.querySelector('.episode-title') ||
                document.querySelector('h1') ||
                document.querySelector('[data-testid="episode-title"]');
    if (!box) return;
    const show = W.clean(box.textContent) || W.clean(box.innerText);
    if (show) seen.set(id, { title: show });
  }
  setInterval(readOverlay, 1000);

  W.start({
    service: 'disney',
    settingKey: 'watchDisney',
    video() {
      if (!watchId()) return null;
      // Find the video element on Disney+
      const vid = document.querySelector('video');
      if (!vid || !vid.currentTime) return null;
      return vid;
    },
    key: () => watchId() || '',
    async describe(video) {
      if (!video || !video.id) return null;
      readOverlay();
      const s = seen.get(video.id);
      let title = '';
      const titleElem = document.querySelector('h1') ||
                       document.querySelector('.full-episode-title');
      if (titleElem) {
        title = W.clean(titleElem.textContent || titleElem.innerText) || 'Disney+';
      }
      const ep = s?.ep ? W.parseEpisode(s.ep.replace(/^E(\d+)/, 'E$1 ')) : null;
      let poster = '';
      const thumb = document.querySelector('img.thumbnail-img');
      if (thumb && thumb.src) poster = thumb.src;
      return {
        title: title === 'Disney+' && !s ? 'Disney+' : title,
        ...(ep || {}),
        poster: poster || art[W.norm(title)] || '',
        url: `https://www.disneyplus.com${video.id}`,
      };
    },
  });
})();