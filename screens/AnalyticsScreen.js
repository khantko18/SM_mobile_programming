import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Header from "../components/Header";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const AnalyticsScreen = ({ getTransactionsByCategory, getSummary }) => {
  const summary = getSummary();
  const expensesByCategory = getTransactionsByCategory("expense");
  const incomeByCategory = getTransactionsByCategory("income");
  const { theme } = useTheme();
  const { t, formatCurrency } = useLanguage();

  const calculatePercentage = (amount, total) => {
    if (total === 0) return 0;
    return ((amount / total) * 100).toFixed(1);
  };

  const renderCategoryBreakdown = (categoriesData, total, type) => {
    const categories = Object.entries(categoriesData).sort(
      ([, a], [, b]) => b.total - a.total
    );

    if (categories.length === 0) {
      return (
        <View style={styles.emptyState}>
          <MaterialCommunityIcons
            name="chart-pie"
            size={48}
            color={theme.colors.border}
          />
          <Text style={[styles.emptyText, { color: theme.colors.textLight }]}>
            {type === "income" ? t("noIncomeData") : t("noExpenseData")}
          </Text>
        </View>
      );
    }

    return categories.map(([category, data]) => {
      const percentage = calculatePercentage(data.total, total);
      const color =
        type === "income" ? theme.colors.income : theme.colors.expense;

      return (
        <View key={category} style={styles.categoryRow}>
          <View style={styles.categoryInfo}>
            <Text style={[styles.categoryName, { color: theme.colors.text }]}>
              {t(category.toLowerCase())}
            </Text>
            <Text
              style={[styles.categoryCount, { color: theme.colors.textLight }]}
            >
              {data.count} {t("transactions")}
            </Text>
          </View>
          <View style={styles.categoryStats}>
            <Text style={[styles.categoryAmount, { color }]}>
              {formatCurrency(data.total)}
            </Text>
            <View style={styles.progressBarContainer}>
              <View
                style={[
                  styles.progressBar,
                  { width: `${percentage}%`, backgroundColor: color },
                ]}
              />
            </View>
            <Text
              style={[styles.percentage, { color: theme.colors.textSecondary }]}
            >
              {percentage}%
            </Text>
          </View>
        </View>
      );
    });
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Header title={t("analytics")} subtitle={t("trackSpending")} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <View
            style={[
              styles.summaryCard,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <MaterialCommunityIcons
              name="wallet"
              size={32}
              color={theme.colors.primary}
            />
            <Text
              style={[
                styles.summaryLabel,
                { color: theme.colors.textSecondary },
              ]}
            >
              {t("balance")}
            </Text>
            <Text style={[styles.summaryAmount, { color: theme.colors.text }]}>
              {formatCurrency(summary.balance)}
            </Text>
          </View>
          <View
            style={[
              styles.summaryCard,
              { backgroundColor: theme.colors.surface },
            ]}
          >
            <MaterialCommunityIcons
              name="trending-up"
              size={32}
              color={theme.colors.income}
            />
            <Text
              style={[
                styles.summaryLabel,
                { color: theme.colors.textSecondary },
              ]}
            >
              {t("savingsRate")}
            </Text>
            <Text style={[styles.summaryAmount, { color: theme.colors.text }]}>
              {summary.income > 0
                ? `${calculatePercentage(summary.balance, summary.income)}%`
                : "0%"}
            </Text>
          </View>
        </View>

        {/* Expenses Breakdown */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="arrow-up-circle"
              size={24}
              color={theme.colors.expense}
            />
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              {t("expensesBreakdown")}
            </Text>
          </View>
          <View
            style={[styles.card, { backgroundColor: theme.colors.surface }]}
          >
            <View
              style={[
                styles.totalRow,
                { borderBottomColor: theme.colors.border },
              ]}
            >
              <Text style={[styles.totalLabel, { color: theme.colors.text }]}>
                {t("totalExpenses")}
              </Text>
              <Text
                style={[styles.totalAmount, { color: theme.colors.expense }]}
              >
                {formatCurrency(summary.expense)}
              </Text>
            </View>
            {renderCategoryBreakdown(
              expensesByCategory,
              summary.expense,
              "expense"
            )}
          </View>
        </View>

        {/* Income Breakdown */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="arrow-down-circle"
              size={24}
              color={theme.colors.income}
            />
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
              {t("incomeBreakdown")}
            </Text>
          </View>
          <View
            style={[styles.card, { backgroundColor: theme.colors.surface }]}
          >
            <View
              style={[
                styles.totalRow,
                { borderBottomColor: theme.colors.border },
              ]}
            >
              <Text style={[styles.totalLabel, { color: theme.colors.text }]}>
                {t("totalIncome")}
              </Text>
              <Text
                style={[styles.totalAmount, { color: theme.colors.income }]}
              >
                {formatCurrency(summary.income)}
              </Text>
            </View>
            {renderCategoryBreakdown(
              incomeByCategory,
              summary.income,
              "income"
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  summaryContainer: {
    flexDirection: "row",
    padding: 16,
    gap: 12,
    paddingTop: 16,
  },
  summaryCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  summaryLabel: {
    fontSize: 12,
    marginTop: 8,
  },
  summaryAmount: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  totalAmount: {
    fontSize: 24,
    fontWeight: "bold",
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 12,
  },
  categoryStats: {
    alignItems: "flex-end",
    flex: 1,
  },
  categoryAmount: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  progressBarContainer: {
    width: "100%",
    height: 6,
    backgroundColor: "#f0f0f0",
    borderRadius: 3,
    marginVertical: 4,
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    borderRadius: 3,
  },
  percentage: {
    fontSize: 12,
    marginTop: 2,
  },
  emptyState: {
    alignItems: "center",
    padding: 32,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 12,
  },
});

export default AnalyticsScreen;
