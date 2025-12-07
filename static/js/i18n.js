// Internationalization (i18n) system

const translations = {
    en: {
        // Navigation
        'nav.dashboard': 'Dashboard',
        'nav.food': 'Food',
        'nav.aliments': 'Aliments',
        'nav.settings': 'Settings',

        // Dashboard
        'dashboard.title': 'Energy Balance Dashboard',
        'dashboard.deficit': 'Deficit',
        'dashboard.balance': 'Balance',
        'dashboard.surplus': 'Surplus',
        'dashboard.totalConsumed': 'Total Consumed',
        'dashboard.expectedConsumption': 'Expected Consumption',
        'dashboard.timeElapsed': 'Time Elapsed',
        'dashboard.avgRate': 'Avg Consumption Rate',
        'dashboard.recentConsumption': 'Recent Consumption',
        'dashboard.noConsumption': 'No consumption recorded yet',
        'dashboard.status.surplus': 'Surplus - Good energy balance',
        'dashboard.status.deficit': 'Deficit - Need more energy',
        'dashboard.status.balanced': 'Balanced',
        'dashboard.status.loading': 'Loading...',
        'dashboard.status.error': 'Error loading data',

        // Food
        'food.title': 'Register Food Consumption',
        'food.aliment': 'Aliment',
        'food.selectAliment': 'Select an aliment...',
        'food.quantity': 'Quantity (grams)',
        'food.consumptionTime': 'Consumption Time',
        'food.useCurrentTime': 'Leave empty to use current time',
        'food.register': 'Register Consumption',
        'food.history': 'Consumption History',
        'food.noHistory': 'No consumption recorded yet',
        'food.deleteConfirm': 'Are you sure you want to delete this consumption record?',
        'food.deleteSuccess': 'Consumption record deleted successfully.',
        'food.deleteError': 'Failed to delete consumption record.',
        'food.registerSuccess': 'Consumption registered successfully!',
        'food.registerError': 'Failed to register consumption. Please try again.',
        'food.loadError': 'Failed to load aliments. Please try again.',
        'food.fillRequired': 'Please fill in all required fields.',

        // Aliments
        'aliments.title': 'Manage Aliments',
        'aliments.addNew': 'Add New Aliment',
        'aliments.name': 'Name',
        'aliments.kcalPer100g': 'Kcal per 100g',
        'aliments.kcalHint': 'Use a point or comma for decimals',
        'aliments.add': 'Add Aliment',
        'aliments.registered': 'Registered Aliments',
        'aliments.noAliments': 'No aliments registered yet',
        'aliments.deleteConfirm': 'Are you sure you want to delete this aliment?',
        'aliments.deleteSuccess': 'Aliment deleted successfully.',
        'aliments.deleteError': 'Failed to delete aliment.',
        'aliments.addSuccess': 'Aliment added successfully!',
        'aliments.addError': 'Failed to add aliment. Please try again.',
        'aliments.fillFields': 'Please fill in all fields.',

        // Settings
        'settings.title': 'Race Settings',
        'settings.raceStartTime': 'Race Start Time',
        'settings.avgConsumption': 'Average Energy Consumption (kcal/hour)',
        'settings.avgConsumptionDesc': 'Average energy consumption of a seaman solo on a race',
        'settings.save': 'Save Settings',
        'settings.saveSuccess': 'Settings saved successfully!',
        'settings.saveError': 'Failed to save settings.',
        'settings.loadError': 'Failed to load settings.',
        'settings.fillFields': 'Please fill in all fields.',

        // Common
        'common.delete': 'Delete',
        'common.loading': 'Loading...',
        'common.error': 'Error',
        'common.success': 'Success'
    },
    fr: {
        // Navigation
        'nav.dashboard': 'Tableau de bord',
        'nav.food': 'Alimentation',
        'nav.aliments': 'Aliments',
        'nav.settings': 'Paramètres',

        // Dashboard
        'dashboard.title': 'Tableau de bord - Bilan énergétique',
        'dashboard.deficit': 'Déficit',
        'dashboard.balance': 'Équilibre',
        'dashboard.surplus': 'Surplus',
        'dashboard.totalConsumed': 'Total consommé',
        'dashboard.expectedConsumption': 'Consommation attendue',
        'dashboard.timeElapsed': 'Temps écoulé',
        'dashboard.avgRate': 'Taux moyen de consommation',
        'dashboard.recentConsumption': 'Consommation récente',
        'dashboard.noConsumption': 'Aucune consommation enregistrée',
        'dashboard.status.surplus': 'Surplus - Bon équilibre énergétique',
        'dashboard.status.deficit': 'Déficit - Besoin de plus d\'énergie',
        'dashboard.status.balanced': 'Équilibré',
        'dashboard.status.loading': 'Chargement...',
        'dashboard.status.error': 'Erreur lors du chargement des données',

        // Food
        'food.title': 'Enregistrer une consommation',
        'food.aliment': 'Aliment',
        'food.selectAliment': 'Sélectionner un aliment...',
        'food.quantity': 'Quantité (grammes)',
        'food.consumptionTime': 'Heure de consommation',
        'food.useCurrentTime': 'Laisser vide pour utiliser l\'heure actuelle',
        'food.register': 'Enregistrer la consommation',
        'food.history': 'Historique des consommations',
        'food.noHistory': 'Aucune consommation enregistrée',
        'food.deleteConfirm': 'Êtes-vous sûr de vouloir supprimer cet enregistrement ?',
        'food.deleteSuccess': 'Enregistrement supprimé avec succès.',
        'food.deleteError': 'Échec de la suppression de l\'enregistrement.',
        'food.registerSuccess': 'Consommation enregistrée avec succès !',
        'food.registerError': 'Échec de l\'enregistrement de la consommation. Veuillez réessayer.',
        'food.loadError': 'Échec du chargement des aliments. Veuillez réessayer.',
        'food.fillRequired': 'Veuillez remplir tous les champs requis.',

        // Aliments
        'aliments.title': 'Gérer les aliments',
        'aliments.addNew': 'Ajouter un nouvel aliment',
        'aliments.name': 'Nom',
        'aliments.kcalPer100g': 'Kcal pour 100g',
        'aliments.kcalHint': 'Utilisez un point ou une virgule pour les décimales',
        'aliments.add': 'Ajouter l\'aliment',
        'aliments.registered': 'Aliments enregistrés',
        'aliments.noAliments': 'Aucun aliment enregistré',
        'aliments.deleteConfirm': 'Êtes-vous sûr de vouloir supprimer cet aliment ?',
        'aliments.deleteSuccess': 'Aliment supprimé avec succès.',
        'aliments.deleteError': 'Échec de la suppression de l\'aliment.',
        'aliments.addSuccess': 'Aliment ajouté avec succès !',
        'aliments.addError': 'Échec de l\'ajout de l\'aliment. Veuillez réessayer.',
        'aliments.fillFields': 'Veuillez remplir tous les champs.',

        // Settings
        'settings.title': 'Paramètres de course',
        'settings.raceStartTime': 'Heure de départ de la course',
        'settings.avgConsumption': 'Consommation énergétique moyenne (kcal/heure)',
        'settings.avgConsumptionDesc': 'Consommation énergétique moyenne d\'un marin en solitaire lors d\'une course',
        'settings.save': 'Enregistrer les paramètres',
        'settings.saveSuccess': 'Paramètres enregistrés avec succès !',
        'settings.saveError': 'Échec de l\'enregistrement des paramètres.',
        'settings.loadError': 'Échec du chargement des paramètres.',
        'settings.fillFields': 'Veuillez remplir tous les champs.',

        // Common
        'common.delete': 'Supprimer',
        'common.loading': 'Chargement...',
        'common.error': 'Erreur',
        'common.success': 'Succès'
    }
};

let currentLanguage = localStorage.getItem('language') || 'en';

function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
}

function setLanguage(lang) {
    if (translations[lang]) {
        currentLanguage = lang;
        localStorage.setItem('language', lang);
        updatePageLanguage();
    }
}

function updatePageLanguage() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (element.tagName === 'OPTION' && element.value === '') {
            element.textContent = t(key);
        } else {
            element.textContent = t(key);
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        element.placeholder = t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        element.title = t(key);
    });
    
    // Update hint text
    const kcalHint = document.getElementById('kcal-hint');
    if (kcalHint) {
        kcalHint.textContent = t('aliments.kcalHint');
    }

    // Trigger custom event for other scripts to update
    window.dispatchEvent(new CustomEvent('languageChanged', { detail: { language: currentLanguage } }));
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    updatePageLanguage();
});
