import type { ProjectText } from '../types';

export const retailPosIngestion: ProjectText = {
  "en": {
    "meta": {
      "title": "Retail point-of-sale ingestion pipeline | Luis Felipe Henao",
      "description": "Retail point-of-sale ingestion pipeline project by Luis Felipe Henao."
    },
    "back": "← Back to projects",
    "note": "Private project",
    "title": "Retail point-of-sale ingestion pipeline",
    "lead": "A scheduled pipeline that picks up new partitions of retail sales and reference data from a partner dataset, lands them in the analytics region, applies the right write strategy per table, and records load metrics for monitoring.",
    "sections": [
      {
        "heading": "The problem",
        "text": "Several retail business units publish partitioned tables of products, transactions, sites, audiences, and profiles into a shared project. Analytics needs those partitions in the right region, written with the correct strategy, and measured so operators can see what changed. Manual copies for each unit cannot keep up with daily partitions."
      },
      {
        "heading": "How it works",
        "steps": [
          "The workflow runs on weekday mornings. Each supported business unit has its own task group, driven by its own configuration of tables and destinations.",
          "For each unit, the run checks the source tables for partitions newer than the last pull date, which is stored in a keeper table.",
          "New partitions are copied into temporary landing tables. Tables that need upserts import every new partition, and the others import the latest one.",
          "If the landing location is not the EU analytics region, tables are exported as Parquet to Cloud Storage and reloaded into an EU dataset. Tables already in the EU skip this step.",
          "Each table then follows its write mode: an incremental upsert with delete and insert statements, a replace of the latest partition, or a scheduled truncate-and-append for profile tables. Some tables are exported as CSV for matching. Customer identifiers are hashed during transformation where configured.",
          "Row counts for inserts, updates, deletes, and processed rows are written to a BigQuery stats table, so volume changes are visible without reading task logs."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Parquet",
          "SQL"
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          "One scheduled workflow with a task group per business unit, so brands share orchestration and keep their table lists in separate configuration.",
          "A keeper table tracks the last pull date, so each run processes only new partitions.",
          "Cross-region copies go through Parquet in Cloud Storage, which keeps the data inside the EU analytics region.",
          "Explicit write modes per table: upsert for transactional and product feeds, replace for simpler dimensions, and truncate-and-append for selected profile tables.",
          "Metrics are stored after each update, so volume changes show up in a table and not only in logs."
        ]
      }
    ],
    "privateNote": "This is a private project, so the description stays at a high level and omits internal names and data.",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "meta": {
      "title": "Pipeline de ingesta de datos de venta minorista | Luis Felipe Henao",
      "description": "Proyecto de pipeline de ingesta de datos de venta minorista de Luis Felipe Henao."
    },
    "back": "← Volver a proyectos",
    "note": "Proyecto privado",
    "title": "Pipeline de ingesta de datos de venta minorista",
    "lead": "Un pipeline programado que recoge nuevas particiones de datos de ventas y de referencia de un dataset de un socio, las deposita en la región analítica, aplica la estrategia de escritura adecuada a cada tabla y registra métricas de carga para su monitorización.",
    "sections": [
      {
        "heading": "El problema",
        "text": "Varias unidades de negocio minorista publican tablas particionadas de productos, transacciones, tiendas, audiencias y perfiles en un proyecto compartido. Analítica necesita esas particiones en la región correcta, escritas con la estrategia adecuada y medidas para saber qué cambió. Las copias manuales para cada unidad no siguen el ritmo de las particiones diarias."
      },
      {
        "heading": "Cómo funciona",
        "steps": [
          "El flujo se ejecuta los días laborables por la mañana. Cada unidad de negocio tiene su propio grupo de tareas, definido por su configuración de tablas y destinos.",
          "Para cada unidad, la ejecución comprueba si las tablas de origen tienen particiones más recientes que la última fecha de extracción, guardada en una tabla de control.",
          "Las nuevas particiones se copian a tablas temporales de llegada. Las tablas que necesitan upserts importan todas las particiones nuevas, y las demás solo la más reciente.",
          "Si la ubicación de llegada no es la región analítica de la UE, las tablas se exportan en Parquet a Cloud Storage y se recargan en un dataset de la UE. Las tablas que ya están en la UE omiten este paso.",
          "Cada tabla sigue su modo de escritura: upsert incremental con sentencias de borrado e inserción, reemplazo de la partición más reciente, o truncado y adición programados para tablas de perfiles. Algunas tablas se exportan en CSV para su cruce. Los identificadores de cliente se hashean durante la transformación cuando está configurado.",
          "Los recuentos de inserciones, actualizaciones, borrados y filas procesadas se guardan en una tabla de estadísticas de BigQuery, para ver los cambios de volumen sin leer los registros de las tareas."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Parquet",
          "SQL"
        ]
      },
      {
        "heading": "Decisiones de diseño",
        "items": [
          "Un flujo programado con un grupo de tareas por unidad de negocio, para compartir la orquestación y mantener las listas de tablas en configuraciones separadas.",
          "Una tabla de control guarda la última fecha de extracción, así que cada ejecución procesa solo particiones nuevas.",
          "Las copias entre regiones pasan por Parquet en Cloud Storage, lo que mantiene los datos dentro de la región analítica de la UE.",
          "Modos de escritura explícitos por tabla: upsert para flujos transaccionales y de producto, reemplazo para dimensiones sencillas, y truncado y adición para tablas de perfiles seleccionadas.",
          "Las métricas se guardan tras cada actualización, así que los cambios de volumen aparecen en una tabla y no solo en los registros."
        ]
      }
    ],
    "privateNote": "Este es un proyecto privado, por lo que la descripción se mantiene a alto nivel y omite nombres internos y datos.",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "meta": {
      "title": "Pipeline d'ingestion des données de point de vente retail | Luis Felipe Henao",
      "description": "Projet de pipeline d'ingestion des données de point de vente retail de Luis Felipe Henao."
    },
    "back": "← Retour aux projets",
    "note": "Projet privé",
    "title": "Pipeline d'ingestion des données de point de vente retail",
    "lead": "Un pipeline planifié qui récupère les nouvelles partitions de données de ventes et de référence depuis un jeu de données partenaire, les dépose dans la région analytique, applique la stratégie d'écriture adaptée à chaque table et enregistre des métriques de chargement pour le suivi.",
    "sections": [
      {
        "heading": "Le problème",
        "text": "Plusieurs unités commerciales retail publient des tables partitionnées de produits, de transactions, de magasins, d'audiences et de profils dans un projet partagé. L'analytique a besoin de ces partitions dans la bonne région, écrites avec la bonne stratégie et mesurées pour savoir ce qui a changé. Des copies manuelles pour chaque unité ne suivent pas le rythme des partitions quotidiennes."
      },
      {
        "heading": "Fonctionnement",
        "steps": [
          "Le flux s'exécute les matins de semaine. Chaque unité commerciale dispose de son propre groupe de tâches, défini par sa configuration de tables et de destinations.",
          "Pour chaque unité, l'exécution vérifie si les tables source contiennent des partitions plus récentes que la dernière date d'extraction, conservée dans une table de contrôle.",
          "Les nouvelles partitions sont copiées dans des tables temporaires d'atterrissage. Les tables qui nécessitent des upserts importent toutes les nouvelles partitions, les autres seulement la plus récente.",
          "Si l'emplacement d'atterrissage n'est pas la région analytique UE, les tables sont exportées au format Parquet vers Cloud Storage puis rechargées dans un jeu de données UE. Les tables déjà en UE sautent cette étape.",
          "Chaque table suit son mode d'écriture : upsert incrémental par instructions SQL de suppression et d'insertion, remplacement de la partition la plus récente, ou troncature et ajout planifiés pour les tables de profils. Certaines tables sont exportées en CSV pour le rapprochement. Les identifiants clients sont hachés pendant la transformation lorsque c'est configuré.",
          "Les compteurs d'insertions, de mises à jour, de suppressions et de lignes traitées sont écrits dans une table de statistiques BigQuery, pour repérer les variations de volume sans lire les journaux des tâches."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "Parquet",
          "SQL"
        ]
      },
      {
        "heading": "Choix de conception",
        "items": [
          "Un flux planifié avec un groupe de tâches par unité commerciale, pour partager l'orchestration tout en gardant les listes de tables dans des configurations séparées.",
          "Une table de contrôle mémorise la dernière date d'extraction, si bien que chaque exécution ne traite que les nouvelles partitions.",
          "Les copies inter-régions passent par Parquet dans Cloud Storage, ce qui maintient les données dans la région analytique UE.",
          "Des modes d'écriture explicites par table : upsert pour les flux transactionnels et produits, remplacement pour les dimensions simples, et troncature avec ajout pour certaines tables de profils.",
          "Les métriques sont enregistrées après chaque mise à jour, de sorte que les variations de volume apparaissent dans une table et pas seulement dans les journaux."
        ]
      }
    ],
    "privateNote": "Il s'agit d'un projet privé, la description reste donc à un niveau général et omet les noms internes et les données.",
    "footer": "Luis Felipe Henao."
  }
};
