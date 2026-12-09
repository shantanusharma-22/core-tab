(() => {
  const W = window.CoreTabWatch;
  if (!W || window.__betterTabYouTube) return;
  window.__betterTabYouTube = true;

  const ART_KEY = 'watch:youtube-art';
  const watchId = () => {
    const m = location.pathname.match(/(?:^|\/)watch\/(.+)/);
    return m ? m[1] : null;
  };
  const seen = new Map(); // video id -> { title, ep }

  // Learn title → box art while browsing.
  let art = {};
  if (W.alive()) chrome.storage.local.get(ART_KEY).then((r) => { art = r[ART_KEY] || {}; }).catch(() => {});
  function learnArt() {
    if (watchId() || !W.alive()) return;
    for (const img of document.querySelectorAll('img, .yt-spec-rich-grid-media img, .video-title')) {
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
    // Try multiple selectors for the video title
    const box = document.querySelector('#title yt-formatted-string') ||
                document.querySelector('.full-width.css-1r6u4lT') ||
                document.querySelector('[id="video-title"]') ||
                document.querySelector('h1.ytd-watch-metadata');
    if (!box) return;
    const show = W.clean(box.textContent) || W.clean(box.innerText);
    if (show) seen.set(id, { title: show });
  }
  setInterval(readOverlay, 1000);

  W.start({
    service: 'youtube',
    settingKey: 'watchYouTube',
    video() {
      if (!watchId()) return null;
      // Find the main video element
      const vid = document.querySelector('video');
      if (!vid || !vid.currentTime) return null;
      return vid;
    },
    key: () => watchId() || '',
    async describe(video) {
      if (!video || !video.id) return null;
      readOverlay();
      const s = seen.get(video.id);
      // Try to get title from various places
      let title = '';
      const titleElem = document.querySelector('title') ||
                        document.querySelector('h1') ||
                        document.querySelector('[id="video-title"]');
      if (titleElem) {
        title = W.clean(titleElem.textContent || titleElem.innerText) || 'YouTube';
      }
      const ep = s?.ep ? W.parseEpisode(s.ep.replace(/^E(\d+)/, 'E$1 ')) : null;
      // Try to get poster from thumbnail
      let poster = '';
      const thumb = document.querySelector('img.yt-thumbnail');
      if (thumb && thumb.src) poster = thumb.src;
      return {
        title: title === 'YouTube' && !s ? 'YouTube' : title,
        ...(ep || {}),
        poster: poster || art[W.norm(title)] || '',
        url: `https://www.youtube.com/watch${video.id}`,
      };
    },
  });
})();