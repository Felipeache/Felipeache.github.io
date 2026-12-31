import type { Content } from './types';

const en: Content = {
  "meta": {
    "title": "Luis Felipe Henao | Senior Data Engineer",
    "description": "Hola, I'm Felipe: a senior data engineer in Paris building pipelines and tools with Google Cloud, BigQuery, Airflow and Spark. Work, side projects and running."
  },
  "nav": {
    "work": "Work",
    "training": "Training",
    "contact": "Contact",
    "cv": "CV"
  },
  "skip": "Skip to content",
  "hero": {
    "greeting": "Hola, I'm Felipe.",
    "intro": "A data engineer in Paris. I build pipelines and tools that make operations easier for the people who rely on them.",
    "life": "Away from the keyboard you'll find me running, doing Hyrox, Crossfit or swimming a bit, and these days training for my second marathon: Paris 2027. Come say hola.",
    "role": "Senior Data Engineer at LiveRamp",
    "certifiedLabel": "Google Cloud certified:",
    "certs": [
      "Cloud Architect",
      "Generative AI Leader"
    ]
  },
  "work": {
    "title": "Things I've built",
    "atWork": "At work",
    "own": "On my own",
    "note": "Selected work; details limited for privacy",
    "items": [
      {
        "kind": "atWork",
        "title": "Multi-agent publisher review",
        "text": "Multi-agent, human-in-the-loop application that automates privacy-aware publisher ethics reviews and cut the approval cycle from 4 weeks to 2 days.",
        "href": "projects/validation.html",
        "stack": [
          "Python",
          "FastAPI",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "React"
        ],
        "link": "View project description",
        "metric": "4 weeks → 2 days"
      },
      {
        "kind": "own",
        "title": "PDF Toolkit",
        "text": "A private, offline Android app to merge, split, compress and protect PDFs. Built with Kotlin and Jetpack Compose.",
        "href": "projects/pdf-toolkit.html",
        "link": "View app and download",
        "image": "assets/pdf-toolkit-home.png",
        "stack": [
          "Kotlin",
          "Jetpack Compose",
          "Android"
        ]
      },
      {
        "kind": "atWork",
        "title": "Deduplication pipeline",
        "text": "ETL/ELT pipeline on Cloud Composer and Dataflow that cut file processing time from one week to 10 minutes.",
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
        "link": "View project description",
        "metric": "1 week → 10 min"
      },
      {
        "kind": "own",
        "title": "Training dashboard",
        "text": "Personal bests, my road to the Paris Marathon 2027 and week-by-week training, from Garmin and Strava. A small pipeline for my own data.",
        "href": "training.html",
        "link": "Open dashboard",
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
        "title": "Customer identity delivery pipeline",
        "text": "Privacy-aware pipeline that matches customer files, exports hashed identifiers, and delivers results to cloud storage, with a match-rate safety check.",
        "href": "projects/customer-identity-delivery.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage"
        ],
        "link": "View project description"
      },
      {
        "kind": "atWork",
        "title": "Retail point-of-sale ingestion pipeline",
        "text": "Scheduled pipeline that lands multi-brand retail data in the EU analytics region on BigQuery, with per-table write strategies and load metrics.",
        "href": "projects/retail-pos-ingestion.html",
        "stack": [
          "Python",
          "Apache Airflow",
          "BigQuery",
          "Cloud Storage",
          "SQL"
        ],
        "link": "View project description"
      }
    ]
  },
  "how": {
    "title": "How I work",
    "items": [
      [
        "Clear systems",
        "The people who run a tool should be able to understand it."
      ],
      [
        "Careful delivery",
        "Quality checks, monitoring and alerts on the paths customers depend on."
      ],
      [
        "People make the call",
        "In the publisher review, AI agents do the work and a human stays in the loop."
      ]
    ]
  },
  "contact": {
    "title": "Contact",
    "cv": "Download CV (PDF)"
  },
  "footer": "Luis Felipe Henao.",
  "languages": {
    "speak": "I speak",
    "items": [
      {
        "code": "es",
        "name": "Spanish",
        "level": "Native"
      },
      {
        "code": "fr",
        "name": "French",
        "level": "Fluent",
        "cefr": "C1"
      },
      {
        "code": "en",
        "name": "English",
        "level": "Fluent",
        "cefr": "C1"
      },
      {
        "code": "it",
        "name": "Italian",
        "level": "Basic",
        "cefr": "A1"
      }
    ]
  }
};

export default en;
