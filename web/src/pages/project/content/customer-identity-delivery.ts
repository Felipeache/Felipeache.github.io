import type { ProjectText } from '../types';

export const customerIdentityDelivery: ProjectText = {
  "en": {
    "meta": {
      "title": "Customer identity delivery pipeline | Luis Felipe Henao",
      "description": "Customer identity delivery pipeline project by Luis Felipe Henao."
    },
    "back": "← Back to projects",
    "note": "Private project",
    "title": "Customer identity delivery pipeline",
    "lead": "A configurable pipeline that matches customer files against a reference identity table, exports hashed contact identifiers, and delivers the results to cloud storage, with a safety check that stops low-quality runs.",
    "sections": [
      {
        "heading": "The problem",
        "text": "Each client needs the same core job: map customer identifiers to hashed contacts and deliver a file. But each one uses different join columns, reference tables, output formats, and destinations. A separate workflow per client does not scale. A bad reference table or input file must also never deliver empty or nearly empty output silently."
      },
      {
        "heading": "How it works",
        "steps": [
          "A file arrival starts a run. Configuration is resolved from shared defaults, a per-client configuration, and optional path-based rules, so one workflow serves many clients.",
          "The input CSV is loaded into a temporary BigQuery table, with its schema taken from the file header or from configuration.",
          "The match runs as SQL in BigQuery: an inner join to the latest reference table on the configured identifiers, returning hashed contact columns and any segment columns the delivery needs.",
          "A match-rate check compares matched rows with input rows. Below a configurable threshold, or with zero matches, the run fails without retries and sends a Slack alert, so bad output is never delivered silently.",
          "The result is exported as a delimited file to a temporary bucket, then copied to the client destination in Cloud Storage or Amazon S3."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Amazon S3",
          "Jinja",
          "Google Cloud Functions",
          "Slack",
          "pytest"
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          "One generic workflow with layered configuration, instead of one pipeline per client.",
          "Matching and output shaping run in BigQuery SQL, which scales better than joins in Python.",
          "Fail closed: the run stops and alerts before any delivery when the match rate is too low.",
          "The output format is chosen from the file path, so one entry point supports several delivery formats.",
          "Core logic is covered by unit tests: destination rules, match-rate calculation, path rules, and output builders."
        ]
      }
    ],
    "privateNote": "This is a private project, so the description stays at a high level and omits internal names and data.",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "meta": {
      "title": "Pipeline de entrega de identidad de clientes | Luis Felipe Henao",
      "description": "Proyecto de pipeline de entrega de identidad de clientes de Luis Felipe Henao."
    },
    "back": "← Volver a proyectos",
    "note": "Proyecto privado",
    "title": "Pipeline de entrega de identidad de clientes",
    "lead": "Un pipeline configurable que cruza archivos de clientes con una tabla de identidades de referencia, exporta identificadores de contacto hasheados y entrega los resultados en almacenamiento en la nube, con una comprobación que detiene las ejecuciones de baja calidad.",
    "sections": [
      {
        "heading": "El problema",
        "text": "Cada cliente necesita el mismo trabajo básico: asociar identificadores de cliente con contactos hasheados y entregar un archivo. Pero cada uno usa columnas de cruce, tablas de referencia, formatos de salida y destinos distintos. Un flujo de trabajo por cliente no escala. Además, una tabla de referencia o un archivo de entrada defectuosos nunca deben entregar una salida vacía o casi vacía sin avisar."
      },
      {
        "heading": "Cómo funciona",
        "steps": [
          "La llegada de un archivo inicia la ejecución. La configuración se resuelve a partir de valores comunes, la configuración de cada cliente y reglas opcionales por ruta, así que un solo flujo sirve a muchos clientes.",
          "El CSV de entrada se carga en una tabla temporal de BigQuery, con el esquema tomado de la cabecera del archivo o de la configuración.",
          "El cruce se ejecuta como SQL en BigQuery: un join interno con la tabla de referencia más reciente sobre los identificadores configurados, devolviendo las columnas de contacto hasheadas y las de segmento que requiera la entrega.",
          "Una comprobación de tasa de coincidencia compara las filas cruzadas con las filas de entrada. Por debajo de un umbral configurable, o si no hay coincidencias, la ejecución falla sin reintentos y envía una alerta a Slack, para que nunca se entregue una salida incorrecta sin aviso.",
          "El resultado se exporta como archivo delimitado a un bucket temporal y después se copia al destino del cliente en Cloud Storage o Amazon S3."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Amazon S3",
          "Jinja",
          "Google Cloud Functions",
          "Slack",
          "pytest"
        ]
      },
      {
        "heading": "Decisiones de diseño",
        "items": [
          "Un flujo genérico con configuración por capas, en lugar de un pipeline por cliente.",
          "El cruce y la forma de la salida se resuelven en SQL de BigQuery, que escala mejor que los joins en Python.",
          "Fallo seguro: la ejecución se detiene y avisa antes de cualquier entrega si la tasa de coincidencia es demasiado baja.",
          "El formato de salida se elige a partir de la ruta del archivo, así que un único punto de entrada admite varios formatos de entrega.",
          "La lógica principal tiene pruebas unitarias: reglas de destino, cálculo de la tasa de coincidencia, reglas por ruta y generadores de salida."
        ]
      }
    ],
    "privateNote": "Este es un proyecto privado, por lo que la descripción se mantiene a alto nivel y omite nombres internos y datos.",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "meta": {
      "title": "Pipeline de livraison d'identités clients | Luis Felipe Henao",
      "description": "Projet de pipeline de livraison d'identités clients de Luis Felipe Henao."
    },
    "back": "← Retour aux projets",
    "note": "Projet privé",
    "title": "Pipeline de livraison d'identités clients",
    "lead": "Un pipeline configurable qui rapproche des fichiers clients d'une table d'identités de référence, exporte des identifiants de contact hachés et livre les résultats dans le stockage cloud, avec un contrôle qui arrête les exécutions de mauvaise qualité.",
    "sections": [
      {
        "heading": "Le problème",
        "text": "Chaque client demande le même travail de base : associer des identifiants clients à des contacts hachés et livrer un fichier. Mais chacun utilise des colonnes de rapprochement, des tables de référence, des formats de sortie et des destinations différents. Un flux de travail par client ne passe pas à l'échelle. Une table de référence ou un fichier d'entrée défectueux ne doit jamais livrer silencieusement une sortie vide ou presque vide."
      },
      {
        "heading": "Fonctionnement",
        "steps": [
          "L'arrivée d'un fichier déclenche l'exécution. La configuration est résolue à partir de valeurs communes, de la configuration de chaque client et de règles optionnelles par chemin, afin qu'un seul flux serve de nombreux clients.",
          "Le CSV d'entrée est chargé dans une table BigQuery temporaire, avec son schéma issu de l'en-tête du fichier ou de la configuration.",
          "Le rapprochement s'exécute en SQL dans BigQuery : une jointure interne avec la table de référence la plus récente sur les identifiants configurés, en renvoyant les colonnes de contact hachées et les colonnes de segment nécessaires à la livraison.",
          "Un contrôle du taux de correspondance compare les lignes rapprochées aux lignes d'entrée. Sous un seuil configurable, ou sans aucune correspondance, l'exécution échoue sans nouvelle tentative et envoie une alerte Slack, afin qu'aucune sortie incorrecte ne soit livrée sans signal.",
          "Le résultat est exporté sous forme de fichier délimité vers un bucket temporaire, puis copié vers la destination du client dans Cloud Storage ou Amazon S3."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Amazon S3",
          "Jinja",
          "Google Cloud Functions",
          "Slack",
          "pytest"
        ]
      },
      {
        "heading": "Choix de conception",
        "items": [
          "Un flux générique à configuration par couches, plutôt qu'un pipeline par client.",
          "Le rapprochement et la forme de la sortie sont traités en SQL dans BigQuery, qui passe mieux à l'échelle que des jointures en Python.",
          "Arrêt en cas d'anomalie : l'exécution s'interrompt et alerte avant toute livraison si le taux de correspondance est trop faible.",
          "Le format de sortie est choisi à partir du chemin du fichier, si bien qu'un seul point d'entrée prend en charge plusieurs formats de livraison.",
          "La logique principale est couverte par des tests unitaires : règles de destination, calcul du taux de correspondance, règles par chemin et générateurs de sortie."
        ]
      }
    ],
    "privateNote": "Il s'agit d'un projet privé, la description reste donc à un niveau général et omet les noms internes et les données.",
    "footer": "Luis Felipe Henao."
  }
};
