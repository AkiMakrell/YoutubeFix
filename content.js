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
  ytd-search ytd-video-renderer:has(a[href*="/shorts/"]),
  ytd-search ytd-compact-video-renderer:has(a[href*="/shorts/"]),
  ytd-search ytd-grid-video-renderer:has(a[href*="/shorts/"]),
  ytd-search ytd-rich-item-renderer:has(a[href*="/shorts/"]),
  ytd-search yt-lockup-view-model:has(a[href*="/shorts/"]),
  ytd-search ytd-shorts-lockup-view-model,
  yt-chip-cloud-chip-renderer:has(a[href*="shorts"]) { display: none !important; }

  /* --- Home feed: hide all content, leaving only the search bar --- */
  html.ytf-is-home ytd-browse ytd-rich-grid-renderer,
  html.ytf-is-home ytd-browse #contents,
  html.ytf-is-home ytd-browse #header,
  html.ytf-is-home ytd-browse ytd-feed-filter-chip-bar-renderer { display: none !important; }

  /* Hide sidebar on home page */
  html.ytf-is-home #guide,
  html.ytf-is-home ytd-mini-guide-renderer,
  html.ytf-is-home app-drawer { display: none !important; }

  /* --- Home page: Google-style centered search --- */
  html.ytf-is-home #masthead-container {
    background: transparent !important;
    box-shadow: none !important;
    border-bottom: none !important;
    top: 35vh !important;
  }
  html.ytf-is-home #masthead {
    justify-content: center !important;
    padding: 0 !important;
  }
  html.ytf-is-home #masthead #start,
  html.ytf-is-home #masthead #end { display: none !important; }
  html.ytf-is-home #masthead #center {
    width: 55% !important;
    max-width: 720px !important;
    margin: 0 auto !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
  }
  html.ytf-is-home ytd-searchbox,
  html.ytf-is-home ytd-searchbox #search-form,
  html.ytf-is-home ytd-searchbox #container {
    width: 100% !important;
    max-width: none !important;
    height: 120px !important;
    border-radius: 60px !important;
  }
  html.ytf-is-home ytd-searchbox #search-input input {
    font-size: 28px !important;
    padding: 0 32px !important;
    height: 120px !important;
    line-height: 120px !important;
  }
  html.ytf-is-home ytd-searchbox #search-icon-legacy {
    border-radius: 0 60px 60px 0 !important;
    width: 100px !important;
  }
  /* Hide microphone button on home page */
  html.ytf-is-home #voice-search-button,
  html.ytf-is-home ytd-voice-search-button { display: none !important; }

  /* --- Home branding: hidden by default, shown only on home --- */
  .ytf-home-branding { display: none !important; }
  html.ytf-is-home .ytf-home-branding {
    display: flex !important;
    align-items: center;
    justify-content: center;
    gap: 14px;
    margin-bottom: 32px;
    width: 100%;
  }
  .ytf-truetube-label {
    color: #fff;
    font-size: 42px;
    font-weight: 700;
    font-family: Roboto, Arial, sans-serif;
    letter-spacing: -1px;
  }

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

  /* --- Red → Green recolor --- */
  /* CSS variables */
  :root, ytd-app {
    --yt-spec-call-to-action: #00b050 !important;
    --yt-spec-brand-button-background: #00b050 !important;
    --yt-spec-static-brand-red: #00b050 !important;
    --yt-spec-touch-response: rgba(0,176,80,0.1) !important;
  }

  /* Subscribe button */
  ytd-subscribe-button-renderer yt-button-shape button,
  tp-yt-paper-button#subscribe-button,
  ytd-subscribe-button-renderer button[subscribe-button-renderer] {
    background-color: #00b050 !important;
  }

  /* Video progress bar & scrubber */
  .ytp-play-progress,
  .ytp-play-progress.ytp-swatch-background-color,
  .ytp-swatch-background-color,
  .ytp-scrubber-button,
  .ytp-scrubber-button::before,
  .ytp-scrubber-container .ytp-scrubber-pull-indicator,
  .ytp-progress-bar .ytp-play-progress {
    background: #00b050 !important;
    background-color: #00b050 !important;
  }

  /* Override the CSS variable YouTube uses to color the player chrome */
  .html5-video-player,
  #movie_player,
  .ytp-chrome-bottom {
    --ytp-play-progress-color: #00b050 !important;
    --ytd-video-progress-ytd-player-bar-color: #00b050 !important;
  }

  /* Live badge */
  .ytp-live-badge,
  .badge-style-type-live-now-alternate,
  ytd-badge-supported-renderer .badge-style-type-live-now {
    background-color: #00b050 !important;
  }

  /* Notification & misc red icons/chips */
  yt-icon[icon="notifications_active"],
  ytd-notification-topbar-button-renderer[is-active] yt-icon,
  .yt-chip-cloud-chip-renderer[chip-style-type="STYLE_TYPE_DEFAULT_ACTIVE"],
  yt-chip-cloud-chip-renderer[aria-selected="true"] {
    color: #00b050 !important;
  }

  /* Red text (e.g. channel name on some pages, error states we want to keep green) */
  .yt-core-attributed-string--link-inherit-color[style*="color: rgb(255"],
  ytd-channel-name a:visited {
    color: #00b050 !important;
  }

  /* YouTube logo (red play-button background) */
  ytd-topbar-logo-renderer {
    filter: hue-rotate(120deg) saturate(1.5) !important;
  }

  /* --- "but better" label alignment --- */
  ytd-topbar-logo-renderer a#logo {
    display: inline-flex !important;
    align-items: center !important;
  }
  .ytf-better-label {
    color: #fff;
    font-size: 13px;
    font-weight: 500;
    font-family: Roboto, Arial, sans-serif;
    margin-left: -4px;
    line-height: 1;
    position: relative;
    top: 6px;
  }

  /* Thumbnail watch-progress bar */
  .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment,
  *:hover .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment,
  *:hover > .ytThumbnailOverlayProgressBarHostWatchedProgressBarSegment,
  .ytProgressBarLineProgressBarPlayed,
  .ytProgressBarPlayheadProgressBarPlayheadDot,
  [class*="InlinePlayer"][class*="Progress"],
  [class*="inlinePlayer"][class*="Progress"],
  [class*="InlinePlayerControls"][class*="Bar"] {
    background: #00b050 !important;
    background-color: #00b050 !important;
  }

  /* Notification count badge */
  .yt-spec-icon-badge-shape__badge,
  yt-icon-badge-shape .yt-spec-icon-badge-shape__badge {
    background-color: #00b050 !important;
  }
`;
document.head.appendChild(style);

function hideElement(el) {
  el.style.setProperty('display', 'none', 'important');
}

// --- Shorts removal ---
function isShortsHref(href) {
  return typeof href === 'string' && (href === '/shorts' || href.includes('/shorts/'));
}

function hideShortsContainer(link) {
  const cardContainer = link.closest(
    'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, yt-lockup-view-model, ytd-shorts-lockup-view-model, ytd-reel-item-renderer, ytd-reel-shelf-renderer'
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

  document.querySelectorAll('a[href="/shorts"], a[href^="/shorts/"], a[href*="/shorts/"]')
    .forEach(hideShortsContainer);

  document.querySelectorAll(
    'ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer, ytd-rich-item-renderer, yt-lockup-view-model, ytd-shorts-lockup-view-model'
  ).forEach(result => {
    const hasShortsLink = [...result.querySelectorAll('a[href]')].some(link =>
      isShortsHref(link.getAttribute('href'))
    );
    const hasShortsBadge = result.querySelector(
      'ytd-thumbnail-overlay-time-status-renderer[overlay-style="SHORTS"], [title="Shorts"]'
    );

    if (hasShortsLink || hasShortsBadge) {
      hideElement(result);
    }
  });
}

// --- Autoplay toggle ---
function disableAutoplay() {
  const btn = document.querySelector('.ytp-autonav-toggle-button');
  if (btn && btn.getAttribute('aria-checked') === 'true') btn.click();
}

// --- "YouTube but better" logo label + redirect to Subscriptions ---
function addLogoLabel() {
  const logoLink = document.querySelector('ytd-topbar-logo-renderer a#logo');
  if (logoLink && !logoLink.querySelector('.ytf-better-label')) {
    const label = document.createElement('span');
    label.className = 'ytf-better-label';
    label.textContent = 'but better';
    logoLink.appendChild(label);
  }
  if (logoLink && !logoLink.dataset.ytfRedirect) {
    logoLink.dataset.ytfRedirect = '1';
    logoLink.addEventListener('click', e => {
      e.preventDefault();
      window.location.href = 'https://www.youtube.com/';
    });
  }
}

// --- Home page branding: YouTube icon + "TrueTube" above search bar ---
function addHomeBranding() {
  const center = document.querySelector('#masthead #center');
  if (!center || center.querySelector('.ytf-home-branding')) return;
  const branding = document.createElement('div');
  branding.className = 'ytf-home-branding';
  branding.innerHTML = `
    <svg viewBox="0 0 68 48" height="52" xmlns="http://www.w3.org/2000/svg">
      <path d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55c-2.93.78-4.63 3.26-5.42 6.19C.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z" fill="#00b050"/>
      <path d="M45 24 27 14v20" fill="white"/>
    </svg>
    <span class="ytf-truetube-label">AkiTube</span>
  `;
  center.insertBefore(branding, center.firstChild);
}
function renameSubscriptionsHeading() {
  document.querySelectorAll('yt-formatted-string, h2, span').forEach(el => {
    if (el.childElementCount === 0 && el.textContent.trim().toLowerCase() === 'nyeste') {
      el.textContent = 'Videoer fra kanaler du abonnerer på';
    }
  });
}

// --- Run everything ---
function applyFixes() {
  removeShorts();
  disableAutoplay();
  addLogoLabel();
  addHomeBranding();
  renameSubscriptionsHeading();
}

// --- Fix hover progress dot via mouseover ---
document.addEventListener('mouseover', () => {
  document.querySelectorAll('.ytProgressBarPlayheadProgressBarPlayheadDot').forEach(el => {
    el.style.setProperty('background-color', '#00b050', 'important');
  });
});

// --- Toggle home class based on URL (drives all home-page CSS) ---
function updateHomeClass() {
  document.documentElement.classList.toggle('ytf-is-home', window.location.pathname === '/');
}
window.addEventListener('yt-navigate-finish', () => {
  updateHomeClass();
  applyFixes();
  // Retry after YouTube finishes re-rendering the masthead
  setTimeout(applyFixes, 400);
});
updateHomeClass();

applyFixes();
const observer = new MutationObserver(applyFixes);
observer.observe(document.body, { childList: true, subtree: true });

// Redirect /feed/trending to home (blank)
if (window.location.pathname === '/feed/trending') {
  window.location.replace('https://www.youtube.com/');
}

// Redirect /shorts/ URLs to normal watch page
if (window.location.pathname.startsWith('/shorts/')) {
  const videoId = window.location.pathname.split('/shorts/')[1].split('?')[0];
  window.location.replace(`https://www.youtube.com/watch?v=${videoId}`);
}
