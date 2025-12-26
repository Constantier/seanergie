// Dashboard Screen - Main overview with gauge and stats

const Dashboard = {
  updateInterval: null,
  gauge: null,

  init() {
    this.gauge = document.getElementById('main-gauge');

    this.setupEventListeners();

    // Give gauge a moment to initialize if it's a custom element
    setTimeout(() => {
      this.refresh();
      this.startAutoUpdate();
    }, 100);
  },

  setupEventListeners() {
    // Listen for data changes
    window.addEventListener('consumptions-changed', () => {
      this.refresh();
    });

    window.addEventListener('settings-changed', () => {
      this.refresh();
    });
  },

  startAutoUpdate() {
    // Update every 60 seconds to refresh elapsed time
    if (!this.updateInterval) {
      this.updateInterval = setInterval(() => {
        this.refresh();
      }, 60000); // 60 seconds
    }
  },

  stopAutoUpdate() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  },

  refresh() {
    const summary = Calculator.getCalculationSummary();

    // Update gauge
    if (this.gauge) {
      this.gauge.setValue(summary.gaugeAngle);
    }

    // Update balance text
    this.updateBalanceText(summary.balance, summary.status);

    // Update stat cards
    this.updateStats(summary);

    // Update recent consumptions
    this.updateRecentConsumptions();

    // Update tray icon
    this.updateTrayIcon(summary.status);
  },

  updateBalanceText(balance, status) {
    const balanceText = document.getElementById('balance-text');
    if (!balanceText) return;

    balanceText.textContent = Calculator.formatBalance(balance);

    // Remove all status classes
    balanceText.classList.remove('deficit', 'balanced', 'surplus');
    // Add current status class
    balanceText.classList.add(status);
  },

  updateStats(summary) {
    // Elapsed time
    const elapsedTime = document.getElementById('elapsed-time');
    if (elapsedTime) {
      elapsedTime.textContent = summary.elapsedTime.formatted;
    }

    // Consumed calories
    const consumedCalories = document.getElementById('consumed-calories');
    if (consumedCalories) {
      consumedCalories.textContent = Calculator.formatCalories(summary.consumed);
    }

    // Expected calories
    const expectedCalories = document.getElementById('expected-calories');
    if (expectedCalories) {
      expectedCalories.textContent = Calculator.formatCalories(summary.expected);
    }
  },

  updateRecentConsumptions() {
    const container = document.getElementById('recent-list');
    if (!container) return;

    const consumptions = DataManager.getConsumptions();
    const aliments = DataManager.getAliments();

    // Show only last 5 consumptions
    const recentConsumptions = consumptions.slice(0, 5);

    if (recentConsumptions.length === 0) {
      container.innerHTML = '<div class="empty-state">Aucune consommation récente</div>';
      return;
    }

    container.innerHTML = recentConsumptions.map(consumption => {
      const aliment = aliments.find(a => a.id === consumption.alimentId);
      if (!aliment) return '';

      const calories = Calculator.calculateConsumptionCalories(consumption, aliment);

      return `
        <div class="consumption-item">
          <div class="item-info">
            <div class="item-main">${this.escapeHtml(aliment.name)} (${consumption.quantity}g)</div>
            <div class="item-details">${this.formatDateTime(consumption.datetime)}</div>
          </div>
          <span class="item-calories">${calories} cal</span>
        </div>
      `;
    }).join('');
  },

  updateTrayIcon(status) {
    // Update system tray icon if running in Electron
    if (window.electronAPI && window.electronAPI.updateTrayIcon) {
      window.electronAPI.updateTrayIcon(status);
    }
  },

  formatDateTime(isoString) {
    const date = new Date(isoString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day}/${month} ${hours}:${minutes}`;
  },

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
};

// Make globally accessible
window.Dashboard = Dashboard;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => Dashboard.init());
} else {
  Dashboard.init();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  Dashboard.stopAutoUpdate();
});
