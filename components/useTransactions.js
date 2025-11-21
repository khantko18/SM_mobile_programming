import { useState, useEffect } from "react";

// Custom hook for managing transactions
export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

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

  // Add a new transaction
  const addTransaction = (transaction) => {
    setIsLoading(true);
    const newTransaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...transaction,
    };
    setTransactions((prev) => [newTransaction, ...prev]);
    setTimeout(() => setIsLoading(false), 300);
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
  const clearAllTransactions = () => {
    setTransactions([]);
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
