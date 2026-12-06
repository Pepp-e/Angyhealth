import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef } from "react";
import { NAVIGATION_FEEDBACK_EVENT, type NavigationFeedback } from "@/lib/navigation-feedback";
import { mainNavigation } from "@/lib/main-navigation";
import { vibrate } from "@/lib/vibration";
import { useT } from "@/lib/i18n";

/** Barra di navigazione inferiore con 5 pulsanti (icone provvisorie). */
const items = mainNavigation;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;


export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const t = useT();
  const dots = useRef(new Map<string, HTMLSpanElement>());

  useIsoLayoutEffect(() => {
    let animations: Animation[] = [];
    const cancel = () => {
      animations.forEach((animation) => animation.cancel());
      animations = [];
    };
    const reset = () => {
      cancel();
      dots.current.forEach((dot) => {
        dot.style.removeProperty("opacity");
        dot.style.removeProperty("scale");
        dot.style.removeProperty("transition");
      });
    };
    reset();
    const onFeedback = (event: Event) => {
      const detail = (event as CustomEvent<NavigationFeedback>).detail;
      cancel();
      dots.current.forEach((dot, to) => {
        const frames = detail.progress.map((progress) => {
          const opacity = to === detail.from ? 1 - progress : to === detail.to ? progress : 0;
          return { opacity, scale: String(0.5 + opacity * 0.5) };
        });
        dot.style.transition = "none";
        if (detail.duration > 0) {
          animations.push(dot.animate(frames, { duration: detail.duration, easing: "linear", fill: "forwards" }));
        } else {
          const last = frames.at(-1);
          if (last) { dot.style.opacity = String(last.opacity); dot.style.scale = last.scale; }
        }
      });
    };
    window.addEventListener(NAVIGATION_FEEDBACK_EVENT, onFeedback);
    return () => { window.removeEventListener(NAVIGATION_FEEDBACK_EVENT, onFeedback); reset(); };
  }, [pathname]);

  return (
    <nav className={`bottom-nav ${pathname === "/" ? "bottom-nav-home" : ""} fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(env(safe-area-inset-bottom)+1rem)]`}>
      <span className="bottom-nav-depth" aria-hidden="true" />
      <ul className="glass mx-auto flex max-w-md items-center justify-between gap-1 rounded-3xl px-3 py-2">
        {items.map(({ to, icon: Icon, label, ...rest }) => {
          const center = "center" in rest && rest.center;
          const active = pathname === to;
          return (
            <li key={label} className="flex-1">
              <Link
                to={to}
                aria-label={t(label)}
                aria-current={active ? "page" : undefined}
                onClick={() => vibrate(10)}
                activeOptions={{ exact: true }}
                className={`flex flex-col items-center justify-center rounded-2xl py-2 transition-colors ${
                  active ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {center ? (
                  <span className="glass-center -mt-6 grid size-14 place-items-center rounded-full">
                    <Icon className="size-7 text-primary" strokeWidth={1.75} />
                  </span>
                ) : (
                  <Icon className="size-6" strokeWidth={1.75} />
                )}
                <span
                  ref={(node) => { if (node) dots.current.set(to, node); else dots.current.delete(to); }}
                  className={`mt-1 block size-1.5 rounded-full bg-white shadow-[0_1px_4px_rgba(30,80,140,0.35)] transition-all duration-300 ease-out ${
                    active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                  }`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
