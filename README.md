# 💰 Money Tracker App

A beautiful and intuitive cross-platform money management application built with React Native (Expo).

## 📱 Features

- ✅ **Track Daily Transactions** - Add income and expenses with ease
- 📊 **Analytics Dashboard** - Visualize your spending patterns
- 🏷️ **Categories** - Organize transactions by custom categories
- 💡 **Smart Summary** - View balance, income, and expenses at a glance
- 🎨 **Modern UI** - Clean and responsive design
- 🌙 **Customizable** - Personalize your experience in settings

## 🚀 Getting Started

### Running on Expo Snack

1. Go to [Expo Snack](https://snack.expo.dev/)
2. Create a new Snack
3. Copy and paste all files maintaining the folder structure
4. Click "Run" to preview in browser or scan QR code for mobile

### Running Locally

```bash
# Install dependencies
npm install

# Start the app
npm start

# Run on specific platform
npm run ios
npm run android
npm run web
```

## 📁 Project Structure

```
/assets/
  logo.png              # App logo
  header-bg.png         # Header background image

/components/
  Header.js             # App header component
  Summary.js            # Financial summary cards
  TransactionForm.js    # Form to add transactions
  TransactionList.js    # List of all transactions
  CategoryPicker.js     # Category selection component
  AmountSlider.js       # Amount input slider
  useTransactions.js    # Custom hook for transaction management
  LoadingIndicator.js   # Loading spinner component

/screens/
  HomeScreen.js         # Main dashboard
  AddScreen.js          # Add transaction screen
  AnalyticsScreen.js    # Analytics and charts
  SettingsScreen.js     # App settings

/navigation/
  TabNavigator.js       # Bottom tab navigation
  MainStack.js          # Stack navigation setup

App.js                  # App entry point
package.json            # Dependencies
README.md              # This file
```

## 🎯 Usage

### Adding Transactions

1. Navigate to the "Add" tab
2. Select transaction type (Income/Expense)
3. Choose a category
4. Enter amount and description
5. Tap "Save Transaction"

### Viewing Analytics

- Go to "Analytics" tab to see:
  - Spending breakdown by category
  - Income vs Expenses comparison
  - Monthly trends

### Managing Settings

- Customize categories
- Set budget limits
- Clear transaction history
- Personalize app theme

## 🛠️ Technologies Used

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **React Native Paper** - Material Design components
- **React Hooks** - State management

## 📝 License

MIT License - Feel free to use this project for learning and personal use.

## 👨‍💻 Author

Built with ❤️ for better money management

---

**Note**: For Expo Snack, you'll need to create placeholder images for logo.png and header-bg.png in the assets folder, or remove image references if not using images.
