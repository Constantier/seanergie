// Aliments management functionality

async function loadAliments() {
    try {
        const aliments = await apiRequest('/aliments');
        const alimentsList = document.getElementById('aliments-list');

        if (aliments.length === 0) {
            alimentsList.innerHTML = `<p style="text-align: center; color: #666; padding: 2rem;">${t('aliments.noAliments')}</p>`;
            return;
        }

        alimentsList.innerHTML = aliments.map(aliment => `
            <div class="aliment-item">
                <div class="item-info">
                    <div class="item-name">${aliment.name}</div>
                    <div class="item-details">${aliment.kcal_per_100g} kcal per 100g</div>
                </div>
                <button class="btn btn-danger" onclick="deleteAliment(${aliment.id})">${t('common.delete')}</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Failed to load aliments:', error);
    }
}

async function deleteAliment(id) {
    if (!confirm(t('aliments.deleteConfirm'))) {
        return;
    }

    try {
        await apiRequest(`/aliments/${id}`, { method: 'DELETE' });
        loadAliments();
        showBanner(t('aliments.deleteSuccess'), 'success');
    } catch (error) {
        console.error('Failed to delete aliment:', error);
        showBanner(t('aliments.deleteError'), 'error');
    }
}

// Make deleteAliment available globally
window.deleteAliment = deleteAliment;

document.addEventListener('DOMContentLoaded', () => {
    loadAliments();

    const form = document.getElementById('aliment-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('aliment-name').value.trim();
        const kcalInput = document.getElementById('kcal-per-100g').value;
        const submitButton = form.querySelector('button[type="submit"]');

        if (!name) {
            showBanner(t('aliments.fillFields'), 'error', submitButton);
            return;
        }

        // Handle both comma and dot as decimal separator
        const kcalPer100g = parseFloat(kcalInput.replace(',', '.'));
        
        if (isNaN(kcalPer100g) || kcalPer100g < 0) {
            const errorMsg = currentLanguage === 'fr' 
                ? 'Veuillez entrer un nombre valide pour les kcal/100g'
                : 'Please enter a valid number for kcal/100g';
            showBanner(errorMsg, 'error', submitButton);
            return;
        }

        try {
            await apiRequest('/aliments', {
                method: 'POST',
                body: {
                    name: name,
                    kcal_per_100g: kcalPer100g
                }
            });

            form.reset();
            loadAliments();
            showBanner(t('aliments.addSuccess'), 'success', submitButton);
        } catch (error) {
            console.error('Failed to add aliment:', error);
            showBanner(error.message || t('aliments.addError'), 'error', submitButton);
        }
    });
});
