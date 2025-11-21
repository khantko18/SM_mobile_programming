import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "@money_tracker_transactions";

// Custom hook for managing transactions
export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedInitialData, setHasLoadedInitialData] = useState(false);

  // Predefined categories
  const categories = {
    income: ["Salary", "Freelance", "Business", "Investment", "Gift", "Other"],
    expense: [
      "Food",
      "Transport",
      "Shopping",
      "Bills",
      "Entertainment",
      "Health",
      "Education",
      "Other",
    ],
  };

  // Load transactions from storage on mount
  useEffect(() => {
    loadTransactions();
  }, []);

  // Save transactions to storage whenever they change (after initial load)
  useEffect(() => {
    if (hasLoadedInitialData) {
      saveTransactions();
    }
  }, [transactions, hasLoadedInitialData]);

  // Load transactions from AsyncStorage
  const loadTransactions = async () => {
    try {
      const savedTransactions = await AsyncStorage.getItem(STORAGE_KEY);
      if (savedTransactions !== null) {
        setTransactions(JSON.parse(savedTransactions));
      }
    } catch (error) {
      console.log("Error loading transactions:", error);
    } finally {
      setIsLoading(false);
      setHasLoadedInitialData(true);
    }
  };

  // Save transactions to AsyncStorage
  const saveTransactions = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.log("Error saving transactions:", error);
    }
  };

  // Add a new transaction
  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...transaction,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  // Delete a transaction
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // Update a transaction
  const updateTransaction = (id, updatedData) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // Calculate summary
  const getSummary = () => {
    const income = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const expense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    const balance = income - expense;

    return { income, expense, balance };
  };

  // Get transactions by category
  const getTransactionsByCategory = (type) => {
    const filtered = transactions.filter((t) => t.type === type);
    const grouped = {};

    filtered.forEach((transaction) => {
      const cat = transaction.category;
      if (!grouped[cat]) {
        grouped[cat] = { total: 0, count: 0, transactions: [] };
      }
      grouped[cat].total += parseFloat(transaction.amount);
      grouped[cat].count += 1;
      grouped[cat].transactions.push(transaction);
    });

    return grouped;
  };

  // Get recent transactions
  const getRecentTransactions = (limit = 10) => {
    return transactions.slice(0, limit);
  };

  // Clear all transactions
  const clearAllTransactions = async () => {
    setTransactions([]);
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.log("Error clearing transactions:", error);
    }
  };

  return {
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
  };
};
