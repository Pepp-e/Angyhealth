import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SkyBackground } from "@/components/SkyBackground";
import { BottomNav } from "@/components/BottomNav";
import { SwipeNavigation } from "@/components/SwipeNavigation";
import { NativeBackNavigation } from "@/components/NativeBackNavigation";
import { PinGate } from "@/components/PinGate";
import { OfflineOverlay } from "@/components/OfflineOverlay";
import { CookieConsent } from "@/components/CookieConsent";
import { DocumentTitle } from "@/components/DocumentTitle";
import { Analytics } from "@/components/Analytics";
import { haptic, iosVibrationScript } from "@/lib/vibration";
import { installVisualTouchFeedback } from "@/lib/visual-feedback";
import { BROWSER_SAFE_GAP_PX, getBrowserViewportMetrics } from "@/lib/browser-viewport";
import "@/lib/install-prompt";
import { safariToolbarScript } from "@/lib/safari-toolbar";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "AngyHealth — Una nuvola per la tua salute" },
      {
        name: "description",
        content:
          "AngyHealth è una nuvola per la tua salute: uno spazio digitale pensato per aiutarti a gestire ansia, panico, rabbia e tristezza.",
      },
      { name: "author", content: "AngyHealth" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "AngyHealth — Una nuvola per la tua salute" },
      {
        property: "og:description",
        content:
          "AngyHealth è una nuvola per la tua salute: uno spazio digitale pensato per aiutarti a gestire ansia, panico, rabbia e tristezza.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "AngyHealth" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#a8d5f2" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "AngyHealth" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
    ],
    scripts: [
      {
        // Google Consent Mode v2: stato predefinito prima di qualsiasi tag Google.
        children:
          "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;var c=null;try{c=JSON.parse(localStorage.getItem('nuvola:consent'))}catch(e){}gtag('consent','default',{analytics_storage:(c&&c.analytics)?'granted':'denied',ad_storage:(c&&c.ads)?'granted':'denied',ad_user_data:(c&&c.ads)?'granted':'denied',ad_personalization:(c&&c.ads)?'granted':'denied',functionality_storage:'granted',security_storage:'granted'});",
      },
      {
        children:
          "(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-NK8KQKS4');",
      },
      {
        async: true,
        src: "https://www.googletagmanager.com/gtag/js?id=G-CL70WKEY64",
      },
      {
        children:
          "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js', new Date());gtag('config', 'G-CL70WKEY64');",
      },
      {
        children:
          "try{if(localStorage.getItem('nuvola:night')==='on'){document.documentElement.classList.add('night')}}catch(e){}",
      },
      { children: safariToolbarScript },
      { children: iosVibrationScript },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NK8KQKS4" height="0" width="0" style="display:none;visibility:hidden"></iframe>',
          }}
        />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Safari gesture fallback; never cancel single-finger scrolling or taps.
  useEffect(() => {
    const preventZoom = (event: Event) => {
      if (event.cancelable) event.preventDefault();
    };
    const onTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 1) preventZoom(event);
    };
    const onContextMenu = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.closest(
        'input, textarea, select, [contenteditable]:not([contenteditable="false"])',
      )) return;
      preventZoom(event);
    };
    document.addEventListener("gesturestart", preventZoom, { passive: false });
    document.addEventListener("gesturechange", preventZoom, { passive: false });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("contextmenu", onContextMenu);
    return () => {
      document.removeEventListener("gesturestart", preventZoom);
      document.removeEventListener("gesturechange", preventZoom);
      document.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("contextmenu", onContextMenu);
    };
  }, []);

  // Feedback tattile generale su ogni elemento interattivo.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest?.('button, a, [role="button"], [role="switch"], input, label'))
        return;
      haptic();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Micro-pressione visiva indipendente dalla vibrazione nativa.
  useEffect(() => installVisualTouchFeedback(), []);

  // Viewport reale: adatta il contenuto alle barre native e alla tastiera,
  // lasciando invariate posizione e geometria della navigazione interna.
  useEffect(() => {
    const vv = window.visualViewport;
    const root = document.documentElement;

    const update = () => {
      const open = vv ? window.innerHeight - vv.height > 140 : false;
      root.classList.toggle("kb-open", open);
      const metrics = getBrowserViewportMetrics({
        layoutHeight: window.innerHeight,
        visibleHeight: vv?.height ?? window.innerHeight,
        offsetTop: vv?.offsetTop ?? 0,
        scale: vv?.scale ?? 1,
        keyboardOpen: open,
      });
      root.style.setProperty("--browser-viewport-height", `${metrics.visibleHeight}px`);
      root.style.setProperty("--browser-viewport-top", `${metrics.top}px`);
      root.style.setProperty("--browser-viewport-bottom", `${metrics.bottom}px`);
      root.style.setProperty("--browser-safe-gap", `${BROWSER_SAFE_GAP_PX}px`);
      if (!open) return;
      const el = document.activeElement as HTMLElement | null;
      if (el && /^(TEXTAREA|INPUT)$/.test(el.tagName)) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    };

    const onFocusOut = () => {
      root.classList.remove("kb-open");
      update();
    };

    vv?.addEventListener("resize", update);
    vv?.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    window.addEventListener("pageshow", update);
    document.addEventListener("focusout", onFocusOut);
    update();
    return () => {
      vv?.removeEventListener("resize", update);
      vv?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      window.removeEventListener("pageshow", update);
      document.removeEventListener("focusout", onFocusOut);
      root.classList.remove("kb-open");
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <DocumentTitle />
      <Analytics />
      <SkyBackground />
      <PinGate>
        <NativeBackNavigation />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <SwipeNavigation><Outlet /></SwipeNavigation>
        <BottomNav />
      </PinGate>
      <CookieConsent />
      <OfflineOverlay />
    </QueryClientProvider>

  );
}
