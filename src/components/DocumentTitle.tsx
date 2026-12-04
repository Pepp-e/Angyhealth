import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";

/** Titoli della scheda del browser per percorso e lingua. */
const TITLES: Record<string, { it: string; en: string }> = {
  "/": {
    it: "AngyHealth — Una nuvola per la tua salute",
    en: "AngyHealth — A cloud for your health",
  },
  "/clouds": { it: "Nuvole — AngyHealth", en: "Clouds — AngyHealth" },
  "/ai": { it: "Assistente IA — AngyHealth", en: "AI Assistant — AngyHealth" },
  "/memories": { it: "Ricordi - AngyHealth", en: "Memories - AngyHealth" },
  "/contacts": { it: "Contatti - AngyHealth", en: "Contacts - AngyHealth" },
  "/minigames": { it: "Minigiochi - AngyHealth", en: "Minigames - AngyHealth" },
  "/settings": { it: "Impostazioni - AngyHealth", en: "Settings - AngyHealth" },
  "/anger": { it: "Rabbia - AngyHealth", en: "Anger - AngyHealth" },
  "/panic": { it: "Panico - AngyHealth", en: "Panic - AngyHealth" },
  "/sadness": { it: "Tristezza - AngyHealth", en: "Sadness - AngyHealth" },
  "/anxiety": { it: "Ansia - AngyHealth", en: "Anxiety - AngyHealth" },
  "/notes": { it: "Note - AngyHealth", en: "Daily Notes - AngyHealth" },
  "/tic-tac-toe": { it: "Tris - AngyHealth", en: "Tic-tac-toe - AngyHealth" },
};

export function DocumentTitle() {
  const lang = useLang();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/$/, "") : "/";
    const entry = TITLES[key];
    document.title = entry ? entry[lang] : "AngyHealth";
  }, [pathname, lang]);

  return null;
}
