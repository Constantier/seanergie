// Aliments Screen - Food database management

const AlimentsScreen = {
  init() {
    this.setupForm();
    this.setupEventListeners();
    this.refresh();
  },

  setupForm() {
    const form = document.getElementById('aliment-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddAliment();
      });
    }
  },

  setupEventListeners() {
    // Listen for aliments changes
    window.addEventListener('aliments-changed', () => {
      this.refresh();
    });
  },

  handleAddAliment() {
    const nameInput = document.getElementById('aliment-name');
    const caloriesInput = document.getElementById('aliment-calories');

    const name = nameInput.value.trim();
    const calories = parseFloat(caloriesInput.value);

    // Validation
    if (!name) {
      alert('Veuillez entrer un nom d\'aliment');
      return;
    }

    if (!calories || calories <= 0) {
      alert('Veuillez entrer un nombre de calories valide');
      return;
    }

    // Add aliment
    DataManager.addAliment({
      name: name,
      caloriesPer100g: calories
    });

    // Clear form
    nameInput.value = '';
    caloriesInput.value = '';
    nameInput.focus();
  },

  handleDeleteAliment(id) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet aliment ?')) {
      const result = DataManager.deleteAliment(id);
      if (!result.success) {
        alert(result.error);
      }
    }
  },

  renderAliments() {
    const container = document.getElementById('aliments-list');
    if (!container) return;

    const aliments = DataManager.getAliments();

    if (aliments.length === 0) {
      container.innerHTML = '<div class="empty-state">Aucun aliment dans la base de données</div>';
      return;
    }

    container.innerHTML = aliments.map(aliment => `
      <div class="aliment-item">
        <div class="item-info">
          <div class="item-main">${this.escapeHtml(aliment.name)}</div>
          <div class="item-details">${aliment.caloriesPer100g} cal/100g</div>
        </div>
        <button
          class="btn btn-danger btn-small"
          data-aliment-id="${aliment.id}"
        >
          Supprimer
        </button>
      </div>
    `).join('');

    // Attach event listeners to delete buttons
    container.querySelectorAll('.btn-danger').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const alimentId = e.target.getAttribute('data-aliment-id');
        this.handleDeleteAliment(alimentId);
      });
    });
  },

  refresh() {
    this.renderAliments();

    // Also update aliment dropdown in feeding screen
    this.updateAlimentDropdown();
  },

  updateAlimentDropdown() {
    const dropdown = document.getElementById('aliment-select');
    if (!dropdown) return;

    const aliments = DataManager.getAliments();
    const currentValue = dropdown.value;

    dropdown.innerHTML = '<option value="">Sélectionner un aliment...</option>' +
      aliments.map(aliment => `
        <option value="${aliment.id}">${this.escapeHtml(aliment.name)} (${aliment.caloriesPer100g} cal/100g)</option>
      `).join('');

    // Restore selection if still valid
    if (currentValue && aliments.find(a => a.id === currentValue)) {
      dropdown.value = currentValue;
    }
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// Make globally accessible for onclick handlers
window.AlimentsScreen = AlimentsScreen;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => AlimentsScreen.init());
} else {
  AlimentsScreen.init();
}
