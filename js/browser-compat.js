// Cross-browser extension API shim (Chrome, Edge, Brave, Firefox, Safari).
// Use `ext` instead of `chrome` when porting to non-Chromium browsers.
export const ext = globalThis.browser || globalThis.chrome || null;
export const isFirefox = typeof navigator !== 'undefined' && /Firefox\//.test(navigator.userAgent);
export const isSafari = typeof navigator !== 'undefined' && /Safari\//.test(navigator.userAgent) && !/Chrom(e|ium)\//.test(navigator.userAgent);

export const storage = ext?.storage?.local || null;
export const tabs = ext?.tabs || null;
export const windows = ext?.windows || null;

export async function requestHostPermission(origins) {
  if (!ext?.permissions?.request) return true;
  try {
    return await ext.permissions.request({ origins });
  } catch {
    return false;
  }
}
