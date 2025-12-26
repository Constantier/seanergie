// Data Manager - Handles JSON file persistence
// Note: In Electron, we use Node.js fs API directly in the renderer process
// This requires enabling nodeIntegration or using contextBridge (we'll use localStorage for web compatibility)

const DataManager = {
  // In-memory cache
  cache: {
    settings: null,
    aliments: null,
    consumptions: null
  },

  // Default data
  defaults: {
    settings: {
      startTime: new Date().toISOString(),
      caloriesPerHour: 400,
      currentTheme: 'light'
    },
    aliments: [
      { id: 'aliment_1', name: 'Banane', caloriesPer100g: 89 },
      { id: 'aliment_2', name: 'Barre énergétique', caloriesPer100g: 450 },
      { id: 'aliment_3', name: 'Pâtes cuites', caloriesPer100g: 130 },
      { id: 'aliment_4', name: 'Pain', caloriesPer100g: 265 },
      { id: 'aliment_5', name: 'Chocolat', caloriesPer100g: 546 },
      { id: 'aliment_6', name: 'Pomme', caloriesPer100g: 52 },
      { id: 'aliment_7', name: 'Noix', caloriesPer100g: 654 },
      { id: 'aliment_8', name: 'Riz cuit', caloriesPer100g: 130 }
    ],
    consumptions: []
  },

  // Initialize data manager
  async init() {
    // Load all data from localStorage
    this.loadSettings();
    this.loadAliments();
    this.loadConsumptions();
  },

  // Settings methods
  loadSettings() {
    const stored = localStorage.getItem('seanergie_settings');
    if (stored) {
      try {
        this.cache.settings = JSON.parse(stored);
      } catch (e) {
        console.error('Error loading settings:', e);
        this.cache.settings = { ...this.defaults.settings };
      }
    } else {
      this.cache.settings = { ...this.defaults.settings };
      this.saveSettings();
    }
  },

  getSettings() {
    if (!this.cache.settings) {
      this.loadSettings();
    }
    return this.cache.settings;
  },

  saveSettings(settings = this.cache.settings) {
    this.cache.settings = settings;
    localStorage.setItem('seanergie_settings', JSON.stringify(settings));
    // Dispatch event for other components
    window.dispatchEvent(new CustomEvent('settings-changed', { detail: settings }));
  },

  // Aliments methods
  loadAliments() {
    const stored = localStorage.getItem('seanergie_aliments');
    if (stored) {
      try {
        this.cache.aliments = JSON.parse(stored);
      } catch (e) {
        console.error('Error loading aliments:', e);
        this.cache.aliments = [...this.defaults.aliments];
      }
    } else {
      this.cache.aliments = [...this.defaults.aliments];
      this.saveAliments();
    }
  },

  getAliments() {
    if (!this.cache.aliments) {
      this.loadAliments();
    }
    return this.cache.aliments;
  },

  saveAliments(aliments = this.cache.aliments) {
    this.cache.aliments = aliments;
    localStorage.setItem('seanergie_aliments', JSON.stringify(aliments));
    window.dispatchEvent(new CustomEvent('aliments-changed', { detail: aliments }));
  },

  addAliment(aliment) {
    const aliments = this.getAliments();
    const newAliment = {
      id: 'aliment_' + Date.now(),
      name: aliment.name,
      caloriesPer100g: parseFloat(aliment.caloriesPer100g)
    };
    aliments.push(newAliment);
    aliments.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
    this.saveAliments(aliments);
    return newAliment;
  },

  deleteAliment(id) {
    const aliments = this.getAliments();
    const index = aliments.findIndex(a => a.id === id);
    if (index !== -1) {
      // Check if aliment is used in consumptions
      const consumptions = this.getConsumptions();
      const isUsed = consumptions.some(c => c.alimentId === id);
      if (isUsed) {
        return { success: false, error: 'Cet aliment est utilisé dans des consommations' };
      }
      aliments.splice(index, 1);
      this.saveAliments(aliments);
      return { success: true };
    }
    return { success: false, error: 'Aliment non trouvé' };
  },

  getAlimentById(id) {
    const aliments = this.getAliments();
    return aliments.find(a => a.id === id);
  },

  // Consumptions methods
  loadConsumptions() {
    const stored = localStorage.getItem('seanergie_consumptions');
    if (stored) {
      try {
        this.cache.consumptions = JSON.parse(stored);
      } catch (e) {
        console.error('Error loading consumptions:', e);
        this.cache.consumptions = [];
      }
    } else {
      this.cache.consumptions = [];
      this.saveConsumptions();
    }
  },

  getConsumptions() {
    if (!this.cache.consumptions) {
      this.loadConsumptions();
    }
    return this.cache.consumptions;
  },

  saveConsumptions(consumptions = this.cache.consumptions) {
    this.cache.consumptions = consumptions;
    localStorage.setItem('seanergie_consumptions', JSON.stringify(consumptions));
    window.dispatchEvent(new CustomEvent('consumptions-changed', { detail: consumptions }));
  },

  addConsumption(consumption) {
    const consumptions = this.getConsumptions();
    const newConsumption = {
      id: 'consumption_' + Date.now(),
      alimentId: consumption.alimentId,
      quantity: parseFloat(consumption.quantity),
      datetime: consumption.datetime
    };
    consumptions.push(newConsumption);
    consumptions.sort((a, b) => new Date(b.datetime) - new Date(a.datetime));
    this.saveConsumptions(consumptions);
    return newConsumption;
  },

  deleteConsumption(id) {
    const consumptions = this.getConsumptions();
    const index = consumptions.findIndex(c => c.id === id);
    if (index !== -1) {
      consumptions.splice(index, 1);
      this.saveConsumptions(consumptions);
      return { success: true };
    }
    return { success: false, error: 'Consommation non trouvée' };
  },

  // Utility methods
  exportData() {
    return {
      settings: this.getSettings(),
      aliments: this.getAliments(),
      consumptions: this.getConsumptions()
    };
  },

  importData(data) {
    if (data.settings) {
      this.saveSettings(data.settings);
    }
    if (data.aliments) {
      this.saveAliments(data.aliments);
    }
    if (data.consumptions) {
      this.saveConsumptions(data.consumptions);
    }
  },

  resetAllData() {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données ?')) {
      this.cache.settings = { ...this.defaults.settings };
      this.cache.aliments = [...this.defaults.aliments];
      this.cache.consumptions = [];
      this.saveSettings();
      this.saveAliments();
      this.saveConsumptions();
      window.location.reload();
    }
  }
};

// Make globally accessible
window.DataManager = DataManager;

// Initialize on load
DataManager.init();
