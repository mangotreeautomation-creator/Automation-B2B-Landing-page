// Meta Pixel (1450139054857031) + Full UTM Attribution Capture & Persistence
// Pixel Events Kept Strictly Minimal (Zero Duplicates):
// 1. PageView -> Fired once on initial load in index.html
// 2. SubscribedButtonClick -> Handled automatically by Meta Pixel on button clicks (no manual duplicate)
// 3. CompleteRegistration -> Fired strictly once on successful registration submit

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

export function trackCompleteRegistration(formData) {
  if (typeof window === 'undefined') return;
  // Guard against double-click or duplicate StrictMode firing in the same session
  if (window.__APBA_COMPLETE_REG_FIRED__) return;
  window.__APBA_COMPLETE_REG_FIRED__ = true;

  const utms = getStoredUtms();
  const payload = {
    content_name: 'Auto Pilot Business AI Free Live Pass',
    content_category: 'B2B AI Workshop',
    value: 0,
    currency: 'INR',
    status: 'registered',
    company: formData.organization || '',
    employees: formData.employees || '',
    turnover: formData.turnover || '',
    ...utms,
  };

  if (typeof window.fbq === 'function') {
    const eventId = `reg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    window.fbq('track', 'CompleteRegistration', payload, { eventID: eventId });
  }
}
