// Calculator - Calorie calculations and business logic

const Calculator = {
  /**
   * Calculate expected calories based on elapsed time and hourly rate
   * @param {string} startTime - ISO string of start time
   * @param {number} caloriesPerHour - Calories per hour rate
   * @returns {number} Expected calories
   */
  calculateExpected(startTime, caloriesPerHour) {
    const now = new Date();
    const start = new Date(startTime);
    const millisecondsElapsed = now - start;
    const hoursElapsed = millisecondsElapsed / (1000 * 60 * 60);

    // Don't allow negative hours
    if (hoursElapsed < 0) {
      return 0;
    }

    return Math.round(hoursElapsed * caloriesPerHour);
  },

  /**
   * Calculate total consumed calories from all consumptions
   * @param {Array} consumptions - Array of consumption objects
   * @param {Array} aliments - Array of aliment objects
   * @returns {number} Total calories consumed
   */
  calculateConsumed(consumptions, aliments) {
    return consumptions.reduce((total, consumption) => {
      const aliment = aliments.find(a => a.id === consumption.alimentId);
      if (!aliment) return total;

      const calories = (consumption.quantity / 100) * aliment.caloriesPer100g;
      return total + calories;
    }, 0);
  },

  /**
   * Calculate calorie balance (consumed - expected)
   * @param {number} consumed - Total calories consumed
   * @param {number} expected - Expected calories
   * @returns {number} Balance (positive = surplus, negative = deficit)
   */
  calculateBalance(consumed, expected) {
    return Math.round(consumed - expected);
  },

  /**
   * Get status based on balance
   * @param {number} balance - Calorie balance
   * @returns {string} Status: 'deficit', 'balanced', or 'surplus'
   */
  getStatus(balance) {
    if (balance < -100) return 'deficit';
    if (balance > 100) return 'surplus';
    return 'balanced';
  },

  /**
   * Get gauge angle for the needle (-90 to +90 degrees)
   * @param {number} balance - Calorie balance
   * @param {number} maxRange - Maximum range for full deflection (default 1000)
   * @returns {number} Angle in degrees
   */
  getGaugeAngle(balance, maxRange = 1000) {
    // Normalize balance to -1 to +1 range
    const normalized = Math.max(-1, Math.min(1, balance / maxRange));
    // Convert to -90 to +90 degrees
    return normalized * 90;
  },

  /**
   * Calculate elapsed time since start
   * @param {string} startTime - ISO string of start time
   * @returns {object} Object with hours, minutes, and formatted string
   */
  calculateElapsedTime(startTime) {
    const now = new Date();
    const start = new Date(startTime);
    const millisecondsElapsed = now - start;

    // Don't allow negative time
    if (millisecondsElapsed < 0) {
      return {
        hours: 0,
        minutes: 0,
        formatted: '00:00'
      };
    }

    const totalMinutes = Math.floor(millisecondsElapsed / (1000 * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const formatted = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

    return {
      hours,
      minutes,
      totalMinutes,
      formatted
    };
  },

  /**
   * Calculate calories for a single consumption
   * @param {object} consumption - Consumption object
   * @param {object} aliment - Aliment object
   * @returns {number} Calories for this consumption
   */
  calculateConsumptionCalories(consumption, aliment) {
    if (!aliment) return 0;
    return Math.round((consumption.quantity / 100) * aliment.caloriesPer100g);
  },

  /**
   * Get complete calculation summary
   * @returns {object} Complete calculation data
   */
  getCalculationSummary() {
    const settings = DataManager.getSettings();
    const consumptions = DataManager.getConsumptions();
    const aliments = DataManager.getAliments();

    const expected = this.calculateExpected(settings.startTime, settings.caloriesPerHour);
    const consumed = this.calculateConsumed(consumptions, aliments);
    const balance = this.calculateBalance(consumed, expected);
    const status = this.getStatus(balance);
    const gaugeAngle = this.getGaugeAngle(balance);
    const elapsedTime = this.calculateElapsedTime(settings.startTime);

    return {
      expected,
      consumed,
      balance,
      status,
      gaugeAngle,
      elapsedTime,
      consumptions: consumptions.length
    };
  },

  /**
   * Format calories for display
   * @param {number} calories - Calorie value
   * @returns {string} Formatted string
   */
  formatCalories(calories) {
    return `${Math.round(calories)} cal`;
  },

  /**
   * Format balance for display (with +/- sign)
   * @param {number} balance - Balance value
   * @returns {string} Formatted string
   */
  formatBalance(balance) {
    const sign = balance >= 0 ? '+' : '';
    return `${sign}${Math.round(balance)} cal`;
  }
};

// Make globally accessible
window.Calculator = Calculator;
