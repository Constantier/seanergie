// Main App - Navigation & Routing

const App = {
  currentScreen: 'dashboard',

  init() {
    console.log('Seanergie App Starting...');

    // Set up navigation
    this.setupNavigation();

    // Show initial screen
    this.showScreen(this.currentScreen);

    console.log('Seanergie App Ready!');
  },

  setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');

    navButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const screenName = e.target.getAttribute('data-screen');
        this.showScreen(screenName);
      });
    });
  },

  showScreen(screenName) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
      screen.classList.remove('active');
    });

    // Remove active from all nav buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
      btn.classList.remove('active');
    });

    // Show selected screen
    const targetScreen = document.getElementById(`screen-${screenName}`);
    if (targetScreen) {
      targetScreen.classList.add('active');
      this.currentScreen = screenName;
    }

    // Activate corresponding nav button
    const activeBtn = document.querySelector(`[data-screen="${screenName}"]`);
    if (activeBtn) {
      activeBtn.classList.add('active');
    }

    // Trigger screen-specific initialization
    this.initScreen(screenName);
  },

  initScreen(screenName) {
    // Call screen-specific init functions if they exist
    switch (screenName) {
      case 'dashboard':
        if (typeof Dashboard !== 'undefined') {
          Dashboard.refresh();
        }
        break;
      case 'feeding':
        if (typeof FeedingScreen !== 'undefined') {
          FeedingScreen.refresh();
        }
        break;
      case 'aliments':
        if (typeof AlimentsScreen !== 'undefined') {
          AlimentsScreen.refresh();
        }
        break;
      case 'params':
        if (typeof ParamsScreen !== 'undefined') {
          ParamsScreen.refresh();
        }
        break;
    }
  },

  getCurrentScreen() {
    return this.currentScreen;
  }
};

// Make globally accessible
window.App = App;

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => App.init());
} else {
  App.init();
}
