# Testing Guide for Seanergie

## Quick Test Checklist

### 1. Initial Setup
1. Open the app with `npm start`
2. Check the console for any errors
3. Navigate to **Paramètres** screen
4. Set "Heure de départ" to 2 hours ago (e.g., if it's 15:00, set to 13:00)
5. Set "Calories par heure" to 400
6. Click "Enregistrer"
7. You should see "Paramètres enregistrés avec succès !"

### 2. Test Dashboard (Gauge Movement)
1. Navigate to **Tableau de bord**
2. Check the console logs - you should see:
   - "Dashboard init - gauge element: [object HTMLElement]"
   - "Dashboard refresh - Summary: {expected: ..., consumed: ..., balance: ..., ...}"
   - "Setting gauge angle to: ..."
   - "Gauge setValue called - angle: ..."

3. **Expected Initial State** (if no consumptions yet):
   - Expected calories: ~800 cal (2 hours × 400 cal/h)
   - Consumed calories: 0 cal
   - Balance: -800 cal (deficit)
   - Gauge needle: Should be pointing LEFT (red zone)
   - Balance text: "-800 cal" (in red)

### 3. Test Adding Consumption
1. Navigate to **Alimentation** screen
2. Select an aliment (e.g., "Banane")
3. Enter quantity: 200 (grammes)
4. Leave date/time as default (now)
5. Click "Enregistrer"
6. Check the console - should see "consumptions-changed" event
7. Navigate back to **Tableau de bord**
8. **Expected State**:
   - Consumed calories: ~178 cal (200g of banana = 178 cal)
   - Balance: -622 cal (still in deficit, but less)
   - Gauge needle: Should move SLIGHTLY RIGHT from previous position
   - Still in red zone

### 4. Test Deleting Consumption
1. Navigate to **Alimentation** screen
2. Scroll down to "Historique"
3. Find the consumption you just added
4. Click "Supprimer" button
5. Confirm deletion
6. Verify it's removed from the list
7. Navigate to **Tableau de bord**
8. Gauge should move back to left (more deficit)

### 5. Test Adding Aliment
1. Navigate to **Aliments** screen
2. In the "Ajouter un aliment" form:
   - Nom: "Barre protéinée"
   - Calories/100g: 350
3. Click "Ajouter"
4. Verify it appears in the list below, sorted alphabetically
5. Navigate to **Alimentation**
6. Open aliment dropdown - verify "Barre protéinée" is in the list

### 6. Test Deleting Aliment
1. Navigate to **Aliments** screen
2. Find an aliment that's NOT been consumed (e.g., "Chocolat")
3. Click "Supprimer"
4. Confirm deletion
5. Verify it's removed from the list
6. Try to delete an aliment that HAS been consumed:
   - Should show error: "Cet aliment est utilisé dans des consommations"

### 7. Test Theme Switching
1. Navigate to **Paramètres** screen
2. Select "Nuit" theme
3. Verify the app immediately switches to dark theme
4. Select "Nuit maritime (rouge)" theme
5. Verify the app switches to red theme
6. Select "Clair" theme
7. Verify it returns to yellow theme

### 8. Test System Tray
1. Close the main window (click X)
2. Verify app doesn't quit - check system tray (bottom right on Windows, top right on Mac)
3. Click the tray icon to reopen window
4. Right-click tray icon - should show menu with "Ouvrir" and "Quitter"
5. Verify tray icon color matches status:
   - Red = deficit
   - Yellow = balanced (-100 to +100)
   - Green = surplus

### 9. Test Auto-Update
1. Navigate to **Tableau de bord**
2. Wait 60 seconds
3. Check console - should see "Dashboard refresh" logs every 60s
4. Verify "Temps écoulé" increments

## Common Issues & Solutions

### Gauge Doesn't Move
**Symptoms**: Needle stays at -90° (far left)

**Causes**:
1. Start time not set - go to Paramètres and set it
2. Start time is in the future - set it to past
3. Console errors - check browser console for JavaScript errors

**Debug**: Check console logs for:
- "Dashboard refresh - Summary" - check the `gaugeAngle` value
- "Gauge setValue called" - verify it's being called

### Can't Delete Consumption/Aliment
**Symptoms**: Clicking "Supprimer" does nothing

**Causes**:
1. JavaScript error - check console
2. Objects not globally accessible (should be fixed now)

**Debug**:
- Open browser DevTools console
- Try clicking button
- Look for error messages

### Tray Icon Not Working
**Symptoms**: No icon in system tray or error on startup

**Causes**:
1. Icons not generated - run `node generate-icons.js`
2. PNG files missing - check `src/assets/icons/` directory

### Data Not Persisting
**Symptoms**: Data lost after restart

**Note**: Data is stored in browser localStorage, which persists across sessions. However:
- Clearing browser cache will delete data
- Different Electron profiles use different storage

## Console Commands for Testing

Open the DevTools console and try these:

```javascript
// Check current data
DataManager.getSettings()
DataManager.getAliments()
DataManager.getConsumptions()

// Get calculation summary
Calculator.getCalculationSummary()

// Force dashboard refresh
Dashboard.refresh()

// Change theme
ThemeManager.applyTheme('night')
ThemeManager.applyTheme('sea-night')
ThemeManager.applyTheme('light')

// Reset all data (WARNING: deletes everything)
DataManager.resetAllData()
```

## Expected Console Output (Normal Operation)

When app starts, you should see:
```
Seanergie App Starting...
Dashboard init - gauge element: <calorie-gauge>
Seanergie App Ready!
Dashboard refresh - Summary: {...}
Setting gauge angle to: -90
Gauge setValue called - angle: -90, targetAngle: -90
```

If you see errors, please copy them and we can fix them!
