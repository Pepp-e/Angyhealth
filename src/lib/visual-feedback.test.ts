import { afterEach, describe, expect, it, vi } from "vitest";
import {
  isVisualFeedbackEnabled,
  setVisualFeedbackEnabled,
} from "./visual-feedback";

function useStoredPreference(value: string | null) {
  const setItem = vi.fn();
  vi.stubGlobal("window", {
    localStorage: { getItem: () => value, setItem },
  });
  return setItem;
}

afterEach(() => vi.unstubAllGlobals());

describe("visual touch feedback preference", () => {
  it("is enabled by default", () => {
    useStoredPreference(null);
    expect(isVisualFeedbackEnabled()).toBe(true);
  });

  it("stays disabled when the user turned it off", () => {
    useStoredPreference("off");
    expect(isVisualFeedbackEnabled()).toBe(false);
  });

  it("saves the enabled and disabled choices locally", () => {
    const setItem = useStoredPreference(null);
    setVisualFeedbackEnabled(false);
    expect(setItem).toHaveBeenCalledWith("nuvola:visual-feedback", "off");
    setVisualFeedbackEnabled(true);
    expect(setItem).toHaveBeenCalledWith("nuvola:visual-feedback", "on");
  });

  it("updates the global switch immediately", () => {
    useStoredPreference(null);
    const toggle = vi.fn();
    const remove = vi.fn();
    vi.stubGlobal("document", {
      documentElement: { classList: { toggle } },
      querySelectorAll: () => [{ classList: { remove } }],
    });
    setVisualFeedbackEnabled(false);
    expect(toggle).toHaveBeenCalledWith("visual-feedback-disabled", true);
    expect(remove).toHaveBeenCalledWith("visual-touch-active", "visual-touch-target");
  });
});
