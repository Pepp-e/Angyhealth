import { describe, expect, it } from "vitest";
import { createMemoryHistory } from "@tanstack/history";
import { backParent, commitsEdgeBack, prepareBackHistory, requestBack } from "./back-navigation";

describe("shared back navigation", () => {
  it.each([
    ["/clouds", "/"], ["/notes", "/minigames"],
    ["/tic-tac-toe", "/minigames"], ["/private", "/memories"],
    ["/ai", "/"],
  ])("direct %s returns to %s without repeated entries", (path, parent) => {
    const history = createMemoryHistory({ initialEntries: [path + "?test=1"] });
    prepareBackHistory(history);
    prepareBackHistory(history);
    expect(history.length).toBe(2);
    expect(history.location.href).toBe(path + "?test=1");
    requestBack(history);
    expect(history.location.pathname).toBe(parent);
  });
  it("preserves the actual previous screen instead of the default parent", () => {
    const history = createMemoryHistory({ initialEntries: ["/minigames", "/anger"] });
    prepareBackHistory(history);
    requestBack(history);
    expect(history.location.pathname).toBe("/minigames");
  });
  it("does not trap the main screens", () => {
    const history = createMemoryHistory({ initialEntries: ["/"] });
    prepareBackHistory(history);
    expect(history.length).toBe(1);
    expect(backParent("/settings")).toBeUndefined();
  });
  it("rejects short, vertical and reverse edge gestures", () => {
    expect(commitsEdgeBack(69, 0)).toBe(false);
    expect(commitsEdgeBack(90, 80)).toBe(false);
    expect(commitsEdgeBack(-100, 0)).toBe(false);
    expect(commitsEdgeBack(90, 10)).toBe(true);
  });
});