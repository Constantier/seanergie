# Auto-Update Setup Guide

This guide explains how to set up automatic builds and auto-updates for Seanergie using GitHub Actions and electron-updater.

## 📋 Prerequisites

1. **GitHub Repository**
2. **GitHub Token** (automatically provided by GitHub Actions)
3. **Repository configured** in package.json

## 🔧 Initial Setup

### 1. Update package.json Repository URL

Replace `YOUR_USERNAME` with your actual GitHub username in `package.json`:

```json
"repository": {
  "type": "git",
  "url": "https://github.com/YOUR_USERNAME/seanergie.git"
},
"build": {
  "publish": [
    {
      "provider": "github",
      "owner": "YOUR_USERNAME",
      "repo": "seanergie"
    }
  ]
}
```

### 2. Install Dependencies

```bash
npm install
```

This will install `electron-updater` which is now a dependency.

### 3. Initialize Git Repository (if not already done)

```bash
git init
git add .
git commit -m "Initial commit"
```

### 4. Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository named `seanergie`
3. Push your code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/seanergie.git
git branch -M main
git push -u origin main
```

## 🚀 How It Works

### Automatic Builds

The GitHub Actions workflow (`.github/workflows/build.yml`) will:

1. **Trigger on**:
   - Push to `main` branch
   - Pull request to `main` branch
   - Git tags starting with `v` (e.g., `v1.0.0`)

2. **Build for**:
   - Windows x64 (NSIS installer + portable)
   - macOS x64 (DMG + ZIP)

3. **Create artifacts** for each build

### Automatic Releases

When you create a git tag starting with `v`:

1. Builds are created for all platforms
2. A GitHub Release is automatically created
3. All build artifacts are attached to the release
4. electron-updater can detect and download updates

## 📦 Creating a Release

### Method 1: Using Git Tags (Recommended)

```bash
# Update version in package.json first
npm version 1.0.1  # or patch, minor, major

# Push with tags
git push && git push --tags
```

### Method 2: Manual Tag

```bash
# Create tag
git tag v1.0.1

# Push tag
git push origin v1.0.1
```

### Method 3: GitHub UI

1. Go to your repository on GitHub
2. Click "Releases" → "Draft a new release"
3. Create a new tag (e.g., `v1.0.1`)
4. Publish release
5. GitHub Actions will build and attach files

## 🔄 How Auto-Update Works

### For End Users

1. **Automatic Check**: App checks for updates 5 seconds after launch
2. **Update Available**: User sees dialog asking to download
3. **Download**: Progress shown in taskbar/dock
4. **Install**: Update installs on next app restart

### Manual Update Check

Users can also manually check for updates:
1. Go to **Paramètres** screen
2. Click **"Vérifier les mises à jour"** button
3. Follow prompts if update is available

## 📝 Update Flow Diagram

```
App Starts
    ↓
Wait 5 seconds
    ↓
Check GitHub Releases
    ↓
Update Available? ─── No ──→ Continue normally
    ↓ Yes
Show Dialog: "Download update?"
    ↓
User clicks "Yes"
    ↓
Download update (show progress)
    ↓
Show Dialog: "Restart now?"
    ↓
User clicks "Restart"
    ↓
App closes and updates
    ↓
App restarts with new version
```

## 🔐 Security & Signing

### Current Status
- ❌ Apps are NOT code-signed
- ⚠️ Windows SmartScreen warnings will appear
- ⚠️ macOS Gatekeeper will block by default

### To Add Code Signing

#### Windows (requires certificate)
```json
"win": {
  "certificateFile": "path/to/cert.pfx",
  "certificatePassword": "password"
}
```

#### macOS (requires Apple Developer account)
```json
"mac": {
  "identity": "Developer ID Application: Your Name (TEAM_ID)"
}
```

## 🛠️ Development vs Production

### Development Mode
- Auto-update is **disabled**
- Update check button shows: "Mises à jour désactivées en développement"
- Use `npm start` to run in development

### Production Mode
- Auto-update is **enabled**
- Checks for updates on startup
- Use built `.exe` or `.dmg` to test

## 📊 Monitoring Updates

### Check GitHub Actions
1. Go to your repository
2. Click "Actions" tab
3. See build status for each commit/tag

### Check Releases
1. Go to "Releases" tab
2. See all published versions
3. Download statistics available

## 🐛 Troubleshooting

### Build Fails on GitHub Actions

**Problem**: GitHub Actions build fails

**Solutions**:
- Check logs in Actions tab
- Ensure `package.json` has correct repository URL
- Verify `generate-icons.js` runs successfully

### Updates Not Detected

**Problem**: App doesn't find updates

**Solutions**:
- Ensure GitHub Release exists with tag (e.g., `v1.0.1`)
- Verify release has build artifacts attached
- Check app is NOT running in development mode
- Verify `package.json` version is correct

### Update Download Fails

**Problem**: Update downloads but fails to install

**Solutions**:
- Ensure user has write permissions
- Close all instances of the app
- Check antivirus isn't blocking

### "Update Error" Message

**Problem**: Error checking for updates

**Causes**:
- No internet connection
- GitHub API rate limit
- Repository is private
- Invalid repository URL in config

## 📋 Version Numbering

Follow [Semantic Versioning](https://semver.org/):

- **Major** (1.0.0 → 2.0.0): Breaking changes
- **Minor** (1.0.0 → 1.1.0): New features
- **Patch** (1.0.0 → 1.0.1): Bug fixes

```bash
npm version patch  # 1.0.0 → 1.0.1
npm version minor  # 1.0.0 → 1.1.0
npm version major  # 1.0.0 → 2.0.0
```

## 🔄 Update Cycle Example

### Scenario: Bug Fix Release

```bash
# 1. Fix the bug in code
git add .
git commit -m "Fix: Gauge needle alignment issue"

# 2. Update version
npm version patch  # Creates v1.0.1 tag and updates package.json

# 3. Push to GitHub
git push && git push --tags

# 4. GitHub Actions automatically:
#    - Builds for Windows and macOS
#    - Creates GitHub Release
#    - Uploads build artifacts

# 5. Users' apps automatically:
#    - Detect new version
#    - Prompt to download
#    - Install on restart
```

## 📄 Files Involved

- **`.github/workflows/build.yml`**: GitHub Actions workflow
- **`package.json`**: Version, repository, publish config
- **`main.js`**: Auto-updater logic
- **`preload.js`**: IPC bridge for updates
- **`src/js/screens/params.js`**: Manual update check UI

## 🎯 Next Steps

1. ✅ Update `YOUR_USERNAME` in package.json
2. ✅ Create GitHub repository
3. ✅ Push code to GitHub
4. ✅ Create first release tag (`v1.0.0`)
5. ✅ Verify GitHub Actions builds successfully
6. ✅ Test auto-update with a second release

## 📚 Additional Resources

- [electron-updater docs](https://www.electron.build/auto-update)
- [GitHub Actions docs](https://docs.github.com/en/actions)
- [electron-builder docs](https://www.electron.build/)
- [Semantic Versioning](https://semver.org/)

---

**Note**: Auto-updates only work with NSIS installers on Windows and DMG/ZIP on macOS. Portable `.exe` files cannot auto-update themselves.
