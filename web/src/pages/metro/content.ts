import type { Lang } from '../../lib/language';
import type { MetroText } from './types';

export const content: Record<Lang, MetroText> = {
  "en": {
    "meta": {
      "title": "Paris metro status | Luis Felipe Henao",
      "description": "Live Paris metro line status and disruption history from Île-de-France Mobilités PRIM."
    },
    "back": "← Back to home",
    "note": "Personal project · WIP",
    "title": "Paris metro status",
    "lead": "Current status for every metro line, plus disruption counts by month and year and the longest stretch without a service disruption. Built from PRIM and accumulated from this site’s sync.",
    "footer": "Luis Felipe Henao",
    "labels": {
      "empty": "No metro data yet. Run scripts/sync_metro.py with PRIM_API_KEY, or wait for the GitHub Action.",
      "lines": "Lines",
      "detail": "Line detail",
      "select": "Select a line to see messages and history.",
      "normal": "Normal",
      "perturbed": "Disrupted",
      "blocked": "Blocked",
      "information": "Info",
      "noMessages": "No active messages.",
      "planned": "Planned",
      "until": "Until",
      "yearTotal": "This year",
      "monthTotal": "This month",
      "maxClear": "Max clear days",
      "currentClear": "Current clear streak",
      "byMonth": "Disruptions by month",
      "byYear": "Disruptions by year",
      "noneYet": "No disruptions recorded yet.",
      "updated": "Updated (Paris)",
      "historyFrom": "History from",
      "disrupted": "Disrupted now",
      "normalNow": "Normal now",
      "total": "Lines"
    },
    "how": {
      "title": "How this works",
      "steps": [
        "A GitHub Action calls the Île-de-France Mobilités PRIM traffic API for metro lines every 10 minutes from 7:00 to 21:00 Paris time.",
        "Only active messages set perturbed/blocked. Planned works (PRIM status future) show as Info and do not count as a disruption day.",
        "New disruption IDs are stored once, then counted by first-seen month and year.",
        "Clear-day streaks are consecutive calendar days (Paris time) with no perturbed/blocked status."
      ]
    },
    "credit": "Traffic data © Île-de-France Mobilités via PRIM. Not affiliated with RATP or Île-de-France Mobilités. History starts when this site’s sync began. There is no multiyear backfill."
  },
  "es": {
    "meta": {
      "title": "Estado del metro de París | Luis Felipe Henao",
      "description": "Estado en vivo de las líneas de metro de París e historial de incidencias desde PRIM de Île-de-France Mobilités."
    },
    "back": "← Volver al inicio",
    "note": "Proyecto personal · WIP",
    "title": "Estado del metro de París",
    "lead": "Estado actual de cada línea de metro, conteo de incidencias por mes y año, y la racha más larga sin interrupción de servicio. Datos desde PRIM, acumulados por la sincronización de este sitio.",
    "footer": "Luis Felipe Henao",
    "labels": {
      "empty": "Aún no hay datos. Ejecuta scripts/sync_metro.py con PRIM_API_KEY, o espera la Action de GitHub.",
      "lines": "Líneas",
      "detail": "Detalle de la línea",
      "select": "Elige una línea para ver mensajes e historial.",
      "normal": "Normal",
      "perturbed": "Perturbada",
      "blocked": "Bloqueada",
      "information": "Info",
      "noMessages": "Sin mensajes activos.",
      "planned": "Planificado",
      "until": "Hasta",
      "yearTotal": "Este año",
      "monthTotal": "Este mes",
      "maxClear": "Máx. días sin incidencia",
      "currentClear": "Racha actual sin incidencia",
      "byMonth": "Incidencias por mes",
      "byYear": "Incidencias por año",
      "noneYet": "Aún no hay incidencias registradas.",
      "updated": "Actualizado (París)",
      "historyFrom": "Historial desde",
      "disrupted": "Con incidencia",
      "normalNow": "Normal ahora",
      "total": "Líneas"
    },
    "how": {
      "title": "Cómo funciona",
      "steps": [
        "Una GitHub Action consulta la API PRIM de Île-de-France Mobilités para el metro cada 10 minutos, de 7:00 a 21:00 hora de París.",
        "Solo los mensajes activos marcan perturbado/bloqueado. Los trabajos previstos (estado future en PRIM) se muestran como Info y no cuentan como día con incidencia.",
        "Cada ID de incidencia se guarda una vez y se cuenta por mes y año de primera detección.",
        "Las rachas son días calendario consecutivos (hora de París) sin estado perturbado/bloqueado."
      ]
    },
    "credit": "Datos de tráfico © Île-de-France Mobilités vía PRIM. Sin afiliación con RATP ni Île-de-France Mobilités. El historial empieza con la sincronización de este sitio. Sin datos históricos previos."
  },
  "fr": {
    "meta": {
      "title": "État du métro parisien | Luis Felipe Henao",
      "description": "État en direct des lignes de métro parisiennes et historique des perturbations via PRIM Île-de-France Mobilités."
    },
    "back": "← Retour à l’accueil",
    "note": "Projet personnel · WIP",
    "title": "État du métro parisien",
    "lead": "Statut actuel de chaque ligne, comptages de perturbations par mois et par année, et plus longue période sans incident. Données PRIM accumulées par la synchro de ce site.",
    "footer": "Luis Felipe Henao",
    "labels": {
      "empty": "Pas encore de données. Lancez scripts/sync_metro.py avec PRIM_API_KEY, ou attendez l’Action GitHub.",
      "lines": "Lignes",
      "detail": "Détail de la ligne",
      "select": "Choisissez une ligne pour voir les messages et l’historique.",
      "normal": "Normal",
      "perturbed": "Perturbé",
      "blocked": "Bloqué",
      "information": "Info",
      "noMessages": "Aucun message actif.",
      "planned": "Prévu",
      "until": "Jusqu’à",
      "yearTotal": "Cette année",
      "monthTotal": "Ce mois",
      "maxClear": "Max jours sans incident",
      "currentClear": "Série actuelle sans incident",
      "byMonth": "Perturbations par mois",
      "byYear": "Perturbations par année",
      "noneYet": "Aucune perturbation enregistrée pour l’instant.",
      "updated": "Mis à jour (Paris)",
      "historyFrom": "Historique depuis",
      "disrupted": "Perturbées",
      "normalNow": "Normales",
      "total": "Lignes"
    },
    "how": {
      "title": "Comment ça marche",
      "steps": [
        "Une GitHub Action interroge l’API trafic PRIM d’Île-de-France Mobilités pour le métro toutes les 10 minutes, de 7 h à 21 h heure de Paris.",
        "Seuls les messages actifs donnent perturbé/bloqué. Les travaux annoncés (statut future PRIM) s’affichent en Info et ne comptent pas comme jour perturbé.",
        "Chaque ID de perturbation est stocké une fois, puis compté par mois et année de première observation.",
        "Les séries sont des jours calendaires consécutifs (heure de Paris) sans statut perturbé/bloqué."
      ]
    },
    "credit": "Données trafic © Île-de-France Mobilités via PRIM. Sans affiliation avec la RATP ni Île-de-France Mobilités. L’historique commence au démarrage de la synchro de ce site. Pas de reprise pluriannuelle."
  }
};
