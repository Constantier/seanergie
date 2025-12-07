// Settings functionality

async function loadSettings() {
    try {
        const settings = await apiRequest('/settings');

        if (settings.race_start_time) {
            document.getElementById('race-start-time').value = toLocalDateTimeString(settings.race_start_time);
        }

        document.getElementById('avg-energy-consumption').value = settings.avg_energy_consumption_kcal_per_hour || 250;
    } catch (error) {
        console.error('Failed to load settings:', error);
        showBanner(t('settings.loadError'), 'error');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadSettings();

    const form = document.getElementById('settings-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const raceStartTime = document.getElementById('race-start-time').value;
        const avgConsumption = parseFloat(document.getElementById('avg-energy-consumption').value);
        const submitButton = form.querySelector('button[type="submit"]');

        if (!raceStartTime || !avgConsumption) {
            showBanner(t('settings.fillFields'), 'error', submitButton);
            return;
        }

        try {
            // Convert local datetime to ISO string
            const date = new Date(raceStartTime);

            await apiRequest('/settings', {
                method: 'PUT',
                body: {
                    race_start_time: date.toISOString(),
                    avg_energy_consumption_kcal_per_hour: avgConsumption
                }
            });

            showMessage('settings-message', t('settings.saveSuccess'), 'success');
        } catch (error) {
            console.error('Failed to save settings:', error);
            showMessage('settings-message', error.message || t('settings.saveError'), 'error');
        }
    });
});
