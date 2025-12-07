# Fix pour Render.com - Aliments manquants

## Problème
Sur Render, les aliments par défaut ne sont pas dans la base de données.

## Solution rapide

### Option 1 : Via l'API (recommandé)
1. Ouvrez votre application sur Render
2. Allez sur la page des aliments : `https://votre-app.onrender.com/aliments`
3. Ouvrez la console du navigateur (F12)
4. Exécutez cette commande :
```javascript
fetch('/api/aliments/init-defaults', { method: 'POST' })
  .then(r => r.json())
  .then(data => {
    console.log(data);
    location.reload();
  });
```

### Option 2 : Via curl
```bash
curl -X POST https://votre-app.onrender.com/api/aliments/init-defaults
```

### Option 3 : Ajouter manuellement
Les aliments peuvent être ajoutés manuellement via l'interface. Le problème de validation est maintenant corrigé :
- Utilisez un **point** (.) ou une **virgule** (,) pour les décimales
- Exemple : `250.5` ou `250,5` fonctionnent tous les deux

## Corrections apportées

1. ✅ Validation améliorée pour accepter virgule et point
2. ✅ Meilleure gestion des erreurs côté serveur
3. ✅ Endpoint `/api/aliments/init-defaults` pour réinitialiser les aliments
4. ✅ Messages d'erreur traduits

## Après le fix

Une fois les aliments initialisés, vous devriez voir 50 aliments pré-enregistrés dans la liste.

