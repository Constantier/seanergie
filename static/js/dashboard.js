// Dashboard functionality with gauge

let updateInterval;

function updateGauge(balance) {
    const needle = document.getElementById('needle');
    const balanceValue = document.getElementById('balance-value');
    const balanceStatus = document.getElementById('balance-status');

    // Calculate angle: -90 to +90 degrees (left to right)
    // Balance range: -2000 to +2000 kcal (adjustable)
    const maxBalance = 2000;
    const minBalance = -2000;
    const clampedBalance = Math.max(minBalance, Math.min(maxBalance, balance));
    const angle = (clampedBalance / maxBalance) * 90;

    // Rotate needle
    needle.setAttribute('transform', `rotate(${angle} 100 100)`);

    // Update value and status
    const sign = balance >= 0 ? '+' : '';
    balanceValue.textContent = `${sign}${balance.toFixed(0)} kcal`;
    balanceValue.style.color = balance >= 0 ? '#44ff44' : '#ff4444';

    if (balance > 100) {
        balanceStatus.textContent = t('dashboard.status.surplus');
        balanceStatus.style.color = '#44ff44';
    } else if (balance < -100) {
        balanceStatus.textContent = t('dashboard.status.deficit');
        balanceStatus.style.color = '#ff4444';
    } else {
        balanceStatus.textContent = t('dashboard.status.balanced');
        balanceStatus.style.color = '#666';
    }
}

async function updateDashboard() {
    try {
        const balance = await apiRequest('/energy-balance');

        // Update gauge
        updateGauge(balance.balance);

        // Update stats
        document.getElementById('total-consumed').textContent = formatKcal(balance.total_kcal_consumed);
        document.getElementById('expected-consumption').textContent = formatKcal(balance.expected_consumption);
        document.getElementById('time-elapsed').textContent = formatHours(balance.time_elapsed_hours);
        document.getElementById('avg-rate').textContent = `${balance.avg_consumption_per_hour} kcal/h`;

        // Update recent consumption
        const consumption = await apiRequest('/consumption');
        const recentList = document.getElementById('recent-list');

        if (consumption.length === 0) {
            recentList.innerHTML = `<p style="text-align: center; color: #666; padding: 2rem;">${t('dashboard.noConsumption')}</p>`;
        } else {
            recentList.innerHTML = consumption.slice(0, 10).map(item => `
                <div class="consumption-item">
                    <div class="item-info">
                        <div class="item-name">${item.aliment_name}</div>
                        <div class="item-details">${item.quantity_g}g - ${formatKcal(item.total_kcal)} - ${formatDateTime(item.consumption_time)}</div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Failed to update dashboard:', error);
        document.getElementById('balance-status').textContent = t('dashboard.status.error');
        document.getElementById('balance-status').style.color = '#ff4444';
    }
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard();
    // Update every 30 seconds
    updateInterval = setInterval(updateDashboard, 30000);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (updateInterval) {
        clearInterval(updateInterval);
    }
});
