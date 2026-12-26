import { afterEach, describe, expect, it, vi } from "vitest";
import type { MouseEvent } from "react";
import { handleCheckoutClick, loadTrackUp, readTrackingConsent, saveTrackingConsent, trackUpBootstrap, TRACKING_CONSENT_KEY, TRACKUP_PRODUCT_ID, TRACKUP_SCRIPT_ID, TRACKUP_SCRIPT_URL } from "../lib/trackup-pt";
import { offer } from "../lib/offer-pt";

const w = window as Window & Record<string, unknown>;
function clearTracker() {
  document.getElementById(TRACKUP_SCRIPT_ID)?.remove();
  window.localStorage.removeItem(TRACKING_CONSENT_KEY);
  for (const key of ["__mecautomovelTrackingConsent", "trackupPlanChoice", "trackupCheckoutUrl", "__trackupPixelIds", "fbq"]) delete w[key];
}
afterEach(clearTracker);

describe("TrackUp Portugal", () => {
  it("não carrega rastreamento publicitário com escolha ausente ou recusada", () => {
    expect(readTrackingConsent()).toBeNull();
    loadTrackUp();
    expect(document.getElementById(TRACKUP_SCRIPT_ID)).toBeNull();
    saveTrackingConsent("denied");
    loadTrackUp();
    expect(document.getElementById(TRACKUP_SCRIPT_ID)).toBeNull();
  });
  it("usa somente o rastreador público e inicializa uma vez após autorização", () => {
    saveTrackingConsent("granted");
    loadTrackUp();
    expect(document.querySelectorAll("#" + TRACKUP_SCRIPT_ID)).toHaveLength(1);
    expect((document.getElementById(TRACKUP_SCRIPT_ID) as HTMLScriptElement).src).toBe(TRACKUP_SCRIPT_URL);
    expect(TRACKUP_SCRIPT_URL).not.toContain("key=");
    expect(TRACKUP_SCRIPT_URL).not.toContain("pixel_events=off");
  });
  it("a inicialização antes da hidratação respeita a preferência", () => {
    const run = new Function("window", "document", trackUpBootstrap);
    run(window, document);
    expect(document.getElementById(TRACKUP_SCRIPT_ID)).toBeNull();
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    run(window, document);
    run(window, document);
    expect(document.querySelectorAll("#" + TRACKUP_SCRIPT_ID)).toHaveLength(1);
  });
  it("não cria outro IC quando o TrackUp já capturou o clique real", () => {
    window.localStorage.setItem(TRACKING_CONSENT_KEY, "granted");
    const record = vi.fn();
    w.trackupPlanChoice = { [TRACKUP_PRODUCT_ID]: record };
    w.trackupCheckoutUrl = { [TRACKUP_PRODUCT_ID]: (url: string) => url };
    w.__trackupPixelIds = { "1105926305850452": true };
    w.fbq = Object.assign(vi.fn(), { callMethod: vi.fn() });
    const anchor = document.createElement("a");
    anchor.href = offer.professional.checkoutUrl;
    const preventDefault = vi.fn();
    handleCheckoutClick({ button: 0, currentTarget: anchor, preventDefault } as unknown as MouseEvent<HTMLAnchorElement>, offer.professional.price);
    expect(record).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
  });
});
