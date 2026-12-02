/** Restrict toolbar hints to iPhone Safari; Chrome (including iOS) is untouched. */
export function isIPhoneSafari(userAgent: string): boolean {
  return /iPhone/.test(userAgent) && /Version\/[\d.]+.*Safari\//.test(userAgent)
    && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|DuckDuckGo/.test(userAgent);
}

/** Runs in the head after the saved theme is applied, without changing theme state. */
function initializeSafariToolbar(matches: (ua: string) => boolean) {
  if (!matches(navigator.userAgent)) return;
  const root = document.documentElement;
  root.classList.add("iphone-safari-toolbar");
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const context = canvas.getContext("2d");
  if (!context) return;
  let frame = 0;
  let lastUpdate = -Infinity;
  let previousNight = root.classList.contains("night");
  const update = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    const color = getComputedStyle(root).getPropertyValue("--sky-bottom").trim();
    if (!meta || !color) return;
    // Convert the existing OKLCH sky token to sRGB for older Safari meta support.
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    meta.setAttribute("content", `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    const start = performance.now();
    const tick = (now: number) => {
      if (now - lastUpdate >= 100 || now - start >= 1100) {
        update();
        lastUpdate = now;
      }
      if (now - start < 1100) frame = requestAnimationFrame(tick);
    };
    update();
    frame = requestAnimationFrame(tick);
  };
  sync();
  new MutationObserver(() => {
    const night = root.classList.contains("night");
    if (night === previousNight) return;
    previousNight = night;
    sync();
  }).observe(root, { attributes: true, attributeFilter: ["class"] });
  document.addEventListener("DOMContentLoaded", sync, { once: true });
}

export const safariToolbarScript = `(${initializeSafariToolbar.toString()})(${isIPhoneSafari.toString()});`;