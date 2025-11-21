import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const Summary = ({ income, expense, balance }) => {
  const { theme } = useTheme();
  const { t, formatCurrency } = useLanguage();
  const [isBalanceVisible, setIsBalanceVisible] = useState(true);

  const toggleBalanceVisibility = () => {
    setIsBalanceVisible(!isBalanceVisible);
  };

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.card,
          styles.balanceCard,
          { backgroundColor: theme.colors.primary },
        ]}
      >
        <MaterialCommunityIcons name="wallet" size={32} color="#fff" />
        <Text style={styles.balanceLabel}>{t("totalBalance")}</Text>
        <View style={styles.balanceRow}>
          <Text style={styles.balanceAmount}>
            {isBalanceVisible ? formatCurrency(balance) : "••••••"}
          </Text>
          <TouchableOpacity
            onPress={toggleBalanceVisibility}
            style={styles.eyeButton}
          >
            <MaterialCommunityIcons
              name={isBalanceVisible ? "eye" : "eye-off"}
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.row}>
        <View
          style={[
            styles.card,
            styles.incomeCard,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <MaterialCommunityIcons
            name="arrow-down-circle"
            size={24}
            color={theme.colors.income}
          />
          <Text
            style={[styles.cardLabel, { color: theme.colors.textSecondary }]}
          >
            {t("income")}
          </Text>
          <Text style={[styles.cardAmount, { color: theme.colors.income }]}>
            {formatCurrency(income)}
          </Text>
        </View>

        <View
          style={[
            styles.card,
            styles.expenseCard,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <MaterialCommunityIcons
            name="arrow-up-circle"
            size={24}
            color={theme.colors.expense}
          />
          <Text
            style={[styles.cardLabel, { color: theme.colors.textSecondary }]}
          >
            {t("expenses")}
          </Text>
          <Text style={[styles.cardAmount, { color: theme.colors.expense }]}>
            {formatCurrency(expense)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  balanceCard: {
    backgroundColor: "#6200ee",
    alignItems: "center",
    marginBottom: 16,
  },
  balanceLabel: {
    color: "#fff",
    fontSize: 14,
    marginTop: 8,
    opacity: 0.9,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
    gap: 12,
  },
  balanceAmount: {
    color: "#fff",
    fontSize: 36,
    fontWeight: "bold",
  },
  eyeButton: {
    padding: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  incomeCard: {
    flex: 1,
    alignItems: "center",
  },
  expenseCard: {
    flex: 1,
    alignItems: "center",
  },
  cardLabel: {
    color: "#666",
    fontSize: 12,
    marginTop: 8,
  },
  cardAmount: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 4,
  },
});

export default Summary;
