import type { Content } from './types';

const es: Content = {
  "meta": {
    "title": "Luis Felipe Henao | Ingeniero de Datos Senior",
    "description": "Hola, soy Felipe: ingeniero de datos senior en París. Construyo pipelines y herramientas con Google Cloud, BigQuery, Airflow y Spark. Trabajo, proyectos propios y running."
  },
  "nav": {
    "work": "Proyectos",
    "training": "Entrenamiento",
    "contact": "Contacto",
    "cv": "CV"
  },
  "skip": "Saltar al contenido",
  "hero": {
    "greeting": "Hola, soy Felipe.",
    "intro": "Ingeniero de datos en París. Construyo pipelines y herramientas que facilitan las operaciones a quienes dependen de ellas.",
    "life": "Lejos del teclado me encontrarás corriendo, haciendo Hyrox, Crossfit o nadando un poco, y estos días preparando mi segundo maratón: París 2027. Ven a decir hola.",
    "role": "Ingeniero de Datos Senior en LiveRamp",
    "certifiedLabel": "Certificaciones Google Cloud:",
    "certs": [
      "Cloud Architect",
      "Generative AI Leader"
    ]
  },
  "work": {
    "title": "Cosas que he construido",
    "atWork": "En el trabajo",
    "own": "Proyecto personal",
    "note": "Trabajo seleccionado; detalles limitados por privacidad",
    "items": [
      {
        "kind": "atWork",
        "title": "Revisión de publishers multi-agente",
        "text": "Aplicación multi-agente con validación humana que automatiza revisiones éticas de publishers con enfoque de privacidad y redujo el ciclo de aprobación de 4 semanas a 2 días.",
        "href": "projects/validation.html",
        "stack": [
          "Python",
          "FastAPI",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "React"
        ],
        "link": "Ver descripción del proyecto",
        "metric": "4 semanas → 2 días"
      },
      {
        "kind": "own",
        "title": "PDF Toolkit",
        "text": "Una app Android privada y sin conexión para unir, dividir, comprimir y proteger PDF. Hecha con Kotlin y Jetpack Compose.",
        "href": "projects/pdf-toolkit.html",
        "link": "Ver y descargar la app",
        "image": "assets/pdf-toolkit-home.png",
        "stack": [
          "Kotlin",
          "Jetpack Compose",
          "Android"
        ]
      },
      {
        "kind": "atWork",
        "title": "Pipeline de deduplicación",
        "text": "Pipeline ETL/ELT en Cloud Composer y Dataflow que redujo el tiempo de procesamiento de archivos de una semana a 10 minutos.",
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
        "link": "Ver descripción del proyecto",
        "metric": "1 semana → 10 min"
      },
      {
        "kind": "own",
        "title": "Panel de entrenamiento",
        "text": "Mejores marcas, mi camino al Maratón de París 2027 y el entrenamiento semana a semana, desde Garmin y Strava. Un pequeño pipeline para mis propios datos.",
        "href": "training.html",
        "link": "Abrir panel",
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
        "title": "Pipeline de entrega de identidad de clientes",
        "text": "Pipeline con enfoque de privacidad que cruza archivos de clientes, exporta identificadores hasheados y entrega los resultados en la nube, con una comprobación de tasa de coincidencia.",
        "href": "projects/customer-identity-delivery.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage"
        ],
        "link": "Ver descripción del proyecto"
      },
      {
        "kind": "atWork",
        "title": "Pipeline de ingesta de datos de venta minorista",
        "text": "Pipeline programado que deposita datos de varias marcas en la región analítica de la UE sobre BigQuery, con estrategias de escritura por tabla y métricas de carga.",
        "href": "projects/retail-pos-ingestion.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "SQL"
        ],
        "link": "Ver descripción del proyecto"
      }
    ]
  },
  "how": {
    "title": "Cómo trabajo",
    "items": [
      [
        "Sistemas claros",
        "Quienes usan una herramienta deben poder entenderla."
      ],
      [
        "Entregas cuidadas",
        "Controles de calidad, monitorización y alertas en las rutas de las que dependen los clientes."
      ],
      [
        "Las personas deciden",
        "En la revisión de publishers, los agentes de IA hacen el trabajo y una persona valida."
      ]
    ]
  },
  "contact": {
    "title": "Contacto",
    "cv": "Descargar CV (PDF)"
  },
  "footer": "Luis Felipe Henao.",
  "languages": {
    "speak": "Hablo",
    "items": [
      {
        "code": "es",
        "name": "Español",
        "level": "Nativo"
      },
      {
        "code": "fr",
        "name": "Francés",
        "level": "Fluido",
        "cefr": "C1"
      },
      {
        "code": "en",
        "name": "Inglés",
        "level": "Fluido",
        "cefr": "C1"
      },
      {
        "code": "it",
        "name": "Italiano",
        "level": "Básico",
        "cefr": "A1"
      }
    ]
  }
};

export default es;
