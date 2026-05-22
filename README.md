# TodoList — Cordova + jQuery Mobile

Mini-application mobile de gestion de tâches développée avec **Apache Cordova** et **jQuery Mobile**.

Projet réalisé dans le cadre du Master 2 Génie Logiciel (M2GL) — ESP Dakar, 2026.

## Fonctionnalités

- Ajouter une tâche via un champ texte
- Réinitialiser la liste complète
- **Swipe gauche** sur une tâche : la déplace vers "Terminées"
- **Swipe droite** sur une tâche : la ramène vers "En cours"
- Compteurs dynamiques par section
- Design moderne inspiré des couleurs orange/noir

## Stack technique

- **Apache Cordova** 13 — packaging mobile
- **jQuery** 1.11 + **jQuery Mobile** 1.4.5 — UI mobile et gestion du swipe
- **HTML / CSS / JavaScript** vanilla

## Structure

```
TodoList/
├── config.xml            # Configuration Cordova
├── www/
│   ├── index.html        # Page principale
│   ├── js/index.js       # Logique (ajout, swipe, reset)
│   └── css/index.css     # Design custom
└── package.json
```

## Lancer en local (mode web)

Pré-requis : **Node.js**

```bash
cd TodoList/www
npx http-server -p 5501 -c-1
```

Puis ouvrir : http://127.0.0.1:5501

> Ne pas ouvrir `index.html` en double-clic — le protocole `file://` bloque jQuery Mobile (CORS).

## Tester sur téléphone (même WiFi)

1. Récupérer l'IP locale du PC (`ipconfig` sous Windows)
2. Sur le téléphone, ouvrir : `http://<IP-du-PC>:5501`

## Build Android (APK)

Pré-requis : **Android SDK** + **JDK 17**

```bash
cordova platform add android
cordova run android --device
```

## Auteur

Abdou Aziz SY — M2GL ESP Dakar
