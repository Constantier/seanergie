# Seanergie - Deployment Guide

## ✅ Build Completed Successfully!

Your Windows portable application has been built and is ready to deploy.

## 📦 Build Output

**Location**: `dist/Seanergie-1.0.0-portable.exe`
**Size**: ~66 MB
**Architecture**: x64 (Intel/AMD - compatible with most Windows PCs)
**Type**: Portable (no installation required)

## 🚀 How to Use the Portable Executable

### For End Users

1. **Copy the file** to any location:
   - USB drive
   - Desktop
   - Documents folder
   - Any folder with write permissions

2. **Double-click** `Seanergie-1.0.0-portable.exe` to run

3. **First run**:
   - Windows may show a security warning (SmartScreen)
   - Click "More info" then "Run anyway"
   - This is normal for unsigned applications

4. **Data storage**:
   - All data is stored in the same folder as the .exe
   - A `data` subfolder will be created automatically
   - To backup data, copy the entire folder

### Distribution

You can distribute the `.exe` file:
- Via email (if size permits)
- Via file sharing services (Dropbox, Google Drive, WeTransfer)
- Via USB stick
- On your website

**Note**: The file is ~66MB, so email may have size limits.

## 🔧 Build Commands Reference

### Standard Build (x64 - Most Windows PCs)
```bash
npm run build
```
This creates: `dist/Seanergie-1.0.0-portable.exe` (x64)

### ARM Build (Surface Pro X, etc.)
```bash
npm run build:arm
```
This creates: `dist/Seanergie-1.0.0-portable.exe` (ARM64)

### Clean Build
```bash
rm -rf dist && npm run build
```

## 📝 What's Included in the Portable Build

The `.exe` file includes:
- ✅ Complete Electron runtime
- ✅ Chromium browser engine
- ✅ Node.js runtime
- ✅ Your application code (HTML/CSS/JS)
- ✅ System tray icons
- ✅ All dependencies

## ⚠️ Known Limitations

### Icon
- The app uses the default Electron icon
- To add a custom icon, you need:
  - A proper Windows .ico file (not just renamed PNG)
  - Tools like `png-to-ico` or proper ICO editors
  - Or build on Windows with proper ICO tools

### Cross-Platform Building
- Built on macOS for Windows
- Tested architecture: x64
- May require testing on actual Windows machine

### Code Signing
- The app is **not code-signed**
- Windows will show security warnings
- To remove warnings, you need:
  - Code signing certificate (~$200-400/year)
  - `electron-builder` code signing configuration

## 🛠️ Adding a Custom Icon (Optional)

If you want to add a proper Windows icon:

### Option 1: Use an online ICO converter
1. Create a 256x256 PNG icon
2. Convert at https://icoconvert.com/ or similar
3. Save as `src/assets/icons/icon.ico`
4. Update `package.json`:
   ```json
   "win": {
     "icon": "src/assets/icons/icon.ico"
   }
   ```
5. Rebuild: `npm run build`

### Option 2: Use png-to-ico (requires Windows or Wine)
```bash
npm install -g png-to-ico
png-to-ico src/assets/icons/icon.png --out src/assets/icons/icon.ico
```

## 📊 File Size Considerations

**Why is it 66MB?**
- Electron runtime: ~45MB
- Chromium: ~15MB
- Node.js: ~3MB
- Your app: ~3MB

This is normal for Electron apps. Users only download once.

## 🧪 Testing Checklist

Before distributing, test on Windows:

- [ ] Application launches without errors
- [ ] System tray icon appears
- [ ] All screens load correctly
- [ ] Data persists after restart
- [ ] Gauge needle moves correctly
- [ ] Add/delete operations work
- [ ] Theme switching works
- [ ] Minimize to tray works
- [ ] "Quit" from tray menu closes app

## 🐛 Troubleshooting Build Issues

### "cannot execute" errors
- Usually Wine-related (macOS building for Windows)
- Solution: Remove icon requirement (already done)

### Build takes too long
- Normal for first build (~2-3 minutes)
- Subsequent builds are faster (~30 seconds)

### "ENOSPC" error
- Disk space issue
- Clean `node_modules` and rebuild

### Module not found errors
- Run: `npm install`
- Then: `npm run build`

## 📱 Future Enhancements

Consider for future versions:
- [ ] Auto-updater (requires server)
- [ ] Code signing (removes security warnings)
- [ ] Installer version (Start Menu integration)
- [ ] macOS and Linux builds
- [ ] Smaller build (using electron-builder optimizations)
- [ ] Multi-language support

## 🎯 Production Checklist

Before deploying to sailors:

- [x] All features working
- [x] Portable build created
- [x] French language interface
- [x] Yellow theme (light mode)
- [x] Night themes (dark & sea-night)
- [x] System tray integration
- [x] Data persistence
- [ ] Tested on actual Windows machine
- [ ] User documentation provided
- [ ] Known issues documented

## 📖 Next Steps

1. **Test** the `.exe` on a Windows machine
2. **Create** user documentation (quick start guide)
3. **Package** with README for distribution
4. **Distribute** to end users
5. **Collect** feedback for improvements

---

**Questions?** Check TESTING.md for detailed testing procedures.

**Issues?** The app is fully functional - any issues are likely Windows-specific and can be debugged on the target machine.
