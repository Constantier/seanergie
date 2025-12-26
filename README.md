# Seanergie

Application de suivi calorique pour navigateurs en course. Permet aux marins de suivre leur consommation énergétique en temps réel pendant une régate.

## Fonctionnalités

### 📊 Tableau de bord
- Jauge visuelle indiquant le déficit ou surplus calorique
- Temps écoulé depuis le début de la course
- Calories consommées vs calories attendues
- Liste des dernières consommations

### 🍽️ Alimentation
- Enregistrement rapide des consommations
- Sélection d'aliment depuis une base de données
- Quantité et date/heure personnalisables
- Historique complet avec suppression possible

### 📚 Aliments
- Base de données d'aliments pré-remplie
- Ajout d'aliments personnalisés
- Calories par 100g
- Suppression avec vérification d'utilisation

### ⚙️ Paramètres
- Configuration de l'heure de départ
- Définition des calories par heure cibles
- Choix du thème (Clair/Nuit/Nuit maritime)

### 🎨 Thèmes
- **Clair** : Palette jaune/or pour utilisation diurne
- **Nuit** : Fond sombre avec accents bleus
- **Nuit maritime** : Tons rouges pour préserver la vision nocturne

### 💾 System Tray
- L'application continue en arrière-plan
- Icône de statut colorée (rouge/jaune/vert)
- Menu contextuel pour ouvrir/quitter

## Installation

### Prérequis
- Node.js v16 ou supérieur
- npm v7 ou supérieur

### Installation des dépendances

```bash
npm install
```

### Génération des icônes

```bash
node generate-icons.js
```

Cela créera des fichiers SVG temporaires. Pour de vraies icônes PNG/ICO, consultez `src/assets/icons/README.md`.

## Développement

### Lancer l'application en mode développement

```bash
npm start
```

Cela ouvrira l'application Electron avec les DevTools activés.

### Structure du projet

```
seanergie_2/
├── main.js                  # Processus principal Electron
├── preload.js               # Script de préchargement (IPC sécurisé)
├── package.json             # Configuration npm
├── generate-icons.js        # Générateur d'icônes SVG
├── src/
│   ├── index.html           # Point d'entrée HTML
│   ├── js/
│   │   ├── app.js           # Initialisation & routing
│   │   ├── data-manager.js  # Gestion données (localStorage)
│   │   ├── calculator.js    # Calculs caloriques
│   │   ├── theme-manager.js # Gestion des thèmes
│   │   ├── components/
│   │   │   └── gauge.js     # Composant jauge canvas
│   │   └── screens/
│   │       ├── dashboard.js # Écran tableau de bord
│   │       ├── feeding.js   # Écran alimentation
│   │       ├── aliments.js  # Écran base aliments
│   │       └── params.js    # Écran paramètres
│   ├── css/
│   │   ├── variables.css    # Variables CSS (thème jaune)
│   │   ├── base.css         # Styles de base
│   │   ├── components.css   # Styles des composants
│   │   ├── screens.css      # Styles des écrans
│   │   └── themes/
│   │       ├── light.css
│   │       ├── night.css
│   │       └── sea-night.css
│   └── assets/
│       └── icons/           # Icônes de l'application
└── data/                    # Données locales (créé automatiquement)
```

## Build

### Build portable Windows (pas d'installation requise)

```bash
npm run build
```

Cela créera un fichier exécutable portable dans `dist/`:
- `Seanergie-1.0.0-portable.exe`

### Build avec installateur

```bash
npm run build-installer
```

## Utilisation

### 1. Configuration initiale
1. Ouvrir l'écran "Paramètres"
2. Définir l'heure de départ de la course
3. Définir les calories par heure nécessaires (ex: 400 cal/h)
4. Choisir un thème (recommandé: Nuit maritime pour navigation nocturne)

### 2. Gestion de la base d'aliments
1. Ouvrir l'écran "Aliments"
2. La base contient déjà des aliments courants
3. Ajouter des aliments personnalisés si nécessaire

### 3. Enregistrement des consommations
1. Ouvrir l'écran "Alimentation"
2. Sélectionner un aliment
3. Entrer la quantité en grammes
4. Ajuster la date/heure si nécessaire (défaut: maintenant)
5. Cliquer sur "Enregistrer"

### 4. Suivi en temps réel
1. Ouvrir l'écran "Tableau de bord"
2. La jauge indique votre statut:
   - **Gauche (rouge)** : Déficit calorique
   - **Centre (jaune)** : Équilibré
   - **Droite (vert)** : Surplus calorique
3. L'application se met à jour automatiquement toutes les 60 secondes

### 5. Réduire dans la barre système
- Fermer la fenêtre pour réduire dans la barre système
- L'icône change de couleur selon votre statut
- Cliquer sur l'icône pour rouvrir l'application
- Clic droit > Quitter pour fermer complètement

## Formule de calcul

```
Calories attendues = (Heures écoulées) × (Calories par heure)
Calories consommées = Σ (Quantité / 100 × Calories de l'aliment / 100g)
Balance = Calories consommées - Calories attendues

Statut:
- Balance < -100 cal → Déficit (rouge)
- -100 ≤ Balance ≤ +100 → Équilibré (jaune)
- Balance > +100 cal → Surplus (vert)
```

## Stockage des données

Les données sont stockées localement dans le navigateur (localStorage):
- **settings** : Configuration (heure départ, cal/h, thème)
- **aliments** : Base de données des aliments
- **consumptions** : Historique des consommations

En mode portable, les données persistent entre les sessions.

## Développement futur

### Améliorations possibles
- Export CSV des données
- Graphiques de tendance
- Profils multiples pour différentes courses
- Détails nutritionnels (protéines, glucides, lipides)
- Synchronisation cloud
- Application mobile compagnon
- Alertes personnalisables

## Technologies utilisées

- **Electron** : Framework d'application desktop
- **HTML/CSS/JavaScript** : Interface utilisateur
- **Canvas API** : Rendu de la jauge
- **Web Components** : Composants réutilisables
- **localStorage** : Persistence des données
- **electron-builder** : Build et packaging

## Licence

MIT

## Auteur

Constantin Talandier

---

**Note** : Cette application est conçue pour être utilisée en mer pendant des courses de voile. Assurez-vous d'avoir des sauvegardes de vos données importantes et testez l'application dans des conditions réelles avant une course.
