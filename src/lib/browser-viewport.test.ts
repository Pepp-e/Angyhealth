import { describe, expect, it } from "vitest";
import { BROWSER_SAFE_GAP_PX, getBrowserViewportMetrics } from "./browser-viewport";

describe("native browser viewport adaptation", () => {
  it("reserves exactly five CSS pixels beyond the existing safe spacing", () => {
    expect(BROWSER_SAFE_GAP_PX).toBe(5);
  });

  it("measures a Safari bottom toolbar without a fixed device height", () => {
    expect(getBrowserViewportMetrics({
      layoutHeight: 844,
      visibleHeight: 744,
      offsetTop: 0,
      scale: 1,
      keyboardOpen: false,
    })).toEqual({ visibleHeight: 744, top: 0, bottom: 100 });
  });

  it("removes the browser inset when the toolbar disappears", () => {
    expect(getBrowserViewportMetrics({
      layoutHeight: 844,
      visibleHeight: 844,
      offsetTop: 0,
      scale: 1,
      keyboardOpen: false,
    })).toEqual({ visibleHeight: 844, top: 0, bottom: 0 });
  });

  it("partitions top and bottom browser interface in either orientation", () => {
    expect(getBrowserViewportMetrics({
      layoutHeight: 390,
      visibleHeight: 300,
      offsetTop: 40,
      scale: 1,
      keyboardOpen: false,
    })).toEqual({ visibleHeight: 300, top: 40, bottom: 50 });
  });

  it("uses the visible keyboard area without persisting browser padding", () => {
    expect(getBrowserViewportMetrics({
      layoutHeight: 844,
      visibleHeight: 500,
      offsetTop: 44,
      scale: 1,
      keyboardOpen: true,
    })).toEqual({ visibleHeight: 500, top: 0, bottom: 0 });
  });

  it("does not treat pinch zoom as browser interface", () => {
    expect(getBrowserViewportMetrics({
      layoutHeight: 844,
      visibleHeight: 422,
      offsetTop: 80,
      scale: 2,
      keyboardOpen: false,
    })).toEqual({ visibleHeight: 844, top: 0, bottom: 0 });
  });
});
