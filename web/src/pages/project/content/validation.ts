import type { ProjectText } from '../types';

export const validation: ProjectText = {
  "en": {
    "meta": {
      "title": "Multi-agent publisher review | Luis Felipe Henao",
      "description": "Multi-agent publisher review project by Luis Felipe Henao."
    },
    "back": "← Back to projects",
    "note": "Private project",
    "title": "Multi-agent publisher review",
    "lead": "An evaluation system that captures evidence from partner websites in a browser, has AI agents answer a fixed set of privacy questions from that evidence, and routes the results through human review.",
    "sections": [
      {
        "heading": "The problem",
        "text": "Checking whether a website meets privacy requirements means reading its policy, testing its consent dialogs, and recording the evidence. Done by hand, it is slow and hard to repeat consistently."
      },
      {
        "heading": "Outcome",
        "text": "I designed and built the application. Publisher reviews that used to take four weeks now take two days, and a person still makes every final decision.",
        "stats": [
          {
            "num": "4",
            "unit": " weeks",
            "label": "approval cycle before"
          },
          {
            "num": "2",
            "unit": " days",
            "label": "approval cycle now"
          }
        ]
      },
      {
        "heading": "How it works",
        "steps": [
          "Batch submission: a set of partner URLs is grouped into a batch and processed as individual jobs.",
          "Browser capture: a Playwright worker opens each page and stores screenshots and text as evidence.",
          "Text cleaning: an agent strips markup, scripts, and boilerplate, leaving only the policy text.",
          "Checklist analysis: an agent answers a fixed set of questions from the captured evidence. If the evidence does not show the answer, it returns not_found rather than guessing.",
          "Human review: reviewers check each result, add comments, and record a decision. Every decision goes to the audit log.",
          "Live progress: job status is pushed to the browser over WebSocket while the batch runs."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "FastAPI",
          "SQLAlchemy",
          "MySQL",
          "SQLite",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "Okta",
          "WebSocket",
          "React",
          "TypeScript"
        ]
      },
      {
        "heading": "Design decisions",
        "items": [
          "Answers come from the evidence only. Missing evidence is recorded as not_found, which keeps unsupported answers out of the results.",
          "Each job moves through an explicit state machine, so failures and retries are visible and recoverable.",
          "The same codebase runs on SQLite for local work and MySQL in production.",
          "Authentication uses Okta JWTs, and every review action is recorded in the audit log."
        ]
      }
    ],
    "privateNote": "This is a private project, so the description stays at a high level and omits internal names and data.",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "meta": {
      "title": "Revisión de publishers multi-agente | Luis Felipe Henao",
      "description": "Proyecto de sitio de validación agéntica de Luis Felipe Henao."
    },
    "back": "← Volver a proyectos",
    "note": "Proyecto privado",
    "title": "Revisión de publishers multi-agente",
    "lead": "Un sistema de evaluación que captura evidencias de sitios web de socios en un navegador, hace que agentes de IA respondan un conjunto fijo de preguntas de privacidad a partir de esas evidencias, y envía los resultados a revisión humana.",
    "sections": [
      {
        "heading": "El problema",
        "text": "Comprobar si un sitio web cumple los requisitos de privacidad implica leer su política, probar sus diálogos de consentimiento y registrar las evidencias. Hecho a mano, es lento y difícil de repetir de forma consistente."
      },
      {
        "heading": "Resultado",
        "text": "Diseñé y desarrollé la aplicación. Las revisiones de publishers que antes tardaban cuatro semanas ahora tardan dos días, y una persona sigue tomando cada decisión final.",
        "stats": [
          {
            "num": "4",
            "unit": " semanas",
            "label": "ciclo de aprobación antes"
          },
          {
            "num": "2",
            "unit": " días",
            "label": "ciclo de aprobación ahora"
          }
        ]
      },
      {
        "heading": "Cómo funciona",
        "steps": [
          "Envío por lotes: un conjunto de URL de socios se agrupa en un lote y se procesa como trabajos individuales.",
          "Captura en el navegador: un worker de Playwright abre cada página y guarda capturas de pantalla y texto como evidencia.",
          "Limpieza de texto: un agente elimina el marcado, los scripts y el contenido repetido, y deja solo el texto de la política.",
          "Análisis de la lista de comprobación: un agente responde un conjunto fijo de preguntas a partir de las evidencias capturadas. Si la evidencia no muestra la respuesta, devuelve not_found en lugar de adivinar.",
          "Revisión humana: los revisores comprueban cada resultado, añaden comentarios y registran una decisión. Cada decisión queda en el registro de auditoría.",
          "Progreso en tiempo real: el estado de los trabajos se envía al navegador por WebSocket mientras el lote se ejecuta."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "FastAPI",
          "SQLAlchemy",
          "MySQL",
          "SQLite",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "Okta",
          "WebSocket",
          "React",
          "TypeScript"
        ]
      },
      {
        "heading": "Decisiones de diseño",
        "items": [
          "Las respuestas provienen solo de las evidencias. Una evidencia ausente se registra como not_found, lo que evita que respuestas sin respaldo lleguen a los resultados.",
          "Cada trabajo avanza por una máquina de estados explícita, así que los fallos y los reintentos son visibles y recuperables.",
          "El mismo código funciona con SQLite para el trabajo local y con MySQL en producción.",
          "La autenticación usa JWT de Okta, y cada acción de revisión queda registrada en el registro de auditoría."
        ]
      }
    ],
    "privateNote": "Este es un proyecto privado, por lo que la descripción se mantiene a alto nivel y omite nombres internos y datos.",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "meta": {
      "title": "Revue de publishers multi-agents | Luis Felipe Henao",
      "description": "Projet de site de validation agentique de Luis Felipe Henao."
    },
    "back": "← Retour aux projets",
    "note": "Projet privé",
    "title": "Revue de publishers multi-agents",
    "lead": "Un système d'évaluation qui capture des preuves sur les sites de partenaires dans un navigateur, fait répondre à des agents d'IA un ensemble fixe de questions de confidentialité à partir de ces preuves, et soumet les résultats à une revue humaine.",
    "sections": [
      {
        "heading": "Le problème",
        "text": "Vérifier qu'un site web respecte les exigences de confidentialité suppose de lire sa politique, de tester ses bannières de consentement et de consigner les preuves. Fait à la main, c'est lent et difficile à reproduire de façon cohérente."
      },
      {
        "heading": "Résultat",
        "text": "J'ai conçu et développé l'application. Les revues de publishers qui prenaient quatre semaines en prennent maintenant deux jours, et une personne prend toujours chaque décision finale.",
        "stats": [
          {
            "num": "4",
            "unit": " semaines",
            "label": "cycle d'approbation avant"
          },
          {
            "num": "2",
            "unit": " jours",
            "label": "cycle d'approbation maintenant"
          }
        ]
      },
      {
        "heading": "Fonctionnement",
        "steps": [
          "Soumission par lots : un ensemble d'URL de partenaires est regroupé en lot et traité sous forme de jobs individuels.",
          "Capture dans le navigateur : un worker Playwright ouvre chaque page et enregistre des captures d'écran et du texte comme preuves.",
          "Nettoyage du texte : un agent retire le balisage, les scripts et le contenu répétitif, et ne garde que le texte de la politique.",
          "Analyse de la liste de contrôle : un agent répond à un ensemble fixe de questions à partir des preuves capturées. Si la preuve ne permet pas de répondre, il renvoie not_found au lieu de deviner.",
          "Revue humaine : les relecteurs vérifient chaque résultat, ajoutent des commentaires et enregistrent une décision. Chaque décision est consignée dans le journal d'audit.",
          "Suivi en direct : l'état des jobs est envoyé au navigateur via WebSocket pendant l'exécution du lot."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Python",
          "FastAPI",
          "SQLAlchemy",
          "MySQL",
          "SQLite",
          "Playwright",
          "Google ADK",
          "Vertex AI",
          "Okta",
          "WebSocket",
          "React",
          "TypeScript"
        ]
      },
      {
        "heading": "Choix de conception",
        "items": [
          "Les réponses ne proviennent que des preuves. Une preuve absente est enregistrée comme not_found, ce qui empêche les réponses non étayées d'entrer dans les résultats.",
          "Chaque job suit une machine à états explicite, de sorte que les échecs et les relances sont visibles et récupérables.",
          "Le même code fonctionne avec SQLite pour le travail local et avec MySQL en production.",
          "L'authentification utilise des JWT Okta, et chaque action de revue est consignée dans le journal d'audit."
        ]
      }
    ],
    "privateNote": "Il s'agit d'un projet privé, la description reste donc à un niveau général et omet les noms internes et les données.",
    "footer": "Luis Felipe Henao."
  }
};
