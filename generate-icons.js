// Icon generator for system tray icons
// Creates PNG files using sharp

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Create icons directory if it doesn't exist
const iconsDir = path.join(__dirname, 'src', 'assets', 'icons');
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Helper to convert hex color to RGB object
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

// Create a simple colored circle PNG using sharp
async function createPngIcon(color, filename, size = 32) {
  const rgb = hexToRgb(color);

  // Create SVG with circle
  const svg = `
    <svg width="${size}" height="${size}">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2 - 2}" fill="${color}"/>
    </svg>
  `;

  const filepath = path.join(iconsDir, filename);

  await sharp(Buffer.from(svg))
    .resize(size, size)
    .png()
    .toFile(filepath);

  console.log(`Created: ${filepath}`);
}

// Create main app icon
async function createAppIcon() {
  const svg = `
    <svg width="256" height="256">
      <rect width="256" height="256" fill="#f59e0b" rx="32"/>
      <text x="128" y="190" font-family="Arial, sans-serif" font-size="160" font-weight="bold"
            fill="#78350f" text-anchor="middle">S</text>
    </svg>
  `;

  const filepath = path.join(iconsDir, 'icon.png');

  await sharp(Buffer.from(svg))
    .resize(256, 256)
    .png()
    .toFile(filepath);

  console.log(`Created: ${filepath}`);

  // Create .ico file (256x256 PNG works as ICO for Electron)
  const icoPath = path.join(iconsDir, 'icon.ico');
  await sharp(Buffer.from(svg))
    .resize(256, 256)
    .png()
    .toFile(icoPath);

  console.log(`Created: ${icoPath}`);
}

// Main function
async function generateIcons() {
  try {
    console.log('Generating system tray icons...');

    // Generate tray icons at 32x32 (standard for system tray)
    await createPngIcon('#ef4444', 'tray-red.png', 32);     // Red - Deficit
    await createPngIcon('#fbbf24', 'tray-yellow.png', 32);  // Yellow - Balanced
    await createPngIcon('#22c55e', 'tray-green.png', 32);   // Green - Surplus

    console.log('\nGenerating app icon...');
    await createAppIcon();

    console.log('\n✅ All icons created successfully!');
    console.log('The app is now ready to run with: npm start');
  } catch (error) {
    console.error('Error generating icons:', error);
    process.exit(1);
  }
}

generateIcons();
