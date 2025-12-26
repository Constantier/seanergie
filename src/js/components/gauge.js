// Gauge Component - Canvas-based calorie gauge

class CalorieGauge extends HTMLElement {
  constructor() {
    super();
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.appendChild(this.canvas);

    // Animation state
    this.currentAngle = 0;      // Current needle angle
    this.targetAngle = 0;       // Target needle angle
    this.animationFrame = null;

    // Bind methods
    this.animate = this.animate.bind(this);
    this.resize = this.resize.bind(this);
  }

  connectedCallback() {
    this.resize();
    window.addEventListener('resize', this.resize);
    this.startAnimation();
  }

  disconnectedCallback() {
    window.removeEventListener('resize', this.resize);
    this.stopAnimation();
  }

  resize() {
    const rect = this.getBoundingClientRect();
    const size = Math.min(rect.width, rect.height);
    this.canvas.width = size;
    this.canvas.height = size;
    this.draw();
  }

  setValue(angle) {
    // Angle should be between -90 and +90
    this.targetAngle = Math.max(-90, Math.min(90, angle));

    // Trigger animation if not already running
    if (!this.animationFrame) {
      this.startAnimation();
    }
  }

  startAnimation() {
    if (!this.animationFrame) {
      this.animate();
    }
  }

  stopAnimation() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
  }

  animate() {
    // Smooth animation using easing
    const diff = this.targetAngle - this.currentAngle;

    if (Math.abs(diff) > 0.1) {
      this.currentAngle += diff * 0.1;
      this.draw();
      this.animationFrame = requestAnimationFrame(this.animate);
    } else {
      this.currentAngle = this.targetAngle;
      this.draw();
      this.animationFrame = null;
    }
  }

  draw() {
    const ctx = this.ctx;
    const width = this.canvas.width;
    const height = this.canvas.height;
    const centerX = width / 2;
    const centerY = height * 0.65; // Lower center for better visual
    const radius = width * 0.35;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Get CSS variables for colors
    const styles = getComputedStyle(document.documentElement);
    const deficitColor = styles.getPropertyValue('--gauge-deficit').trim();
    const balancedColor = styles.getPropertyValue('--gauge-balanced').trim();
    const surplusColor = styles.getPropertyValue('--gauge-surplus').trim();
    const bgColor = styles.getPropertyValue('--gauge-bg').trim();
    const needleColor = styles.getPropertyValue('--gauge-needle').trim();

    // Draw background arc
    ctx.strokeStyle = bgColor;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI, false);
    ctx.stroke();

    // Draw colored zones
    const zoneWidth = 15;

    // Deficit zone (left third) - Red
    ctx.strokeStyle = deficitColor;
    ctx.lineWidth = zoneWidth;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, Math.PI + Math.PI / 3, false);
    ctx.stroke();

    // Balanced zone (center third) - Yellow
    ctx.strokeStyle = balancedColor;
    ctx.lineWidth = zoneWidth;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI + Math.PI / 3, Math.PI + 2 * Math.PI / 3, false);
    ctx.stroke();

    // Surplus zone (right third) - Green
    ctx.strokeStyle = surplusColor;
    ctx.lineWidth = zoneWidth;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI + 2 * Math.PI / 3, 2 * Math.PI, false);
    ctx.stroke();

    // Draw tick marks
    ctx.strokeStyle = needleColor;
    ctx.lineWidth = 2;
    const tickPositions = [-90, -45, 0, 45, 90];

    tickPositions.forEach(tickAngle => {
      // Use same angle mapping as needle
      const radians = Math.PI + ((tickAngle + 90) / 180) * Math.PI;
      const innerRadius = radius - 12;
      const outerRadius = radius + 5;

      ctx.beginPath();
      ctx.moveTo(
        centerX + Math.cos(radians) * innerRadius,
        centerY + Math.sin(radians) * innerRadius
      );
      ctx.lineTo(
        centerX + Math.cos(radians) * outerRadius,
        centerY + Math.sin(radians) * outerRadius
      );
      ctx.stroke();
    });

    // Draw needle
    // Map currentAngle (-90 to +90) to needleAngle (π to 2π)
    // -90° should point to π (left), 0° to 3π/2 (center), +90° to 2π (right)
    const needleAngle = Math.PI + ((this.currentAngle + 90) / 180) * Math.PI;
    const needleLength = radius - 10;

    ctx.strokeStyle = needleColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Needle shadow for depth
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(
      centerX + Math.cos(needleAngle) * needleLength,
      centerY + Math.sin(needleAngle) * needleLength
    );
    ctx.stroke();

    // Reset shadow
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Draw center circle
    ctx.fillStyle = needleColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI);
    ctx.fill();

    // Draw center highlight
    ctx.fillStyle = bgColor;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, 2 * Math.PI);
    ctx.fill();

    // Draw labels
    ctx.fillStyle = needleColor;
    ctx.font = `${width * 0.05}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Left label (Deficit)
    ctx.fillText('Déficit', centerX - radius * 0.7, centerY + radius * 0.5);

    // Right label (Surplus)
    ctx.fillText('Surplus', centerX + radius * 0.7, centerY + radius * 0.5);
  }
}

// Define the custom element
customElements.define('calorie-gauge', CalorieGauge);
