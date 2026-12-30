/* INVAXIOM — Privacy-Conscious First-Party Conversion Analytics
 * - Zero cookies, zero third-party trackers, zero PII
 * - Honors Do Not Track (DNT) and Global Privacy Control (GPC)
 * - Emits structured funnel events to optional first-party endpoint via sendBeacon
 */
(function () {
  const STORAGE_KEY = 'invaxiom_funnel_session_v1';
  const dntEnabled =
    navigator.doNotTrack === '1' ||
    window.doNotTrack === '1' ||
    navigator.globalPrivacyControl === true;

  const endpointMeta = document.querySelector('meta[name="invaxiom-analytics-endpoint"]');
  const endpoint = endpointMeta ? endpointMeta.getAttribute('content') : '';

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      /* ignore storage restrictions */
    }
    return {
      startedAt: new Date().toISOString(),
      counts: {
        page_view: 0,
        product_engagement: 0,
        thesis_engagement: 0,
        cta_click: 0,
        checkout_initiated: 0,
        purchase_completed: 0,
        download_completed: 0
      },
      events: []
    };
  }

  function saveSession(state) {
    try {
      if (state.events.length > 80) {
        state.events = state.events.slice(-80);
      }
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore storage restrictions */
    }
  }

  function track(eventName, detail = {}) {
    if (dntEnabled) return { tracked: false, reason: 'respecting_dnt_gpc' };

    const state = loadSession();
    if (Object.prototype.hasOwnProperty.call(state.counts, eventName)) {
      state.counts[eventName] += 1;
    } else {
      state.counts[eventName] = (state.counts[eventName] || 0) + 1;
    }

    const sanitized = {
      event: String(eventName).slice(0, 64),
      path: window.location.pathname,
      ts: new Date().toISOString(),
      label: detail.label ? String(detail.label).slice(0, 96) : '',
      tier: detail.tier ? String(detail.tier).slice(0, 48) : '',
      scene: detail.scene ? String(detail.scene).slice(0, 48) : ''
    };
    state.events.push(sanitized);
    saveSession(state);

    if (endpoint && typeof navigator.sendBeacon === 'function') {
      try {
        const blob = new Blob([JSON.stringify(sanitized)], { type: 'application/json' });
        navigator.sendBeacon(endpoint, blob);
      } catch {
        /* non-blocking telemetry */
      }
    }

    return { tracked: true, event: sanitized };
  }

  function getSummary() {
    const state = loadSession();
    const views = Math.max(state.counts.page_view || 0, 1);
    const checkouts = state.counts.checkout_initiated || 0;
    const purchases = state.counts.purchase_completed || 0;
    return {
      privacyRespecting: true,
      dntActive: dntEnabled,
      counts: state.counts,
      rates: {
        checkoutRate: Number(((checkouts / views) * 100).toFixed(1)),
        purchaseRate: Number(((purchases / views) * 100).toFixed(1))
      },
      recentEvents: state.events.slice(-10)
    };
  }

  // Expose read/track API cleanly
  window.INVAXIOM_ANALYTICS = { track, getSummary };

  // Record initial page view
  track('page_view', { label: document.title });

  // Track declarative CTA clicks ([data-track-cta])
  document.addEventListener('click', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('[data-track-cta]') : null;
    if (!el) return;
    track('cta_click', {
      label: el.dataset.trackCta || el.textContent.trim(),
      tier: el.dataset.trackTier || ''
    });
  });

  // Track scene progression & Thesis engagement from invaxiom-scene.js
  const seenScenes = new Set();
  window.addEventListener('invaxiom:scene-change', (e) => {
    const sceneId = e.detail && e.detail.sceneId;
    if (!sceneId || seenScenes.has(sceneId)) return;
    seenScenes.add(sceneId);
    if (sceneId === 'scene-thesis') {
      track('thesis_engagement', { scene: sceneId, label: 'scene_thesis_viewed' });
    } else if (sceneId === 'scene-os' || sceneId === 'scene-guardian' || sceneId === 'scene-ecosystem') {
      track('product_engagement', { scene: sceneId, label: sceneId + '_viewed' });
    }
  });
})();
