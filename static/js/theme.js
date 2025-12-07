// Theme management system

const themes = {
    light: 'light',
    dark: 'dark',
    sea: 'sea'
};

let currentTheme = localStorage.getItem('theme') || 'light';

function setTheme(theme) {
    if (themes[theme]) {
        currentTheme = theme;
        localStorage.setItem('theme', theme);
        document.body.className = `theme-${theme}`;
        updateThemeButtons();
    }
}

function updateThemeButtons() {
    document.querySelectorAll('.theme-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(`theme-${currentTheme}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Initialize theme on load
document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);

    // Language selector
    const langSelector = document.getElementById('language-selector');
    if (langSelector) {
        const savedLang = localStorage.getItem('language') || 'en';
        langSelector.value = savedLang;
        langSelector.addEventListener('change', (e) => {
            if (typeof setLanguage === 'function') {
                setLanguage(e.target.value);
            }
        });
    }

    // Theme buttons
    document.getElementById('theme-light')?.addEventListener('click', () => setTheme('light'));
    document.getElementById('theme-dark')?.addEventListener('click', () => setTheme('dark'));
    document.getElementById('theme-sea')?.addEventListener('click', () => setTheme('sea'));
});
