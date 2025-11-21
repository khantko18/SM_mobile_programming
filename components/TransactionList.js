import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const categoryIcons = {
  Salary: "briefcase",
  Freelance: "laptop",
  Business: "store",
  Investment: "chart-line",
  Gift: "gift",
  Food: "food",
  Transport: "car",
  Shopping: "shopping",
  Bills: "file-document",
  Entertainment: "gamepad-variant",
  Health: "hospital",
  Education: "school",
  Other: "dots-horizontal",
};

const TransactionList = ({ transactions, onDelete }) => {
  const { theme } = useTheme();
  const { t, formatCurrency } = useLanguage();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  const handleDelete = (item) => {
    Alert.alert(t("deleteTransaction"), t("deleteConfirm"), [
      { text: t("cancel"), style: "cancel" },
      {
        text: t("delete"),
        style: "destructive",
        onPress: () => onDelete(item.id),
      },
    ]);
  };

  const renderItem = ({ item }) => {
    const isIncome = item.type === "income";
    const color = isIncome ? theme.colors.income : theme.colors.expense;

    return (
      <TouchableOpacity
        style={[
          styles.transactionItem,
          { backgroundColor: theme.colors.surface },
        ]}
        onLongPress={() => handleDelete(item)}
      >
        <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
          <MaterialCommunityIcons
            name={categoryIcons[item.category] || "help-circle"}
            size={24}
            color={color}
          />
        </View>

        <View style={styles.transactionInfo}>
          <Text
            style={[styles.transactionCategory, { color: theme.colors.text }]}
          >
            {t(item.category.toLowerCase())}
          </Text>
          <Text
            style={[
              styles.transactionDescription,
              { color: theme.colors.textSecondary },
            ]}
            numberOfLines={1}
          >
            {item.description}
          </Text>
          <Text
            style={[styles.transactionDate, { color: theme.colors.textLight }]}
          >
            {formatDate(item.date)}
          </Text>
        </View>

        <View style={styles.amountContainer}>
          <Text style={[styles.transactionAmount, { color }]}>
            {isIncome ? "+" : "-"}
            {formatCurrency(item.amount)}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (transactions.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <MaterialCommunityIcons
          name="inbox"
          size={64}
          color={theme.colors.border}
        />
        <Text style={[styles.emptyText, { color: theme.colors.textSecondary }]}>
          {t("noTransactions")}
        </Text>
        <Text style={[styles.emptySubtext, { color: theme.colors.textLight }]}>
          {t("addFirstTransaction")}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={transactions}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.listContainer}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    padding: 16,
  },
  transactionItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionCategory: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  transactionDescription: {
    fontSize: 14,
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
  },
  amountContainer: {
    alignItems: "flex-end",
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
  },
});

export default TransactionList;
