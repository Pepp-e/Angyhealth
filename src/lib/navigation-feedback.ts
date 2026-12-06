export const NAVIGATION_FEEDBACK_EVENT = "angyhealth:navigation-feedback";

export type NavigationFeedback = {
  from: string;
  to?: string;
  progress: number[];
  duration: number;
};

export function navigationProgress(frames: number[], width: number) {
  return frames.map((x) => Math.max(0, Math.min(1, Math.abs(x) / Math.max(1, width))));
}

export function publishNavigationFeedback(detail: NavigationFeedback) {
  window.dispatchEvent(new CustomEvent(NAVIGATION_FEEDBACK_EVENT, { detail }));
}