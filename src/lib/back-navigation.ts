import type { RouterHistory } from "@tanstack/history";

export const backParents = {
  "/clouds": "/",
  "/ai": "/",
  "/anger": "/clouds",
  "/panic": "/clouds",
  "/sadness": "/clouds",
  "/anxiety": "/clouds",
  "/notes": "/minigames",
  "/tic-tac-toe": "/minigames",
  "/private": "/memories",
} as const;

export function backParent(path: string) {
  return backParents[path as keyof typeof backParents];
}

/** Add exactly one safe previous entry on a direct secondary-page visit. */
export function prepareBackHistory(history: RouterHistory) {
  const parent = backParent(history.location.pathname);
  if (!parent || history.canGoBack()) return;
  const { href, state } = history.location;
  history.replace(parent);
  history.flush();
  history.push(href, state);
  history.flush();
}

export function requestBack(history: RouterHistory) {
  if (history.canGoBack()) history.back();
  else history.replace(backParent(history.location.pathname) ?? "/");
}

export function commitsEdgeBack(dx: number, dy: number) {
  return dx >= 70 && dx > Math.abs(dy) * 1.5;
}