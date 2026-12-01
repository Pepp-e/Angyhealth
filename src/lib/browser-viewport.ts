export const BROWSER_SAFE_GAP_PX = 5;

export type BrowserViewportMetrics = {
  visibleHeight: number;
  top: number;
  bottom: number;
};

type BrowserViewportInput = {
  layoutHeight: number;
  visibleHeight: number;
  offsetTop: number;
  scale: number;
  keyboardOpen: boolean;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const finite = (value: number, fallback: number) => Number.isFinite(value) ? value : fallback;
const rounded = (value: number) => Math.round(value * 100) / 100;

/**
 * Partitions the layout viewport into the area visible above native browser UI
 * and the top/bottom portions it obscures. The keyboard is handled separately:
 * unlike browser chrome, it must not become permanent document padding.
 */
export function getBrowserViewportMetrics({
  layoutHeight,
  visibleHeight,
  offsetTop,
  scale,
  keyboardOpen,
}: BrowserViewportInput): BrowserViewportMetrics {
  const layout = Math.max(0, finite(layoutHeight, 0));
  const visible = clamp(finite(visibleHeight, layout), 0, layout);

  // Pinch zoom changes the visual viewport without adding native browser UI.
  if (finite(scale, 1) > 1.01) return { visibleHeight: layout, top: 0, bottom: 0 };
  if (keyboardOpen) return { visibleHeight: rounded(visible), top: 0, bottom: 0 };

  const obscured = Math.max(0, layout - visible);
  const top = clamp(finite(offsetTop, 0), 0, obscured);
  return {
    visibleHeight: rounded(visible),
    top: rounded(top),
    bottom: rounded(obscured - top),
  };
}
