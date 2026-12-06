const STORAGE_KEY = "nuvola:visual-feedback";
const DISABLED_CLASS = "visual-feedback-disabled";
const TARGET_CLASS = "visual-touch-target";
const ACTIVE_CLASS = "visual-touch-active";

const INTERACTIVE_SELECTOR =
  'button:not(:disabled), a[href], [role="button"]:not([aria-disabled="true"]), [role="switch"]:not([aria-disabled="true"]), label[for]';
const EXCLUDED_SELECTOR =
  'input, textarea, select, [contenteditable]:not([contenteditable="false"]), canvas, [data-visual-feedback="off"]';

/** La risposta visiva è attiva per default e indipendente dalla vibrazione. */
export function isVisualFeedbackEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setVisualFeedbackEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    /* La preferenza resta valida per la sessione anche senza storage. */
  }
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle(DISABLED_CLASS, !enabled);
    if (!enabled) {
      document.querySelectorAll(`.${ACTIVE_CLASS}`).forEach((element) => {
        element.classList.remove(ACTIVE_CLASS, TARGET_CLASS);
      });
    }
  }
}

/** Pressione elastica centralizzata; nessuna modifica a click, scroll o vibrazione. */
export function installVisualTouchFeedback() {
  if (typeof document === "undefined") return () => undefined;

  document.documentElement.classList.toggle(
    DISABLED_CLASS,
    !isVisualFeedbackEnabled(),
  );

  let target: HTMLElement | null = null;
  let releaseTimer: number | undefined;

  const clear = () => {
    if (releaseTimer !== undefined) window.clearTimeout(releaseTimer);
    releaseTimer = undefined;
    target?.classList.remove(TARGET_CLASS, ACTIVE_CLASS);
    target = null;
  };

  const release = () => {
    if (!target) return;
    target.classList.remove(ACTIVE_CLASS);
    const released = target;
    releaseTimer = window.setTimeout(() => {
      released.classList.remove(TARGET_CLASS);
      if (target === released) target = null;
      releaseTimer = undefined;
    }, 420);
  };

  const onPointerDown = (event: PointerEvent) => {
    if (document.documentElement.classList.contains(DISABLED_CLASS)) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const origin = event.target;
    if (!(origin instanceof Element) || origin.closest(EXCLUDED_SELECTOR)) return;
    const next = origin.closest(INTERACTIVE_SELECTOR);
    if (!(next instanceof HTMLElement)) return;
    clear();
    target = next;
    target.classList.add(TARGET_CLASS, ACTIVE_CLASS);
  };

  document.addEventListener("pointerdown", onPointerDown, { passive: true });
  document.addEventListener("pointerup", release, { passive: true });
  document.addEventListener("pointercancel", release, { passive: true });
  window.addEventListener("blur", clear);

  return () => {
    clear();
    document.removeEventListener("pointerdown", onPointerDown);
    document.removeEventListener("pointerup", release);
    document.removeEventListener("pointercancel", release);
    window.removeEventListener("blur", clear);
  };
}
