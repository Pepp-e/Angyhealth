import { useSyncExternalStore } from "react";

/** Sistema di lingua leggero: italiano predefinito, inglese opzionale. */
export type Lang = "it" | "en";

const KEY = "nuvola:lang";

const listeners = new Set<() => void>();

let current: Lang =
  typeof window === "undefined"
    ? "it"
    : window.localStorage.getItem(KEY) === "en"
      ? "en"
      : "it";

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang) {
  current = lang;
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    /* archiviazione non disponibile */
  }
  listeners.forEach((l) => l());
}

export function toggleLang() {
  setLang(current === "it" ? "en" : "it");
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

export function useLang(): Lang {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => "it" as Lang,
  );
}

/** Traduzioni: chiave = testo italiano originale. */
const EN: Record<string, string> = {
  // Schermata principale
  "Stai avendo un attacco?": "Are you having an attack?",
  "Vai alla seconda schermata": "Go to the second screen",
  "Non ti preoccupare, clicca la tua nuvoletta!":
    "Don't worry, tap your little cloud!",

  // Nuvole
  Rabbia: "Anger",
  Panico: "Panic",
  Tristezza: "Sadness",
  Ansia: "Anxiety",

  // Navigazione
  "Schermata principale": "Home screen",
  "Schermata 2": "Screen 2",
  "Schermata 4": "Screen 4",
  "Schermata 5": "Screen 5",
  "Schermata 6": "Screen 6",
  "Torna indietro": "Go back",

  // Ricordi
  "Rivivi i tuoi ricordi!": "Relive your memories!",
  "Per quando non ti senti abbastanza": "For when you don't feel enough",
  "Spazio per la lettera": "Space for the letter",
  "Aggiungi le foto!": "Add your photos!",
  "Aggiungi foto": "Add photo",
  "Elimina foto": "Delete photo",
  Ricordo: "Memory",

  // Aiuto e contatti
  "A chi posso chiedere aiuto?": "Who can I ask for help?",
  "Emergenza 112": "Emergency 112",
  "Aggiungi un contatto": "Add a contact",
  Nome: "Name",
  "Numero di telefono": "Phone number",
  Salva: "Save",
  Contatto: "Contact",

  // Minigiochi
  Tris: "Tic-tac-toe",
  "Da solo o in coppia.": "Solo or with a friend.",
  "Da solo": "Solo",
  "In coppia": "Two players",
  "Scegli la modalità": "Choose a mode",
  "Scegli la difficoltà": "Choose a difficulty",
  Facile: "Easy",
  Medio: "Medium",
  Difficile: "Hard",
  "Cambia modalità": "Change mode",
  "Il tuo turno": "Your turn",
  "Turno del bot": "Bot’s turn",
  "Turno Utente 1": "Player 1’s turn",
  "Turno Utente 2": "Player 2’s turn",
  "Hai vinto!": "You won!",
  "Ha vinto il bot!": "The bot won!",
  "Ha vinto Utente 1!": "Player 1 won!",
  "Ha vinto Utente 2!": "Player 2 won!",
  "Pareggio!": "It’s a draw!",
  "Griglia Tris": "Tic-tac-toe board",
  Casella: "Cell",
  vuota: "empty",
  Minigiochi: "Mini-games",
  "Minigioco scratchcard: gratta via la rabbia.":
    "Scratchcard mini-game: scratch your anger away.",
  "Respira con calma: respirazione guidata.":
    "Breathe calmly: guided breathing.",
  "Playlist Spotify per i momenti tristi.":
    "Spotify playlist for sad moments.",
  "Ascolta un po' di musica nei momenti tristi.":
    "Listen to some music in sad moments.",
  "Ritorna al presente: esercizio di grounding.":
    "Come back to the present: grounding exercise.",
  "Le note della tua giornata": "Your daily notes",
  "Scrivi cosa ti passa per la mente.": "Write whatever comes to mind.",

  // Impostazioni
  // Notifications UI only: the delivered push message remains Italian.
  Notifiche: "Notifications",
  "Su iPhone serve iOS 16.4 o successivo: apri AngyHealth in Safari, scegli Condividi → Aggiungi alla schermata Home e attiva le notifiche dall’app installata.":
    "On iPhone, iOS 16.4 or later is required: open AngyHealth in Safari, choose Share → Add to Home Screen and enable notifications from the installed app.",
  "Per attivare le notifiche, apri AngyHealth in una scheda separata o usa l’app pubblicata.":
    "To enable notifications, open AngyHealth in a separate tab or use the published app.",
  "Questo dispositivo o browser non supporta le notifiche push.": "This device or browser does not support push notifications.",
  "Promemoria attivo alle 16:00 locali. L’orario di consegna dipende dal dispositivo e dalla connessione.":
    "Reminder enabled for 4:00 PM local time. Delivery time depends on your device and connection.",
  "Il servizio notifiche non è ancora configurato.": "The notification service is not configured yet.",
  "Il permesso notifiche è negato o revocato. Puoi riabilitarlo nelle impostazioni del dispositivo o del browser.":
    "Notification permission is denied or revoked. You can enable it again in your device or browser settings.",
  "Il permesso è concesso: disattiva e riattiva Notifiche per registrare nuovamente questo dispositivo.":
    "Permission is granted: turn Notifications off and on again to register this device again.",
  "Impossibile verificare le notifiche. Riprova quando sei online.": "Unable to check notifications. Try again when you are online.",
  "Notifiche non autorizzate. AngyHealth continua a funzionare normalmente.": "Notifications were not permitted. AngyHealth continues to work normally.",
  "Attivazione non riuscita. Riprova.": "Activation failed. Please try again.",
  "Preferenza attiva, ma la memoria del dispositivo non è disponibile.": "Preference enabled, but device storage is unavailable.",
  "Notifiche giornaliere disattivate.": "Daily notifications disabled.",
  "Notifiche disattivate; la preferenza locale non può essere salvata su questo dispositivo.": "Notifications disabled; the local preference cannot be saved on this device.",
  "Notifiche disattivate su questo dispositivo. La conferma dell’interruzione lato server richiede una connessione: riapri le Impostazioni quando sei online.":
    "Notifications disabled on this device. Confirming that delivery has stopped requires a connection: reopen Settings when you are online.",
  "Vuoi ricevere ogni giorno un piccolo promemoria da AngyHealth?": "Would you like a little reminder from AngyHealth every day?",
  "Attiva notifiche": "Enable notifications",
  "Non adesso": "Not now",
  "Registrazione push non disponibile": "Push registration is unavailable",
  "Preferenza push non confermata": "Push preference could not be confirmed",
  "Servizio push non supportato": "Push service is not supported",
  "Notifiche non configurate": "Notifications are not configured",
  "Apri nuovamente le Impostazioni per registrare questo dispositivo": "Reopen Settings to register this device",
  "Disattivazione non confermata: riprova quando sei online": "Disabling could not be confirmed: try again when you are online",
  "Registrazione push necessaria": "Push registration is required",
  "Impossibile verificare la registrazione push": "Unable to verify push registration",
  "Registrazione appartenente a un’altra sessione: disattiva e riattiva le notifiche": "Registration belongs to another session: turn notifications off and on again",
  "Impossibile attivare la pianificazione push": "Unable to enable scheduled push notifications",
  Impostazioni: "Settings",
  Vibrazione: "Vibration",
  "Feedback tattile": "Haptic feedback",
  "Feedback visivo": "Visual feedback",
  "Modalità notte": "Night mode",
  "Modalità giorno": "Day mode",
  "Torna al pin": "Back to the pin",
  "Traduci in inglese": "Translate in italian",

  // Rabbia
  "Sei arrabbiata? Gratta via la tua rabbia!":
    "Are you angry? Scratch your anger away!",
  "Aggiungi le tue foto, e gratta via la rabbia!":
    "Add your photos and scratch the anger away!",
  "La tua foto da grattare": "Your photo to scratch",
  "Ricarica il minigioco": "Restart the mini-game",
  "Scegli una nuova foto": "Choose a new photo",

  // Panico
  "Sei in panico? Respira con calma": "Panicking? Breathe calmly",
  Inspira: "Breathe in",
  Trattieni: "Hold",
  Espira: "Breathe out",
  "Hai completato l'esercizio!": "You completed the exercise!",
  Ricomincia: "Start again",
  Pausa: "Pause",
  Riprendi: "Resume",
  "▶ Play": "▶ Play",
  "⏸ Pausa": "⏸ Pause",

  // Tristezza
  "Sei triste? Ascolta un po di musica!": "Feeling sad? Listen to some music!",
  "Apri la playlist su Spotify": "Open the playlist on Spotify",
  "Playlist Spotify": "Spotify playlist",

  // Ansia
  "Sei in ansia? Ritorna al presente": "Feeling anxious? Come back to the present",
  "Trova 5 cose che vedi": "Find 5 things you can see",
  "Trova 4 cose che puoi toccare": "Find 4 things you can touch",
  "Trova 3 cose che puoi ascoltare": "Find 3 things you can hear",
  "Trova 2 cose che ti piacciono": "Find 2 things you like",
  "Scegli una cosa che ti fa stare bene": "Choose one thing that makes you feel good",
  "Brava! Hai completato l'esercizio.": "Well done! You completed the exercise.",
  "Prenditi un momento e continua con calma.":
    "Take a moment and carry on calmly.",

  // PIN
  'Inserisci il codice "0000".': 'Enter the code "0000".',
  "Cifre inserite": "Entered digits",
  "Codice errato": "Wrong code",
  Cancella: "Delete",
  Conferma: "Confirm",

  // Note
  "Foglio di carta": "Sheet of paper",
  Modalità: "Mode",
  Dimensione: "Size",
  Colore: "Color",
  Font: "Font",
  Trasparenza: "Transparency",
  Azioni: "Actions",
  Fogli: "Sheets",
  Scrittura: "Writing",
  Disegno: "Drawing",
  Riduci: "Decrease",
  Aumenta: "Increase",
  Elimina: "Delete",
  Annulla: "Cancel",
  "Nuovo foglio": "New sheet",
  "Foglio precedente": "Previous sheet",
  "Foglio successivo": "Next sheet",
  "Cancella foglio": "Delete sheet",
  "Vuoi davvero eliminare questo foglio?":
    "Do you really want to delete this sheet?",
  Foglio: "Sheet",
  di: "of",
  Corsivo: "Cursive",
  Elegante: "Elegant",
  "Macchina da scrivere": "Typewriter",
  // Privacy e cookie
  "La tua privacy conta": "Your privacy matters",
  "Utilizziamo cookie e tecnologie simili per far funzionare AngyHealth, capire come viene utilizzato e, se autorizzato, migliorare la tua esperienza. Puoi accettare tutti i cookie, rifiutare quelli non necessari oppure scegliere quali consentire.":
    "We use cookies and similar technologies to run AngyHealth, understand how it is used and, if you allow it, improve your experience. You can accept all cookies, reject the non-essential ones or choose which ones to allow.",
  "Accetta tutti": "Accept all",
  "Rifiuta non necessari": "Reject non-essential",
  Personalizza: "Customise",
  "Impostazioni privacy": "Privacy settings",
  "Cookie necessari": "Necessary cookies",
  "Cookie analitici": "Analytics cookies",
  "Cookie pubblicitari": "Advertising cookies",
  "Salva preferenze": "Save preferences",
  "Preferenze cookie": "Cookie preferences",

  // Installazione PWA
  "Installa App AngyHealth": "Install AngyHealth App",
  "AngyHealth è già installata": "AngyHealth is already installed",
  "L'app è già installata su questo dispositivo e stai usando la versione installata.":
    "The app is already installed on this device and you are using the installed version.",
  "Installa AngyHealth su iPhone": "Install AngyHealth on iPhone",
  "1. Premi il pulsante Condividi di Safari.": "1. Tap the Safari Share button.",
  '2. Seleziona "Aggiungi alla schermata Home".': '2. Select "Add to Home Screen".',
  '3. Conferma premendo "Aggiungi".': '3. Confirm by tapping "Add".',
  'Per installare AngyHealth, apri il menu del browser e scegli "Installa app" oppure "Aggiungi a schermata Home".':
    'To install AngyHealth, open the browser menu and choose "Install app" or "Add to Home Screen".',
  Chiudi: "Close",

  "Sei offline": "You are offline",
  "Controlla la tua connessione Internet e riprova.":
    "Check your Internet connection and try again.",
};

/** Restituisce la funzione di traduzione per la lingua attiva. */
export function useT() {
  const lang = useLang();
  return (s: string) => (lang === "en" ? (EN[s] ?? s) : s);
}
