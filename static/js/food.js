// Food consumption functionality

let aliments = [];

async function loadAliments() {
    try {
        aliments = await apiRequest('/aliments');
        const select = document.getElementById('aliment-select');
        select.innerHTML = '<option value="">Select an aliment...</option>';
        aliments.forEach(aliment => {
            const option = document.createElement('option');
            option.value = aliment.id;
            option.textContent = `${aliment.name} (${aliment.kcal_per_100g} ${t('aliments.kcalPer100g').split(' ')[0]}/100g)`;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Failed to load aliments:', error);
        showBanner(t('food.loadError'), 'error');
    }
}

async function loadHistory() {
    try {
        const consumption = await apiRequest('/consumption');
        const historyList = document.getElementById('history-list');

        if (consumption.length === 0) {
            historyList.innerHTML = `<p style="text-align: center; color: #666; padding: 2rem;">${t('food.noHistory')}</p>`;
            return;
        }

        historyList.innerHTML = consumption.map(item => `
            <div class="history-item">
                <div class="item-info">
                    <div class="item-name">${item.aliment_name}</div>
                    <div class="item-details">
                        ${item.quantity_g}g - ${formatKcal(item.total_kcal)} - ${formatDateTime(item.consumption_time)}
                    </div>
                </div>
                <button class="btn btn-danger" onclick="deleteConsumption(${item.id})">${t('common.delete')}</button>
            </div>
        `).join('');
    } catch (error) {
        console.error('Failed to load history:', error);
    }
}

async function deleteConsumption(id) {
    if (!confirm(t('food.deleteConfirm'))) {
        return;
    }

    try {
        await apiRequest(`/consumption/${id}`, { method: 'DELETE' });
        loadHistory();
        showBanner(t('food.deleteSuccess'), 'success');
    } catch (error) {
        console.error('Failed to delete consumption:', error);
        showBanner(t('food.deleteError'), 'error');
    }
}

// Make deleteConsumption available globally
window.deleteConsumption = deleteConsumption;

document.addEventListener('DOMContentLoaded', () => {
    loadAliments();
    loadHistory();

    // Reload aliments when language changes
    window.addEventListener('languageChanged', () => {
        loadAliments();
    });

    const form = document.getElementById('consumption-form');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const alimentId = document.getElementById('aliment-select').value;
        const quantity = parseFloat(document.getElementById('quantity').value);
        const consumptionTime = document.getElementById('consumption-time').value;
        const submitButton = form.querySelector('button[type="submit"]');

        if (!alimentId || !quantity) {
            showBanner(t('food.fillRequired'), 'error', submitButton);
            return;
        }

        try {
            const data = {
                aliment_id: parseInt(alimentId),
                quantity_g: quantity
            };

            if (consumptionTime) {
                // Convert local datetime to ISO string
                const date = new Date(consumptionTime);
                data.consumption_time = date.toISOString();
            }

            await apiRequest('/consumption', {
                method: 'POST',
                body: data
            });

            form.reset();
            loadHistory();
            showBanner(t('food.registerSuccess'), 'success', submitButton);
        } catch (error) {
            console.error('Failed to register consumption:', error);
            showBanner(t('food.registerError'), 'error', submitButton);
        }
    });
});
