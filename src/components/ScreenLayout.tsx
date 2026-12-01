import type { ReactNode } from "react";

/** Layout base di ogni schermata: area sicura + spazio per la barra inferiore. */
export function ScreenLayout({ children }: { children: ReactNode }) {
  return (
    <main className="browser-viewport-screen mx-auto flex w-full max-w-md flex-col pl-[calc(env(safe-area-inset-left)+1rem)] pr-[calc(env(safe-area-inset-right)+1rem)] pt-[calc(env(safe-area-inset-top)+var(--browser-viewport-top)+var(--browser-safe-gap)+0.75rem)] pb-[calc(env(safe-area-inset-bottom)+var(--browser-viewport-bottom)+var(--browser-safe-gap)+6.5rem)]">
      {children}
    </main>
  );
}
