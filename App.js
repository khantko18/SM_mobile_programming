import "react-native-gesture-handler";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import MainStack from "./navigation/MainStack";
import { useTransactions } from "./components/useTransactions";
import LoadingIndicator from "./components/LoadingIndicator";
import { ThemeProvider, useTheme } from "./Contexts/ThemeContext";
import { LanguageProvider } from "./Contexts/LanguageContext";

function AppContent() {
  const { theme, isDark } = useTheme();
  const {
    transactions,
    isLoading,
    categories,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    getSummary,
    getTransactionsByCategory,
    getRecentTransactions,
    clearAllTransactions,
  } = useTransactions();

  if (isLoading) {
    return <LoadingIndicator message="Loading..." />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style={isDark ? "light" : "dark"} />
        <MainStack
          transactions={transactions}
          categories={categories}
          addTransaction={addTransaction}
          deleteTransaction={deleteTransaction}
          updateTransaction={updateTransaction}
          getSummary={getSummary}
          getTransactionsByCategory={getTransactionsByCategory}
          getRecentTransactions={getRecentTransactions}
          clearAllTransactions={clearAllTransactions}
        />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
