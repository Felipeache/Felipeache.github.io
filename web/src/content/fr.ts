import type { Content } from './types';

const fr: Content = {
  "meta": {
    "title": "Luis Felipe Henao | Ingénieur Data Senior",
    "description": "Hola, moi c'est Felipe : ingénieur data senior à Paris. Je construis des pipelines et des outils avec Google Cloud, BigQuery, Airflow et Spark. Travail, projets perso et course à pied."
  },
  "nav": {
    "work": "Projets",
    "training": "Entraînement",
    "contact": "Contact",
    "cv": "CV"
  },
  "skip": "Aller au contenu",
  "hero": {
    "greeting": "Hola, moi c'est Felipe.",
    "intro": "Ingénieur data à Paris. Je construis des pipelines et des outils qui simplifient les opérations pour celles et ceux qui en dépendent.",
    "life": "Loin du clavier, je cours, je fais du Hyrox, du Crossfit ou je nage un peu, et en ce moment je prépare mon deuxième marathon : Paris 2027. Venez dire hola.",
    "role": "Ingénieur Data Senior chez LiveRamp",
    "certifiedLabel": "Certifié Google Cloud :",
    "certs": [
      "Cloud Architect",
      "Generative AI Leader"
    ]
  },
  "work": {
    "title": "Ce que j'ai construit",
    "atWork": "Au travail",
    "own": "En perso",
    "note": "Travaux sélectionnés ; détails limités pour des raisons de confidentialité",
    "items": [
      {
        "kind": "atWork",
        "title": "Revue de publishers multi-agents",
        "text": "Application multi-agents avec validation humaine qui automatise des revues éthiques de publishers respectueuses de la vie privée et a ramené le cycle d'approbation de 4 semaines à 2 jours.",
        "href": "projects/validation.html",
        "stack": [
          "Python",
          "FastAPI",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "React"
        ],
        "link": "Voir la description du projet",
        "metric": "4 semaines → 2 jours"
      },
      {
        "kind": "own",
        "title": "PDF Toolkit",
        "text": "Une application Android privée et hors ligne pour fusionner, diviser, compresser et protéger des PDF. Écrite en Kotlin et Jetpack Compose.",
        "href": "projects/pdf-toolkit.html",
        "link": "Voir et télécharger l'application",
        "image": "assets/pdf-toolkit-home.png",
        "stack": [
          "Kotlin",
          "Jetpack Compose",
          "Android"
        ]
      },
      {
        "kind": "atWork",
        "title": "Pipeline de déduplication",
        "text": "Pipeline ETL/ELT sur Cloud Composer et Dataflow qui a réduit le temps de traitement des fichiers d'une semaine à 10 minutes.",
        "href": "projects/deduplication.html",
        "stack": [
          "Apache Airflow",
          "Cloud Composer",
          "Dataflow",
          "Apache Beam",
          "BigQuery",
          "Cloud Storage",
          "Python"
        ],
        "link": "Voir la description du projet",
        "metric": "1 semaine → 10 min"
      },
      {
        "kind": "own",
        "title": "Tableau de bord d'entraînement",
        "text": "Records personnels, ma route vers le Marathon de Paris 2027 et l'entraînement semaine par semaine, depuis Garmin et Strava. Un petit pipeline pour mes propres données.",
        "href": "training.html",
        "link": "Ouvrir le tableau de bord",
        "stack": [
          "Python",
          "React",
          "Tailwind CSS",
          "GitHub Actions",
          "Garmin",
          "Strava"
        ],
        "image": "assets/training-home.png"
      },
      {
        "kind": "atWork",
        "title": "Pipeline de livraison d'identités clients",
        "text": "Pipeline respectueux de la vie privée qui rapproche les fichiers clients, exporte des identifiants hachés et livre les résultats dans le cloud, avec un contrôle du taux de correspondance.",
        "href": "projects/customer-identity-delivery.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage"
        ],
        "link": "Voir la description du projet"
      },
      {
        "kind": "atWork",
        "title": "Pipeline d'ingestion des données de point de vente retail",
        "text": "Pipeline planifié qui dépose les données multi-marques dans la région analytique UE sur BigQuery, avec des stratégies d'écriture par table et des métriques de chargement.",
        "href": "projects/retail-pos-ingestion.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "SQL"
        ],
        "link": "Voir la description du projet"
      }
    ]
  },
  "how": {
    "title": "Ma façon de travailler",
    "items": [
      [
        "Des systèmes clairs",
        "Les personnes qui utilisent un outil doivent pouvoir le comprendre."
      ],
      [
        "Des livraisons soignées",
        "Contrôles de qualité, monitoring et alerting sur les parcours dont dépendent les clients."
      ],
      [
        "L'humain décide",
        "Dans la revue des publishers, des agents IA font le travail et un humain valide."
      ]
    ]
  },
  "contact": {
    "title": "Contact",
    "cv": "Télécharger le CV (PDF)"
  },
  "footer": "Luis Felipe Henao.",
  "languages": {
    "speak": "Je parle",
    "items": [
      {
        "code": "es",
        "name": "Espagnol",
        "level": "Langue maternelle"
      },
      {
        "code": "fr",
        "name": "Français",
        "level": "Courant",
        "cefr": "C1"
      },
      {
        "code": "en",
        "name": "Anglais",
        "level": "Courant",
        "cefr": "C1"
      },
      {
        "code": "it",
        "name": "Italien",
        "level": "Notions",
        "cefr": "A1"
      }
    ]
  }
};

export default fr;
