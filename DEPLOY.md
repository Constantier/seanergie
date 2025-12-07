# Guide de déploiement - Seanergie

## Option 1 : Ngrok (Démo rapide - 5 minutes)

### Installation
```bash
# Installer ngrok
brew install ngrok
# ou télécharger depuis https://ngrok.com/download
```

### Utilisation
1. Démarrer votre application Flask localement :
```bash
python app.py
```

2. Dans un nouveau terminal, créer un tunnel :
```bash
ngrok http 5001
```

3. Ngrok vous donnera une URL publique (ex: `https://abc123.ngrok.io`)
4. Partagez cette URL pour la démo
5. **Note** : L'URL change à chaque redémarrage de ngrok (gratuit)

### Avantages
- ✅ Ultra rapide (2 minutes)
- ✅ Gratuit
- ✅ Pas besoin de déployer

### Inconvénients
- ⚠️ URL change à chaque fois
- ⚠️ Nécessite que votre ordinateur soit allumé

---

## Option 2 : Render (Déploiement permanent - 10 minutes)

### Préparation
1. Créer un compte sur [render.com](https://render.com) (gratuit)
2. Installer Git si ce n'est pas déjà fait

### Déploiement
1. Initialiser Git (si pas déjà fait) :
```bash
git init
git add .
git commit -m "Initial commit"
```

2. Créer un repository GitHub :
   - Aller sur [github.com](https://github.com)
   - Créer un nouveau repository
   - Pousser le code :
```bash
git remote add origin https://github.com/VOTRE_USERNAME/seanergie.git
git branch -M main
git push -u origin main
```

3. Sur Render :
   - Cliquer sur "New +" → "Web Service"
   - Connecter votre repository GitHub
   - Configuration :
     - **Name**: seanergie
     - **Environment**: Python 3
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `gunicorn app:app --bind 0.0.0.0:$PORT`
   - Cliquer sur "Create Web Service"

4. Render générera une URL permanente (ex: `seanergie.onrender.com`)

### Avantages
- ✅ URL permanente
- ✅ Gratuit (avec limitations)
- ✅ Fonctionne même si votre ordinateur est éteint

### Inconvénients
- ⚠️ L'application s'endort après 15 min d'inactivité (gratuit)
- ⚠️ Premier démarrage peut être lent

---

## Option 3 : Railway (Alternative simple)

1. Créer un compte sur [railway.app](https://railway.app)
2. Installer Railway CLI :
```bash
npm i -g @railway/cli
railway login
```

3. Dans le dossier du projet :
```bash
railway init
railway up
```

4. Railway génère automatiquement une URL

---

## Option 4 : PythonAnywhere (Simple et gratuit)

1. Créer un compte sur [pythonanywhere.com](https://www.pythonanywhere.com)
2. Dans le dashboard :
   - Aller dans "Web" → "Add a new web app"
   - Choisir Flask
   - Uploader vos fichiers via Files
   - Configurer le WSGI file
   - L'URL sera : `votreusername.pythonanywhere.com`

---

## Recommandation pour une démo rapide

**Pour une démo immédiate** : Utilisez **Ngrok** (Option 1)
- Installation en 2 minutes
- URL publique en 30 secondes
- Parfait pour montrer rapidement

**Pour une démo plus permanente** : Utilisez **Render** (Option 2)
- URL permanente
- Plus professionnel
- Gratuit avec limitations acceptables

---

## Notes importantes

- La base de données SQLite sera créée automatiquement sur le serveur
- Les aliments par défaut seront ajoutés au premier démarrage
- Pour Render/Railway, le port est géré automatiquement via la variable `$PORT`
- Assurez-vous que `debug=False` en production (modifier app.py ligne 402)
