# 📋 How to Copy This Project to Expo Snack

Follow these steps to get your Money Tracker app running in Expo Snack:

## Step 1: Go to Expo Snack
1. Open your browser and go to [https://snack.expo.dev/](https://snack.expo.dev/)
2. You'll see a blank project with `App.js` already created

## Step 2: Set Up the Project Structure

### Create Folders:
1. Click the **"+"** button next to "Project" in the left sidebar
2. Select **"Folder"**
3. Create these folders one by one:
   - `components`
   - `screens`
   - `navigation`
   - `assets`

## Step 3: Update package.json

1. Click on `package.json` in the left sidebar
2. **Delete all its content**
3. Copy the entire content from your local `package.json` file
4. Paste it into Expo Snack's `package.json`
5. Wait for dependencies to install (you'll see a loading indicator)

## Step 4: Create Component Files

In the `components` folder, create these files (click "+" → "File" inside the folder):

### 4.1 Create `components/useTransactions.js`
- Copy and paste the content from your local file

### 4.2 Create `components/LoadingIndicator.js`
- Copy and paste the content from your local file

### 4.3 Create `components/Header.js`
- Copy and paste the content from your local file

### 4.4 Create `components/Summary.js`
- Copy and paste the content from your local file

### 4.5 Create `components/CategoryPicker.js`
- Copy and paste the content from your local file

### 4.6 Create `components/AmountSlider.js`
- Copy and paste the content from your local file

### 4.7 Create `components/TransactionForm.js`
- Copy and paste the content from your local file

### 4.8 Create `components/TransactionList.js`
- Copy and paste the content from your local file

## Step 5: Create Screen Files

In the `screens` folder, create these files:

### 5.1 Create `screens/HomeScreen.js`
- Copy and paste the content from your local file

### 5.2 Create `screens/AddScreen.js`
- Copy and paste the content from your local file

### 5.3 Create `screens/AnalyticsScreen.js`
- Copy and paste the content from your local file

### 5.4 Create `screens/SettingsScreen.js`
- Copy and paste the content from your local file

## Step 6: Create Navigation Files

In the `navigation` folder, create these files:

### 6.1 Create `navigation/TabNavigator.js`
- Copy and paste the content from your local file

### 6.2 Create `navigation/MainStack.js`
- Copy and paste the content from your local file

## Step 7: Update App.js

1. Click on `App.js` in the root
2. **Delete all its content**
3. Copy the entire content from your local `App.js` file
4. Paste it into Expo Snack's `App.js`

## Step 8: Run the App!

### Option A: Run in Web Browser
- Click the **"Web"** button at the top (it looks like a browser icon)
- The app will open in a preview pane on the right
- You can interact with it directly!

### Option B: Run on Your Phone
1. Install **Expo Go** app from:
   - [App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)
2. In Expo Snack, click **"My Device"**
3. Scan the QR code with:
   - iPhone: Camera app
   - Android: Expo Go app
4. The app will open on your phone!

## 🎉 You're Done!

Your Money Tracker app should now be running. You can:
- ✅ Add income and expenses
- ✅ View your balance and transactions
- ✅ See analytics breakdown
- ✅ Manage settings

## Troubleshooting

### If you see errors:
1. **"Cannot find module..."** → Make sure all files are created in the correct folders
2. **"Unexpected token..."** → Check that you copied the entire file content
3. **Package installation failed** → Wait a moment and refresh the page
4. **White screen** → Check the console (bottom panel) for error messages

### Quick Tips:
- 💾 Expo Snack **auto-saves** your work
- 🔗 Click **"Save"** at the top to get a shareable link
- 🔄 If something breaks, refresh the page
- 📱 Make sure your phone and computer are on the same network

## File Checklist

Make sure you've created all these files:

```
✓ package.json (updated)
✓ App.js (replaced)
✓ components/useTransactions.js
✓ components/LoadingIndicator.js
✓ components/Header.js
✓ components/Summary.js
✓ components/CategoryPicker.js
✓ components/AmountSlider.js
✓ components/TransactionForm.js
✓ components/TransactionList.js
✓ screens/HomeScreen.js
✓ screens/AddScreen.js
✓ screens/AnalyticsScreen.js
✓ screens/SettingsScreen.js
✓ navigation/TabNavigator.js
✓ navigation/MainStack.js
```

**Note:** You don't need to add anything to the `assets` folder - the app works without images!

---

**Need help?** The app uses React Native, Expo, and React Navigation. Most errors are due to missing files or incorrect folder structure.

**Enjoy your Money Tracker app! 💰📊**

