// Meta Pixel (1450139054857031) + Full UTM Attribution Capture & Persistence

export const META_PIXEL_ID = '1450139054857031';
const UTM_STORAGE_KEY = 'apba_utm_attribution_v1';

const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'fbclid',
  'gclid',
  'ad_id',
  'adset_id',
  'campaign_id',
  'placement',
  'site_source_name',
];

export function captureUtmParams() {
  if (typeof window === 'undefined') return {};

  let stored = {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY) || localStorage.getItem(UTM_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch {
    stored = {};
  }

  const searchParams = new URLSearchParams(window.location.search);
  const incoming = {};

  TRACKED_PARAMS.forEach((key) => {
    const val = searchParams.get(key);
    if (val && val.trim()) {
      incoming[key] = val.trim();
    }
  });

  // Also grab any extra utm_* params dynamically
  for (const [key, val] of searchParams.entries()) {
    if (key.toLowerCase().startsWith('utm_') && val.trim()) {
      incoming[key] = val.trim();
    }
  }

  const merged = {
    ...stored,
    ...incoming,
    landing_url: stored.landing_url || window.location.href,
    referrer: stored.referrer || document.referrer || 'direct',
    last_seen_at: new Date().toISOString(),
  };

  try {
    const serialized = JSON.stringify(merged);
    sessionStorage.setItem(UTM_STORAGE_KEY, serialized);
    localStorage.setItem(UTM_STORAGE_KEY, serialized);
    window.__AUTOPILOT_UTMS__ = merged;
  } catch {
    // Ignore storage quota errors in restricted browsers
  }

  return merged;
}

export function getStoredUtms() {
  return captureUtmParams();
}

export function trackPixelEvent(eventName, params = {}, isCustom = false) {
  if (typeof window === 'undefined') return;
  const utms = getStoredUtms();
  const payload = {
    ...params,
    ...utms,
  };

  if (typeof window.fbq === 'function') {
    if (isCustom) {
      window.fbq('trackCustom', eventName, payload);
    } else {
      window.fbq('track', eventName, payload);
    }
  }
}

export function trackPageEngagement() {
  trackPixelEvent('ViewContent', {
    content_name: 'Auto Pilot Business AI Free Workshop',
    content_category: 'B2B AI Workshop',
    value: 0,
    currency: 'INR',
  });
}

export function trackOpenRegistration(sourceLabel = 'cta_button') {
  trackPixelEvent('InitiateCheckout', {
    content_name: 'Free Live Workshop Seat',
    content_category: 'B2B AI Workshop',
    cta_source: sourceLabel,
    value: 0,
    currency: 'INR',
  });
}

export function trackLeadComplete(formData) {
  const payload = {
    content_name: 'Auto Pilot Business AI Free Live Pass',
    content_category: 'B2B AI Workshop',
    value: 0,
    currency: 'INR',
    status: 'registered',
    company: formData.organization || '',
    employees: formData.employees || '',
    turnover: formData.turnover || '',
  };

  trackPixelEvent('Lead', payload);
  trackPixelEvent('CompleteRegistration', payload);
}
