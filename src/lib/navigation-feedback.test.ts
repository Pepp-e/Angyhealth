import { describe, expect, it } from "vitest";
import { navigationProgress } from "./navigation-feedback";
import { springFrames } from "./main-navigation";

describe("navigation indicator follows screen swipe", () => {
  it("tracks either direction progressively without exceeding full visibility", () => {
    expect(navigationProgress([0, -96, -192, -384, -407], 384)).toEqual([0, 0.25, 0.5, 1, 1]);
    expect(navigationProgress([0, 96, 192, 384], 384)).toEqual([0, 0.25, 0.5, 1]);
  });
  it("retains every spring sample and restores the previous indicator on cancellation", () => {
    const { frames } = springFrames(-96, 0, 0);
    const progress = navigationProgress(frames, 384);
    expect(progress.length).toBe(frames.length);
    expect(progress[0]).toBe(0.25);
    expect(progress.at(-1)).toBe(0);
  });
});