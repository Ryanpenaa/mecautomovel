import type { MouseEvent } from "react";

export const TRACKUP_PRODUCT_ID = "a72d2d30-9dcc-451a-8c65-bd32fe3222c7";
export const TRACKUP_SCRIPT_URL = "https://painelpessoallow.lovable.app/trackup-site.js?product=" + TRACKUP_PRODUCT_ID;
export const TRACKUP_SCRIPT_ID = "mecautomovel-trackup";
export const TRACKING_CONSENT_KEY = "mecautomovel.tracking-consent.v1";

export type TrackingConsent = "granted" | "denied";
type PlanChoice = { url: string; value: number; currency: "EUR" };
type TrackUpWindow = Window & {
  __mecautomovelTrackingConsent?: TrackingConsent;
  trackupCheckoutUrl?: Record<string, (url: string) => string>;
  trackupPlanChoice?: Record<string, (choice: PlanChoice) => string>;
  __trackupPixelIds?: Record<string, boolean>;
  fbq?: ((...args: unknown[]) => void) & { callMethod?: unknown };
};

const trackWindow = () => window as TrackUpWindow;

// Runs before hydration on return visits, but never loads a tracker without
// the visitor's affirmative choice. The UI uses the same script ID.
export const trackUpBootstrap = `(function(w,d){
  try {
    if(w.localStorage.getItem(${JSON.stringify(TRACKING_CONSENT_KEY)})!=="granted")return;
    w.__mecautomovelTrackingConsent="granted";
    if(d.getElementById(${JSON.stringify(TRACKUP_SCRIPT_ID)}))return;
    var s=d.createElement("script");s.id=${JSON.stringify(TRACKUP_SCRIPT_ID)};
    s.async=true;s.src=${JSON.stringify(TRACKUP_SCRIPT_URL)};d.head.appendChild(s);
  }catch(_){}
})(window,document);`;

export function readTrackingConsent(): TrackingConsent | null {
  if (typeof window === "undefined") return null;
  if (trackWindow().__mecautomovelTrackingConsent) return trackWindow().__mecautomovelTrackingConsent!;
  try {
    const value = window.localStorage.getItem(TRACKING_CONSENT_KEY);
    if (value === "granted" || value === "denied") return value;
  } catch { /* Storage may be unavailable in private browsing. */ }
  return null;
}

export function loadTrackUp(): void {
  if (readTrackingConsent() !== "granted" || document.getElementById(TRACKUP_SCRIPT_ID)) return;
  const script = document.createElement("script");
  script.id = TRACKUP_SCRIPT_ID;
  script.async = true;
  script.src = TRACKUP_SCRIPT_URL;
  document.head.appendChild(script);
}

export function saveTrackingConsent(choice: TrackingConsent): void {
  const old = readTrackingConsent();
  trackWindow().__mecautomovelTrackingConsent = choice;
  try { window.localStorage.setItem(TRACKING_CONSENT_KEY, choice); } catch { /* Keep the choice in memory. */ }
  if (choice === "granted") loadTrackUp();
  if (choice === "denied" && old === "granted") {
    try { trackWindow().fbq?.("consent", "revoke"); } catch { /* reload stops the tracker */ }
    try { window.sessionStorage.removeItem("trackup.attribution." + TRACKUP_PRODUCT_ID); } catch { /* storage unavailable */ }
    // The tracker installs document listeners; reload with the denied
    // preference to remove all those listeners and avoid further tracking.
    window.location.reload();
  }
}

function checkoutHelpers() {
  const w = trackWindow();
  const tag = w.trackupCheckoutUrl?.[TRACKUP_PRODUCT_ID];
  const record = w.trackupPlanChoice?.[TRACKUP_PRODUCT_ID];
  return typeof tag === "function" && typeof record === "function" ? { tag, record } : null;
}

function pixelReady() {
  const w = trackWindow();
  return Object.values(w.__trackupPixelIds || {}).some(Boolean) && typeof w.fbq?.callMethod === "function";
}

function waitFor(predicate: () => boolean, maxMs: number): Promise<void> {
  return new Promise(resolve => {
    const start = Date.now();
    const check = () => {
      if (predicate() || Date.now() - start >= maxMs) resolve();
      else window.setTimeout(check, 25);
    };
    check();
  });
}

const pendingNavigation = new WeakSet<HTMLAnchorElement>();

/**
 * TrackUp automatically tags and records a real anchor click in its document
 * capture listener. Do not dispatch a second IC from React. If the user clicks
 * before that script finishes loading, allow a brief, bounded grace period,
 * then call its public helpers exactly once. Checkout remains usable even if
 * tracking is blocked or unavailable.
 */
export function handleCheckoutClick(event: MouseEvent<HTMLAnchorElement>, price: number): void {
  if (event.defaultPrevented || event.button !== 0 || readTrackingConsent() !== "granted") return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const anchor = event.currentTarget;
  if (pendingNavigation.has(anchor)) {
    event.preventDefault();
    return;
  }
  const alreadyCaptured = !!checkoutHelpers();
  if (alreadyCaptured && pixelReady()) return;

  // A present helper means the tracker captured the click before React.
  // While the pixel is initialising, give its queued event time to dispatch.
  event.preventDefault();
  pendingNavigation.add(anchor);
  const originalUrl = anchor.href;
  void (async () => {
    let target = originalUrl;
    try {
      loadTrackUp();
      await waitFor(() => !!checkoutHelpers() && pixelReady(), 750);
      const helpers = checkoutHelpers();
      if (helpers) {
        target = helpers.tag(originalUrl);
        if (!alreadyCaptured) helpers.record({ url: target, value: price, currency: "EUR" });
      }
    } catch { target = originalUrl; }
    finally {
      pendingNavigation.delete(anchor);
      window.location.assign(target);
    }
  })();
}
