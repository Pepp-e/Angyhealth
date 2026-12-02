import { describe, expect, it } from "vitest";
import { isIPhoneSafari } from "./safari-toolbar";

describe("iPhone Safari toolbar scope", () => {
  it("matches Safari on iPhone", () => {
    expect(isIPhoneSafari("Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1")).toBe(true);
  });
  it("leaves Android Chrome untouched", () => {
    expect(isIPhoneSafari("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36")).toBe(false);
  });
  it("leaves Chrome on iPhone untouched", () => {
    expect(isIPhoneSafari("Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0.0.0 Mobile/15E148 Safari/604.1")).toBe(false);
  });
  it("leaves desktop Safari untouched", () => {
    expect(isIPhoneSafari("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15")).toBe(false);
  });
});