import { describe, expect, it } from "vitest";
import { isIOSPlatform } from "./vibration";

const IPHONE_SAFARI =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 Version/26.0 Mobile/15E148 Safari/604.1";
const IPHONE_CHROME =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 CriOS/130.0.0.0 Mobile/15E148 Safari/604.1";
const ANDROID_CHROME =
  "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36";

describe("iOS platform detection for the vibration controls", () => {
  it("hides them on iPhone Safari", () => {
    expect(isIOSPlatform(IPHONE_SAFARI, "iPhone", 5)).toBe(true);
  });
  it("hides them on any iOS browser, including Chrome on iPhone", () => {
    expect(isIOSPlatform(IPHONE_CHROME, "iPhone", 5)).toBe(true);
  });
  it("hides them on an installed iOS web app, whose UA may lose the Safari token", () => {
    expect(isIOSPlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)", "iPhone", 5)).toBe(true);
  });
  it("hides them on iPadOS, which reports itself as Macintosh with touch", () => {
    expect(isIOSPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15", "MacIntel", 5)).toBe(true);
  });
  it("keeps them on Android Chrome", () => {
    expect(isIOSPlatform(ANDROID_CHROME, "Linux armv8l", 5)).toBe(false);
  });
  it("keeps them on a desktop Mac without touch", () => {
    expect(isIOSPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15", "MacIntel", 0)).toBe(false);
  });
});
