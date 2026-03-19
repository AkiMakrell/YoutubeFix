// ============================================================
//  YoutubeFix — content script
// ============================================================

const style = document.createElement('style');
style.textContent = `
  /* --- Shorts --- */
  ytd-reel-shelf-renderer,
  ytd-rich-shelf-renderer[is-shorts],
  ytd-guide-entry-renderer:has(a[href="/shorts"]),
  ytd-mini-guide-entry-renderer:has(a[href="/shorts"]),
  yt-chip-cloud-chip-renderer:has(a[href*="shorts"]) { display: none !important; }

  /* --- Home feed suggestions --- */
  ytd-browse[page-subtype="home"] ytd-rich-grid-renderer { display: none !important; }

  /* --- Watch sidebar suggestions --- */
  ytd-watch-next-secondary-results-renderer,
  #secondary.ytd-watch-flexy { display: none !important; }

  /* Expand video column to fill the full width */
  #primary.ytd-watch-flexy {
    max-width: 100% !important;
    width: 100% !important;
  }
  ytd-watch-flexy[is-two-columns_] #primary.ytd-watch-flexy {
    max-width: 100% !important;
    width: 100% !important;
  }

  /* --- Autoplay end-screen overlay --- */
  .ytp-autonav-endscreen-upnext-container,
  .ytp-endscreen-content { display: none !important; }
`;
document.head.appendChild(style);

function hideElement(el) {
  el.style.setProperty('display', 'none', 'important');
}

// --- Shorts removal ---
function hideShortsContainer(link) {
  const cardContainer = link.closest(
    'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer'
  );
  let fallback = link.parentElement;
  while (fallback && !fallback.tagName.includes('-')) {
    fallback = fallback.parentElement;
  }
  hideElement(cardContainer || fallback || link);
}

function removeShorts() {
  document.querySelectorAll('ytd-reel-shelf-renderer, ytd-rich-shelf-renderer[is-shorts]')
    .forEach(hideElement);

  document.querySelectorAll('ytd-guide-entry-renderer, ytd-mini-guide-entry-renderer')
    .forEach(entry => {
      if (entry.querySelector('a[href="/shorts"], a[title="Shorts"]')) hideElement(entry);
    });

  document.querySelectorAll('a[href="/shorts"], a[href^="/shorts/"]')
    .forEach(hideShortsContainer);
}

// --- Autoplay toggle ---
function disableAutoplay() {
  const btn = document.querySelector('.ytp-autonav-toggle-button');
  if (btn && btn.getAttribute('aria-checked') === 'true') btn.click();
}

// --- Run everything ---
function applyFixes() {
  removeShorts();
  disableAutoplay();
}

applyFixes();
const observer = new MutationObserver(applyFixes);
observer.observe(document.body, { childList: true, subtree: true });

// Redirect home page to Subscriptions feed
if (window.location.pathname === '/' || window.location.pathname === '/feed/trending') {
  window.location.replace('https://www.youtube.com/feed/subscriptions');
}

// Redirect /shorts/ URLs to normal watch page
if (window.location.pathname.startsWith('/shorts/')) {
  const videoId = window.location.pathname.split('/shorts/')[1].split('?')[0];
  window.location.replace(`https://www.youtube.com/watch?v=${videoId}`);
}
