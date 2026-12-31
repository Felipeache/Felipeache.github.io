import type { ProjectText } from '../types';

export const pdfToolkit: ProjectText = {
  "en": {
    "meta": {
      "title": "PDF Toolkit for Android | Luis Felipe Henao",
      "description": "PDF Toolkit: a private, offline Android app to merge, split, compress and protect PDFs. APK download with MD5 and SHA-256 checks."
    },
    "back": "← Back to home",
    "note": "Personal project",
    "title": "PDF Toolkit",
    "lead": "An Android app with the everyday PDF tools. It works offline and collects no information about you: your files stay on your phone.",
    "badges": [
      "Works offline",
      "No permissions",
      "No account",
      "Android 8.0+"
    ],
    "screenshot": {
      "alt": "PDF Toolkit home screen with the Merge, Split and Organize pages tools",
      "caption": "Home screen, version 1.3"
    },
    "download": {
      "copy": "Copy",
      "copied": "Copied",
      "button": "Download APK (version 1.3)",
      "size": "About 20 MB · Android 8.0 or newer",
      "verifyHeading": "Verify the download",
      "verify": "Compute the MD5 or SHA-256 of the file you downloaded and compare it with the values below. If they differ, do not install it.",
      "expected": "Expected MD5",
      "md5": "531d0334fc194963ee8f216e91d473ea",
      "commands": [
        [
          "macOS",
          "md5 PdfToolkit-1.3.apk\nshasum -a 256 PdfToolkit-1.3.apk"
        ],
        [
          "Linux",
          "md5sum PdfToolkit-1.3.apk\nsha256sum PdfToolkit-1.3.apk"
        ],
        [
          "Windows",
          "certutil -hashfile PdfToolkit-1.3.apk MD5\ncertutil -hashfile PdfToolkit-1.3.apk SHA256"
        ]
      ],
      "expectedSha": "Expected SHA-256",
      "sha256": "6dc75df7a0eaaa93c51ec4f2c482c21378171a241bde0a278941dccb4ad8a273"
    },
    "sections": [
      {
        "heading": "Why offline",
        "text": "Many PDF tools ask you to upload your documents to a website. This app does the work on the phone itself. It does not ask for internet permission, so it cannot send anything anywhere: no account, no tracking, and your files and results stay on your device."
      },
      {
        "heading": "What it does",
        "items": [
          "Merge, split and organize pages",
          "Compress PDFs",
          "Turn images into a PDF, PDF pages into images, and extract text",
          "Rotate, watermark and number pages",
          "Protect with a password, or remove a password you know"
        ]
      },
      {
        "heading": "Install",
        "steps": [
          "Download the APK on an Android 8.0 or newer phone.",
          "Check the SHA-256 value as shown above.",
          "Open the file and allow your browser or file manager to install unknown apps when Android asks."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Kotlin",
          "Jetpack Compose",
          "Material 3",
          "PdfBox-Android"
        ]
      }
    ],
    "privateNote": "The app is not on Google Play, so Android may warn you before installing it.",
    "footer": "Luis Felipe Henao."
  },
  "es": {
    "meta": {
      "title": "PDF Toolkit para Android | Luis Felipe Henao",
      "description": "PDF Toolkit: una app Android privada y sin conexión para unir, dividir, comprimir y proteger PDF. Descarga del APK con verificación MD5."
    },
    "back": "← Volver al inicio",
    "note": "Proyecto personal",
    "title": "PDF Toolkit",
    "lead": "Una app Android con las herramientas PDF del día a día. Funciona sin conexión y no recoge ninguna información sobre ti: tus archivos se quedan en tu teléfono.",
    "badges": [
      "Funciona sin conexión",
      "Sin permisos",
      "Sin cuenta",
      "Android 8.0+"
    ],
    "screenshot": {
      "alt": "Pantalla de inicio de PDF Toolkit con las herramientas para unir, dividir y organizar páginas",
      "caption": "Pantalla de inicio, versión 1.3 (app en inglés)"
    },
    "download": {
      "copy": "Copiar",
      "copied": "Copiado",
      "button": "Descargar APK (versión 1.3)",
      "size": "Unos 20 MB · Android 8.0 o superior",
      "verifyHeading": "Verifica la descarga",
      "verify": "Calcula el MD5 o el SHA-256 del archivo descargado y compáralo con los valores de abajo. Si no coinciden, no lo instales.",
      "expected": "MD5 esperado",
      "md5": "531d0334fc194963ee8f216e91d473ea",
      "commands": [
        [
          "macOS",
          "md5 PdfToolkit-1.3.apk\nshasum -a 256 PdfToolkit-1.3.apk"
        ],
        [
          "Linux",
          "md5sum PdfToolkit-1.3.apk\nsha256sum PdfToolkit-1.3.apk"
        ],
        [
          "Windows",
          "certutil -hashfile PdfToolkit-1.3.apk MD5\ncertutil -hashfile PdfToolkit-1.3.apk SHA256"
        ]
      ],
      "expectedSha": "SHA-256 esperado",
      "sha256": "6dc75df7a0eaaa93c51ec4f2c482c21378171a241bde0a278941dccb4ad8a273"
    },
    "sections": [
      {
        "heading": "Por qué sin conexión",
        "text": "Muchas herramientas PDF te piden subir tus documentos a una web. Esta app hace el trabajo en el propio teléfono. No pide permiso de internet, así que no puede enviar nada: sin cuenta, sin seguimiento, y tus archivos y resultados se quedan en tu dispositivo."
      },
      {
        "heading": "Qué hace",
        "items": [
          "Unir, dividir y organizar páginas",
          "Comprimir PDF",
          "Convertir imágenes en PDF, páginas en imágenes y extraer texto",
          "Rotar, poner marca de agua y numerar páginas",
          "Proteger con contraseña, o quitar una contraseña que conoces"
        ]
      },
      {
        "heading": "Instalación",
        "steps": [
          "Descarga el APK en un teléfono con Android 8.0 o superior.",
          "Comprueba el valor SHA-256 como se indica arriba.",
          "Abre el archivo y permite que tu navegador o gestor de archivos instale apps desconocidas cuando Android lo pida."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Kotlin",
          "Jetpack Compose",
          "Material 3",
          "PdfBox-Android"
        ]
      }
    ],
    "privateNote": "La app no está en Google Play, así que Android puede mostrar una advertencia antes de instalarla.",
    "footer": "Luis Felipe Henao."
  },
  "fr": {
    "meta": {
      "title": "PDF Toolkit pour Android | Luis Felipe Henao",
      "description": "PDF Toolkit : une application Android privée et hors ligne pour fusionner, diviser, compresser et protéger des PDF. APK avec vérification MD5."
    },
    "back": "← Retour à l'accueil",
    "note": "Projet personnel",
    "title": "PDF Toolkit",
    "lead": "Une application Android avec les outils PDF du quotidien. Elle fonctionne hors ligne et ne collecte aucune information sur vous : vos fichiers restent sur votre téléphone.",
    "badges": [
      "Fonctionne hors ligne",
      "Aucune autorisation",
      "Sans compte",
      "Android 8.0+"
    ],
    "screenshot": {
      "alt": "Écran d'accueil de PDF Toolkit avec les outils pour fusionner, diviser et organiser les pages",
      "caption": "Écran d'accueil, version 1.3 (application en anglais)"
    },
    "download": {
      "copy": "Copier",
      "copied": "Copié",
      "button": "Télécharger l'APK (version 1.3)",
      "size": "Environ 20 Mo · Android 8.0 ou plus récent",
      "verifyHeading": "Vérifier le téléchargement",
      "verify": "Calculez le MD5 ou le SHA-256 du fichier téléchargé et comparez-le avec les valeurs ci-dessous. S'ils diffèrent, ne l'installez pas.",
      "expected": "MD5 attendu",
      "md5": "531d0334fc194963ee8f216e91d473ea",
      "commands": [
        [
          "macOS",
          "md5 PdfToolkit-1.3.apk\nshasum -a 256 PdfToolkit-1.3.apk"
        ],
        [
          "Linux",
          "md5sum PdfToolkit-1.3.apk\nsha256sum PdfToolkit-1.3.apk"
        ],
        [
          "Windows",
          "certutil -hashfile PdfToolkit-1.3.apk MD5\ncertutil -hashfile PdfToolkit-1.3.apk SHA256"
        ]
      ],
      "expectedSha": "SHA-256 attendu",
      "sha256": "6dc75df7a0eaaa93c51ec4f2c482c21378171a241bde0a278941dccb4ad8a273"
    },
    "sections": [
      {
        "heading": "Pourquoi hors ligne",
        "text": "Beaucoup d'outils PDF demandent d'envoyer vos documents vers un site web. Cette application fait le travail sur le téléphone. Elle ne demande pas l'accès à Internet, elle ne peut donc rien envoyer : pas de compte, pas de suivi, et vos fichiers et résultats restent sur votre appareil."
      },
      {
        "heading": "Ce qu'elle fait",
        "items": [
          "Fusionner, diviser et organiser les pages",
          "Compresser des PDF",
          "Convertir des images en PDF, des pages en images, et extraire le texte",
          "Pivoter, ajouter un filigrane et numéroter les pages",
          "Protéger par mot de passe, ou retirer un mot de passe que vous connaissez"
        ]
      },
      {
        "heading": "Installation",
        "steps": [
          "Téléchargez l'APK sur un téléphone Android 8.0 ou plus récent.",
          "Vérifiez la valeur SHA-256 comme indiqué ci-dessus.",
          "Ouvrez le fichier et autorisez votre navigateur ou gestionnaire de fichiers à installer des applications inconnues quand Android le demande."
        ]
      },
      {
        "heading": "Stack",
        "tags": [
          "Kotlin",
          "Jetpack Compose",
          "Material 3",
          "PdfBox-Android"
        ]
      }
    ],
    "privateNote": "L'application n'est pas sur Google Play, Android peut donc afficher un avertissement avant l'installation.",
    "footer": "Luis Felipe Henao."
  }
};
