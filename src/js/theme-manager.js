// Theme Manager - Handles theme switching

const ThemeManager = {
  currentTheme: 'light',

  init() {
    // Load current theme from settings
    const settings = DataManager.getSettings();
    this.currentTheme = settings.currentTheme || 'light';
    this.applyTheme(this.currentTheme);

    // Set up theme toggle buttons
    this.setupThemeToggle();

    // Remove loading class after initial load
    setTimeout(() => {
      document.body.classList.remove('loading');
    }, 100);

    // Listen for settings changes
    window.addEventListener('settings-changed', (e) => {
      const newTheme = e.detail.currentTheme;
      if (newTheme !== this.currentTheme) {
        this.applyTheme(newTheme);
      }
    });
  },

  setupThemeToggle() {
    const themeButtons = document.querySelectorAll('.theme-btn');

    themeButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const theme = e.currentTarget.getAttribute('data-theme');
        this.applyTheme(theme);
      });
    });
  },

  updateThemeButtons() {
    const themeButtons = document.querySelectorAll('.theme-btn');

    themeButtons.forEach(btn => {
      const theme = btn.getAttribute('data-theme');
      if (theme === this.currentTheme) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  },

  applyTheme(themeName) {
    this.currentTheme = themeName;
    document.documentElement.setAttribute('data-theme', themeName);

    // Update theme button states
    this.updateThemeButtons();

    // Update settings
    const settings = DataManager.getSettings();
    if (settings.currentTheme !== themeName) {
      settings.currentTheme = themeName;
      DataManager.saveSettings(settings);
    }
  },

  getTheme() {
    return this.currentTheme;
  }
};

// Make globally accessible
window.ThemeManager = ThemeManager;

// Add loading class to prevent transition flash on load
document.body.classList.add('loading');

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => ThemeManager.init());
} else {
  ThemeManager.init();
}
