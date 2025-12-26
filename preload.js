const { contextBridge, ipcRenderer } = require('electron');

// Expose secure API to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  // Get data path from main process
  getDataPath: () => ipcRenderer.invoke('get-data-path'),

  // Update system tray icon based on calorie status
  updateTrayIcon: (status) => ipcRenderer.send('update-tray-icon', status),

  // Check for app updates
  checkForUpdates: () => ipcRenderer.invoke('check-for-updates'),

  // Listen for update download progress
  onUpdateProgress: (callback) => ipcRenderer.on('update-download-progress', (event, progress) => callback(progress))
});
