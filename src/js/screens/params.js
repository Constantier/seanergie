// Params Screen - Settings management

const ParamsScreen = {
  init() {
    this.setupForm();
    this.refresh();
  },

  setupForm() {
    const form = document.getElementById('params-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleSaveSettings();
      });
    }

    // Load app version
    this.loadAppVersion();
  },

  async loadAppVersion() {
    if (window.electronAPI && window.electronAPI.getAppVersion) {
      try {
        const version = await window.electronAPI.getAppVersion();
        const versionEl = document.getElementById('app-version');
        if (versionEl) {
          versionEl.textContent = version;
        }
      } catch (error) {
        console.error('Error loading app version:', error);
        const versionEl = document.getElementById('app-version');
        if (versionEl) {
          versionEl.textContent = 'Erreur';
        }
      }
    }
  },

  handleSaveSettings() {
    const startTimeInput = document.getElementById('start-time');
    const caloriesInput = document.getElementById('calories-per-hour');

    const startTime = startTimeInput.value;
    const caloriesPerHour = parseFloat(caloriesInput.value);

    // Validation
    if (!startTime) {
      alert('Veuillez sélectionner une heure de départ');
      return;
    }

    if (!caloriesPerHour || caloriesPerHour <= 0) {
      alert('Veuillez entrer un nombre de calories par heure valide');
      return;
    }

    // Save settings (keep current theme)
    const settings = DataManager.getSettings();
    settings.startTime = new Date(startTime).toISOString();
    settings.caloriesPerHour = caloriesPerHour;

    DataManager.saveSettings(settings);

    alert('Paramètres enregistrés avec succès !');
  },

  loadFormValues() {
    const settings = DataManager.getSettings();

    // Load start time
    const startTimeInput = document.getElementById('start-time');
    if (startTimeInput && settings.startTime) {
      // Convert ISO string to datetime-local format
      const date = new Date(settings.startTime);
      const localDateTime = this.formatDateTimeLocal(date);
      startTimeInput.value = localDateTime;
    }

    // Load calories per hour
    const caloriesInput = document.getElementById('calories-per-hour');
    if (caloriesInput) {
      caloriesInput.value = settings.caloriesPerHour || 400;
    }
  },

  formatDateTimeLocal(date) {
    // Format date for datetime-local input: YYYY-MM-DDTHH:MM
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  },

  refresh() {
    this.loadFormValues();
  }
};

// Make globally accessible
window.ParamsScreen = ParamsScreen;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ParamsScreen.init());
} else {
  ParamsScreen.init();
}
