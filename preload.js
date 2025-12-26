const { contextBridge, ipcRenderer } = require('electron');

// Expose secure API to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Get data path from main process
  getDataPath: () => ipcRenderer.invoke('get-data-path'),

  // Update system tray icon based on calorie status
  updateTrayIcon: (status) => ipcRenderer.send('update-tray-icon', status),

  // Get app version from package.json
  getAppVersion: () => ipcRenderer.invoke('get-app-version')
});
