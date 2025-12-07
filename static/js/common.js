// Common utility functions

const API_BASE = '';

async function apiRequest(endpoint, options = {}) {
    const url = `${API_BASE}/api${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        ...options
    };

    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }

        return data;
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString();
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString();
}

function formatKcal(kcal) {
    return `${Math.round(kcal)} kcal`;
}

function formatHours(hours) {
    if (hours < 1) {
        return `${Math.round(hours * 60)} min`;
    }
    return `${hours.toFixed(1)}h`;
}

function toLocalDateTimeString(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function showMessage(elementId, message, type = 'success') {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.className = `message ${type}`;
        setTimeout(() => {
            element.className = 'message';
        }, 3000);
    }
}

function showBanner(message, type = 'success', targetElement = null) {
    // Remove any existing banner
    const existingBanner = document.querySelector('.notification-banner');
    if (existingBanner) {
        existingBanner.remove();
    }

    // Create banner element
    const banner = document.createElement('div');
    banner.className = `notification-banner notification-banner-${type}`;
    banner.textContent = message;

    // Add close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'banner-close';
    closeBtn.innerHTML = '×';
    closeBtn.onclick = () => banner.remove();
    banner.appendChild(closeBtn);

    // Insert banner after target element or at the beginning of the form
    if (targetElement && targetElement.parentNode) {
        targetElement.parentNode.insertBefore(banner, targetElement.nextSibling);
    } else {
        // Fallback: insert at the beginning of the main content
        const mainContent = document.querySelector('.main-content');
        if (mainContent) {
            mainContent.insertBefore(banner, mainContent.firstChild);
        }
    }

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (banner.parentNode) {
            banner.style.opacity = '0';
            banner.style.transform = 'translateY(-10px)';
            setTimeout(() => banner.remove(), 300);
        }
    }, 5000);
}
