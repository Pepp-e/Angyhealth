import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { commitsEdgeBack, requestBack } from "@/lib/back-navigation";
import { swipeExcludedSelector } from "@/lib/main-navigation";
import { isIOSPlatform, vibrate } from "@/lib/vibration";

/** Native history owns browser back; only installed iOS gets a touch fallback. */
export function NativeBackNavigation() {
  const router = useRouter();
  useEffect(() => {
    const unsubscribe = router.history.subscribe(({ action }) => {
      if (action.type === "BACK" || (action.type === "GO" && action.index < 0)) vibrate(10);
    });
    const installed = window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && navigator.standalone === true);
    if (!installed || !isIOSPlatform(navigator.userAgent, navigator.platform, navigator.maxTouchPoints)) return unsubscribe;

    let gesture: { x: number; y: number; dx: number; dy: number; path: string } | null = null;
    let suppressClickUntil = 0;
    const start = (event: TouchEvent) => {
      gesture = null;
      const touch = event.touches[0];
      const target = event.target instanceof Element ? event.target : null;
      if (event.touches.length !== 1 || !touch || touch.clientX > 24 ||
        !target?.closest(".screen-swipe-live") || target.closest(swipeExcludedSelector) ||
        !document.querySelector("[data-app-back]") || document.querySelector('[aria-modal="true"]') ||
        document.documentElement.classList.contains("kb-open") ||
        document.activeElement?.matches('input, textarea, [contenteditable="true"]')) return;
      gesture = { x: touch.clientX, y: touch.clientY, dx: 0, dy: 0, path: router.history.location.pathname };
    };
    const move = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!gesture || !touch) return;
      if (event.touches.length !== 1) { gesture = null; return; }
      gesture.dx = touch.clientX - gesture.x;
      gesture.dy = touch.clientY - gesture.y;
      if (Math.abs(gesture.dy) > 12 && Math.abs(gesture.dy) >= gesture.dx / 1.5) { gesture = null; return; }
      if (gesture.dx > 12 && event.cancelable) event.preventDefault();
    };
    const end = () => {
      const current = gesture;
      gesture = null;
      if (!current || current.path !== router.history.location.pathname || !commitsEdgeBack(current.dx, current.dy)) return;
      suppressClickUntil = performance.now() + 500;
      requestBack(router.history);
    };
    const cancel = () => { gesture = null; };
    const click = (event: MouseEvent) => {
      if (performance.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
    };
    document.addEventListener("touchstart", start, { passive: true });
    document.addEventListener("touchmove", move, { passive: false });
    document.addEventListener("touchend", end);
    document.addEventListener("touchcancel", cancel);
    document.addEventListener("click", click, true);
    return () => {
      unsubscribe();
      document.removeEventListener("touchstart", start);
      document.removeEventListener("touchmove", move);
      document.removeEventListener("touchend", end);
      document.removeEventListener("touchcancel", cancel);
      document.removeEventListener("click", click, true);
    };
  }, [router]);
  return null;
}