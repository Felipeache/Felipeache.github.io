import type { ProjectText } from '../types';

export const deduplication: ProjectText = {
  "en": {
    "meta": {
      "title": "Deduplication pipeline | Luis Felipe Henao",
      "description": "Deduplication pipeline project by Luis Felipe Henao."
    },
    "back": "← Back to projects",
    "note": "Private project",
    "title": "Deduplication pipeline",
    "lead": "A batch data pipeline that matches an incoming file against a source file, removes duplicates, and produces a sorted extract ready for delivery.",
    "sections": [
      {
        "heading": "The problem",
        "text": "Incoming files must be matched against a source dataset, and duplicate records removed before the output is delivered. File processing used to take about a week."
      },
      {
        "heading": "How it works",
        "steps": [
          "Two Dataflow ingestion jobs run in parallel: one loads the incoming file and one loads the source file. Each runs on 3 workers inside a private network.",
          "A BigQuery SQL step matches incoming records to the source. A LEFT JOIN flags each match, so duplicates are identified in the warehouse rather than in Python.",
          "A second matching step reads run metadata from Cloud Storage, joins it with the first results, and writes the matched extract.",
          "A final task sorts the CSV in Cloud Storage, so the output is ready for delivery."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Apache Airflow",
          "Google Cloud Composer",
          "Dataflow",
          "BigQuery",
          "Cloud Storage",
          "Python"
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          "Ingestion is parallel, so the two inputs do not wait on each other.",
          "Matching runs as SQL in BigQuery, so the joins use the warehouse engine.",
          "The DAG has no schedule and runs on demand, so every run is deliberate.",
          "Intermediate results are kept in Cloud Storage and BigQuery, so each step can be checked on its own."
        ]
      }
    ],
    "impact": {
      "heading": "Impact",
      "stat": {
        "num": "10",
        "unit": " min",
        "label": "file processing time, down from one week"
      },
      "text": "File processing time went from one week to 10 minutes."
    },
    "privateNote": "This is a private project, so the description stays at a high level and omits internal names and data.",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "meta": {
      "title": "Pipeline de deduplicación | Luis Felipe Henao",
      "description": "Proyecto de pipeline de deduplicación de Luis Felipe Henao."
    },
    "back": "← Volver a proyectos",
    "note": "Proyecto privado",
    "title": "Pipeline de deduplicación",
    "lead": "Un pipeline de datos por lotes que cruza un archivo entrante con un archivo fuente, elimina los duplicados y genera un extracto ordenado listo para entregar.",
    "sections": [
      {
        "heading": "El problema",
        "text": "Los archivos entrantes deben cruzarse con un conjunto de datos fuente, y los registros duplicados deben eliminarse antes de la entrega. El procesamiento de archivos solía tardar alrededor de una semana."
      },
      {
        "heading": "Cómo funciona",
        "steps": [
          "Dos trabajos de ingesta de Dataflow se ejecutan en paralelo: uno carga el archivo entrante y otro el archivo fuente. Cada uno usa 3 workers dentro de una red privada.",
          "Un paso de SQL en BigQuery cruza los registros entrantes con la fuente. Un LEFT JOIN marca cada coincidencia, así que los duplicados se identifican en el almacén de datos y no en Python.",
          "Un segundo paso de cruce lee los metadatos de la ejecución desde Cloud Storage, los une con los primeros resultados y escribe el extracto cruzado.",
          "Una tarea final ordena el CSV en Cloud Storage, para que la salida esté lista para entregar."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Apache Airflow",
          "Google Cloud Composer",
          "Dataflow",
          "BigQuery",
          "Cloud Storage",
          "Python"
        ]
      },
      {
        "heading": "Decisiones de diseño",
        "items": [
          "La ingesta es paralela, así que las dos entradas no esperan una a la otra.",
          "El cruce se ejecuta como SQL en BigQuery, de modo que los joins usan el motor del almacén de datos.",
          "El DAG no tiene programación y se ejecuta bajo demanda, así que cada ejecución es deliberada.",
          "Los resultados intermedios se guardan en Cloud Storage y BigQuery, para poder revisar cada paso por separado."
        ]
      }
    ],
    "impact": {
      "heading": "Impacto",
      "stat": {
        "num": "10",
        "unit": " min",
        "label": "tiempo de procesamiento de archivos, antes una semana"
      },
      "text": "El tiempo de procesamiento de archivos pasó de una semana a 10 minutos."
    },
    "privateNote": "Este es un proyecto privado, por lo que la descripción se mantiene a alto nivel y omite nombres internos y datos.",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "meta": {
      "title": "Pipeline de déduplication | Luis Felipe Henao",
      "description": "Projet de pipeline de déduplication de Luis Felipe Henao."
    },
    "back": "← Retour aux projets",
    "note": "Projet privé",
    "title": "Pipeline de déduplication",
    "lead": "Un pipeline de données par lots qui rapproche un fichier entrant d'un fichier source, supprime les doublons et produit un extrait trié, prêt à être livré.",
    "sections": [
      {
        "heading": "Le problème",
        "text": "Les fichiers entrants doivent être rapprochés d'un jeu de données source, et les enregistrements en double supprimés avant la livraison. Le traitement des fichiers prenait environ une semaine."
      },
      {
        "heading": "Fonctionnement",
        "steps": [
          "Deux jobs d'ingestion Dataflow s'exécutent en parallèle : l'un charge le fichier entrant, l'autre le fichier source. Chacun utilise 3 workers dans un réseau privé.",
          "Une étape SQL dans BigQuery rapproche les enregistrements entrants de la source. Une jointure LEFT JOIN marque chaque correspondance, de sorte que les doublons sont identifiés dans l'entrepôt de données et non en Python.",
          "Une seconde étape de rapprochement lit les métadonnées d'exécution dans Cloud Storage, les joint aux premiers résultats et écrit l'extrait rapproché.",
          "Une tâche finale trie le CSV dans Cloud Storage, afin que la sortie soit prête à être livrée."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Apache Airflow",
          "Google Cloud Composer",
          "Dataflow",
          "BigQuery",
          "Cloud Storage",
          "Python"
        ]
      },
      {
        "heading": "Choix de conception",
        "items": [
          "L'ingestion est parallèle, donc les deux entrées n'attendent pas l'une l'autre.",
          "Le rapprochement s'exécute en SQL dans BigQuery, pour que les jointures utilisent le moteur de l'entrepôt.",
          "Le DAG n'a pas de planification et se lance à la demande, donc chaque exécution est délibérée.",
          "Les résultats intermédiaires sont conservés dans Cloud Storage et BigQuery, pour pouvoir vérifier chaque étape séparément."
        ]
      }
    ],
    "impact": {
      "heading": "Impact",
      "stat": {
        "num": "10",
        "unit": " min",
        "label": "temps de traitement des fichiers, contre une semaine"
      },
      "text": "Le temps de traitement des fichiers est passé d'une semaine à 10 minutes."
    },
    "privateNote": "Il s'agit d'un projet privé, la description reste donc à un niveau général et omet les noms internes et les données.",
    "footer": "Luis Felipe Henao."
  }
};
