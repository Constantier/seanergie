#!/bin/bash
# Script de démarrage rapide pour démo avec ngrok

echo "🚀 Démarrage de Seanergie pour la démo..."
echo ""

# Vérifier si ngrok est installé
if ! command -v ngrok &> /dev/null; then
    echo "❌ Ngrok n'est pas installé."
    echo "📥 Installation :"
    echo "   brew install ngrok"
    echo "   ou télécharger depuis https://ngrok.com/download"
    exit 1
fi

# Démarrer Flask en arrière-plan
echo "🔧 Démarrage du serveur Flask..."
python app.py &
FLASK_PID=$!

# Attendre que Flask démarre
sleep 3

# Démarrer ngrok
echo "🌐 Démarrage du tunnel ngrok..."
echo ""
echo "✅ Votre application sera accessible via l'URL ngrok ci-dessous :"
echo ""

ngrok http 5001

# Nettoyer au Ctrl+C
trap "kill $FLASK_PID 2>/dev/null" EXIT
