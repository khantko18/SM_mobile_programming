# 🎨 Drawer Sidebar Feature

## Overview

The Settings screen has been moved to a **sidebar drawer** for better navigation and a cleaner interface!

## What Changed

### ✅ New Features

1. **Drawer Sidebar** - Swipe from left or tap the menu icon to open
2. **Settings in Drawer** - All settings now accessible via drawer
3. **3-Tab Navigation** - Bottom tabs now show: Home, Add, Analytics
4. **Theme Toggle** - Switch between Light/Dark mode (coming soon)
5. **Language Selection** - Choose between English and Korean (한국어)

### 📱 How to Use

#### Opening the Drawer

- **Tap** the menu icon (☰) in the top-left of any screen
- **Swipe** from the left edge of the screen
- The drawer slides in from the left

#### Drawer Contents

**Statistics**

- Total Transactions count
- Current Balance display

**Appearance**

- Theme toggle (Light/Dark mode)
- Visual switch control

**Language**

- English / Korean selection
- Flag icons for each language
- Active language highlighted

**App Information**

- About the app
- Help & Support

**Data Management**

- Export Data (coming soon)
- Import Data (coming soon)
- Clear All Data (with confirmation)

### 🎯 Navigation Structure

```
App
 └── Drawer Navigator (MainStack)
      ├── Drawer Content (Settings)
      └── Tab Navigator (3 tabs)
           ├── Home Screen
           ├── Add Screen
           └── Analytics Screen
```

### 💡 Benefits

1. **More Screen Space** - Settings no longer takes a tab slot
2. **Better UX** - Drawer pattern is familiar to users
3. **Cleaner Interface** - 3 main tabs instead of 4
4. **Easy Access** - Swipe gesture for quick settings access
5. **Modern Design** - Follows Material Design guidelines

### 🔧 Technical Details

**New Dependencies Added:**

- `@react-navigation/drawer` - Drawer navigation
- `react-native-gesture-handler` - Swipe gestures
- `react-native-reanimated` - Smooth animations

**New Files Created:**

- `/components/DrawerContent.js` - Custom drawer component

**Modified Files:**

- `/navigation/MainStack.js` - Now uses Drawer Navigator
- `/navigation/TabNavigator.js` - Removed Settings tab
- `/components/Header.js` - Added menu button
- `/App.js` - Added gesture handler import
- `/package.json` - Added drawer dependencies

### 🎨 Drawer Features

#### Statistics Cards

- Real-time transaction count
- Current balance with color coding (green/red)
- Icon indicators

#### Theme Switch

- Toggle between Light and Dark modes
- Smooth switch animation
- Visual feedback

#### Language Buttons

- Two language options: English & Korean
- Active language highlighted
- Check mark indicator
- Purple accent color

#### Settings Options

- Icon-based navigation
- Descriptive subtitles
- Chevron indicators for actions
- Color-coded by category

### 📝 Future Enhancements

These features show "Coming Soon" alerts:

- **Dark Mode** - Full theme implementation
- **Export Data** - Download transactions as CSV/JSON
- **Import Data** - Restore from backup files
- **Custom Categories** - Add/edit transaction categories

### 🚀 Getting Started in Expo Snack

When copying to Expo Snack, make sure to:

1. Update `package.json` with new dependencies
2. Add `import 'react-native-gesture-handler';` at the top of `App.js`
3. Create the `/components/DrawerContent.js` file
4. Update all modified navigation files

### 💻 Code Example

**Opening Drawer Programmatically:**

```javascript
// In any screen
navigation.openDrawer();
```

**Closing Drawer:**

```javascript
navigation.closeDrawer();
```

**Toggle Drawer:**

```javascript
navigation.toggleDrawer();
```

---

**Enjoy the new drawer sidebar! 🎉**
