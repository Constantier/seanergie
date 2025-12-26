// Feeding Screen - Consumption tracking

const FeedingScreen = {
  init() {
    this.setupForm();
    this.setupEventListeners();
    this.refresh();
  },

  setupForm() {
    const form = document.getElementById('consumption-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddConsumption();
      });
    }

    // Set default datetime to now
    this.setDefaultDateTime();
  },

  setupEventListeners() {
    // Listen for consumptions changes
    window.addEventListener('consumptions-changed', () => {
      this.refresh();
    });

    // Listen for aliments changes (to update dropdown)
    window.addEventListener('aliments-changed', () => {
      AlimentsScreen.updateAlimentDropdown();
    });
  },

  setDefaultDateTime() {
    const datetimeInput = document.getElementById('datetime-input');
    if (datetimeInput) {
      const now = new Date();
      datetimeInput.value = this.formatDateTimeLocal(now);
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

  handleAddConsumption() {
    const alimentSelect = document.getElementById('aliment-select');
    const quantityInput = document.getElementById('quantity-input');
    const datetimeInput = document.getElementById('datetime-input');

    const alimentId = alimentSelect.value;
    const quantity = parseFloat(quantityInput.value);
    const datetime = datetimeInput.value;

    // Validation
    if (!alimentId) {
      alert('Veuillez sélectionner un aliment');
      return;
    }

    if (!quantity || quantity <= 0) {
      alert('Veuillez entrer une quantité valide');
      return;
    }

    if (!datetime) {
      alert('Veuillez sélectionner une date et heure');
      return;
    }

    // Add consumption
    DataManager.addConsumption({
      alimentId: alimentId,
      quantity: quantity,
      datetime: new Date(datetime).toISOString()
    });

    // Clear form (except datetime, reset to now)
    alimentSelect.value = '';
    quantityInput.value = '';
    this.setDefaultDateTime();
    alimentSelect.focus();
  },

  handleDeleteConsumption(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette consommation ?')) {
      DataManager.deleteConsumption(id);
    }
  },

  renderHistory() {
    const container = document.getElementById('consumption-history');
    if (!container) return;

    const consumptions = DataManager.getConsumptions();
    const aliments = DataManager.getAliments();

    if (consumptions.length === 0) {
      container.innerHTML = '<div class="empty-state">Aucune consommation enregistrée</div>';
      return;
    }

    container.innerHTML = consumptions.map(consumption => {
      const aliment = aliments.find(a => a.id === consumption.alimentId);
      if (!aliment) {
        return `
          <div class="consumption-item">
            <div class="item-info">
              <div class="item-main">Aliment inconnu</div>
              <div class="item-details">${this.formatDateTime(consumption.datetime)}</div>
            </div>
            <button
              class="btn btn-danger btn-small"
              data-consumption-id="${consumption.id}"
            >
              Supprimer
            </button>
          </div>
        `;
      }

      const calories = Calculator.calculateConsumptionCalories(consumption, aliment);

      return `
        <div class="consumption-item">
          <div class="item-info">
            <div class="item-main">${this.escapeHtml(aliment.name)} (${consumption.quantity}g)</div>
            <div class="item-details">${this.formatDateTime(consumption.datetime)}</div>
          </div>
          <div style="display: flex; align-items: center; gap: 12px;">
            <span class="item-calories">${calories} cal</span>
            <button
              class="btn btn-danger btn-small"
              data-consumption-id="${consumption.id}"
            >
              Supprimer
            </button>
          </div>
        </div>
      `;
    }).join('');

    // Attach event listeners to delete buttons
    container.querySelectorAll('.btn-danger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const consumptionId = e.target.getAttribute('data-consumption-id');
        this.handleDeleteConsumption(consumptionId);
      });
    });
  },

  formatDateTime(isoString) {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day}/${month} ${hours}:${minutes}`;
  },

  refresh() {
    this.renderHistory();
    AlimentsScreen.updateAlimentDropdown();
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// Make globally accessible for onclick handlers
window.FeedingScreen = FeedingScreen;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => FeedingScreen.init());
} else {
  FeedingScreen.init();
}
