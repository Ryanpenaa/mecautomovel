import { describe, expect, it } from "vitest";
import { offer } from "../lib/offer-pt";

describe("Confirmed Hotmart offers", () => {
  it("uses the confirmed €6.75 basic checkout", () => {
    expect(offer.basic.price).toBe(6.75);
    expect(offer.basic.checkoutUrl).toBe("https://pay.hotmart.com/E108495906D?off=k7u0ufz6&checkoutMode=10");
  });

  it("uses the confirmed €9.85 upgrade checkout", () => {
    expect(offer.professionalUpgrade.price).toBe(9.85);
    expect(offer.professionalUpgrade.checkoutUrl).toBe("https://pay.hotmart.com/E108495906D?off=2jkhosui&checkoutMode=10");
  });

  it("uses the confirmed €17.90 professional checkout", () => {
    expect(offer.professional.price).toBe(17.9);
    expect(offer.professional.checkoutUrl).toBe("https://pay.hotmart.com/E108495906D?off=yrmzir5m&checkoutMode=10");
  });
});