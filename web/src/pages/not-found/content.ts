import type { Lang } from '../../lib/language';

export type LostText = Record<'title' | 'heading' | 'lead' | 'hint' | 'home' | 'app' | 'start' | 'over' | 'paused' | 'score' | 'best' | 'canvas' | 'footer', string>;

export const content: Record<Lang, LostText> = {
  "en": {
    "title": "Page not found | Luis Felipe Henao",
    "heading": "This page went missing",
    "lead": "Help it run home, or take the shortcut below.",
    "hint": "Space or ↑ to jump, ↓ to duck. On a phone, tap to jump and hold the lower half to duck.",
    "home": "Back to home",
    "app": "PDF Toolkit",
    "start": "Press Space or tap to run",
    "over": "Ouch! Press Space or tap to try again",
    "paused": "Paused. Press Space or tap",
    "score": "Score",
    "best": "Best",
    "canvas": "Lost Page, a small running game",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "title": "Página no encontrada | Luis Felipe Henao",
    "heading": "Esta página se ha perdido",
    "lead": "Ayúdala a volver a casa corriendo, o usa el atajo de abajo.",
    "hint": "Espacio o ↑ para saltar, ↓ para agacharte. En el móvil, toca para saltar y mantén la mitad inferior para agacharte.",
    "home": "Volver al inicio",
    "app": "PDF Toolkit",
    "start": "Pulsa Espacio o toca para correr",
    "over": "¡Ay! Pulsa Espacio o toca para reintentar",
    "paused": "En pausa. Pulsa Espacio o toca",
    "score": "Puntos",
    "best": "Récord",
    "canvas": "La página perdida, un pequeño juego de correr",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "title": "Page introuvable | Luis Felipe Henao",
    "heading": "Cette page s'est perdue",
    "lead": "Aidez-la à rentrer en courant, ou prenez le raccourci ci-dessous.",
    "hint": "Espace ou ↑ pour sauter, ↓ pour se baisser. Sur mobile, touchez pour sauter et maintenez la moitié basse pour vous baisser.",
    "home": "Retour à l'accueil",
    "app": "PDF Toolkit",
    "start": "Appuyez sur Espace ou touchez pour courir",
    "over": "Aïe ! Espace ou touchez pour réessayer",
    "paused": "En pause. Espace ou touchez",
    "score": "Score",
    "best": "Record",
    "canvas": "La page perdue, un petit jeu de course",
    "footer": "Luis Felipe Henao."
  }
};
