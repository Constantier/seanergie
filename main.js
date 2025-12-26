const { app, BrowserWindow, Tray, Menu, ipcMain, nativeImage, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

let mainWindow;
let tray;
let isQuitting = false;

// Configure auto-updater
autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

// Determine data path (portable mode support)
const isDev = !app.isPackaged;
const isPortable = process.env.PORTABLE_EXECUTABLE_DIR !== undefined;

const dataPath = isPortable
  ? path.join(process.env.PORTABLE_EXECUTABLE_DIR, 'data')
  : path.join(app.getPath('userData'), 'data');

// Make data path available to renderer via IPC
ipcMain.handle('get-data-path', () => dataPath);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    icon: path.join(__dirname, 'src/assets/icons/icon.ico'),
    title: 'Seanergie'
  });

  mainWindow.loadFile('src/index.html');

  // Open DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Handle window close - minimize to tray instead of quit
  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
      return false;
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createTray() {
  // Start with yellow icon (balanced state)
  const iconPath = path.join(__dirname, 'src/assets/icons/tray-yellow.png');

  try {
    tray = new Tray(iconPath);
    tray.setToolTip('Seanergie - Suivi calorique');
  } catch (error) {
    console.error('Error creating tray:', error);
    console.error('Please run: node generate-icons.js');
    return;
  }

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Ouvrir',
      click: () => {
        mainWindow.show();
        mainWindow.focus();
      }
    },
    {
      label: 'Quitter',
      click: () => {
        isQuitting = true;
        app.quit();
      }
    }
  ]);

  tray.setContextMenu(contextMenu);

  // Single click to toggle window
  tray.on('click', () => {
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
      mainWindow.focus();
    }
  });
}

// IPC handler to update tray icon from renderer
ipcMain.on('update-tray-icon', (event, status) => {
  if (!tray) return;

  let iconName;
  switch(status) {
    case 'surplus':
      iconName = 'tray-green.png';
      break;
    case 'deficit':
      iconName = 'tray-red.png';
      break;
    default:
      iconName = 'tray-yellow.png';
  }

  const iconPath = path.join(__dirname, 'src/assets/icons', iconName);

  try {
    tray.setImage(iconPath);
  } catch (error) {
    console.error('Error updating tray icon:', error);
  }
});

// Auto-updater event handlers
autoUpdater.on('update-available', (info) => {
  dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Mise à jour disponible',
    message: `Une nouvelle version ${info.version} est disponible !`,
    detail: 'Voulez-vous télécharger la mise à jour maintenant ?',
    buttons: ['Oui', 'Plus tard']
  }).then((result) => {
    if (result.response === 0) {
      autoUpdater.downloadUpdate();
    }
  });
});

autoUpdater.on('update-not-available', () => {
  // Silently ignore - no update available
});

autoUpdater.on('download-progress', (progressObj) => {
  let message = `Téléchargement: ${Math.round(progressObj.percent)}%`;
  mainWindow.setProgressBar(progressObj.percent / 100);
  mainWindow.webContents.send('update-download-progress', progressObj);
});

autoUpdater.on('update-downloaded', () => {
  mainWindow.setProgressBar(-1);
  dialog.showMessageBox(mainWindow, {
    type: 'info',
    title: 'Mise à jour prête',
    message: 'La mise à jour a été téléchargée.',
    detail: 'L\'application sera mise à jour au prochain redémarrage.',
    buttons: ['Redémarrer maintenant', 'Plus tard']
  }).then((result) => {
    if (result.response === 0) {
      isQuitting = true;
      autoUpdater.quitAndInstall();
    }
  });
});

autoUpdater.on('error', (err) => {
  console.error('Erreur de mise à jour:', err);
});

// IPC handler for manual update check
ipcMain.handle('check-for-updates', async () => {
  if (isDev) {
    return { available: false, message: 'Mises à jour désactivées en développement' };
  }
  try {
    const result = await autoUpdater.checkForUpdates();
    return { available: true, version: result.updateInfo.version };
  } catch (error) {
    return { available: false, error: error.message };
  }
});

// App lifecycle
app.whenReady().then(() => {
  createWindow();
  createTray();

  // Check for updates on app start (but not in dev mode)
  if (!isDev) {
    setTimeout(() => {
      autoUpdater.checkForUpdates().catch(err => {
        console.error('Update check failed:', err);
      });
    }, 5000); // Wait 5 seconds after app starts
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  // On macOS, keep app running even if all windows closed
  // On Windows, this won't trigger because we minimize to tray
  if (process.platform !== 'darwin') {
    // Don't quit - we have system tray
  }
});

app.on('before-quit', () => {
  isQuitting = true;
});
