import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import Header from "../components/Header";
import Summary from "../components/Summary";
import TransactionList from "../components/TransactionList";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const HomeScreen = ({ transactions, getSummary, deleteTransaction }) => {
  const summary = getSummary();
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Header title={t("moneyTracker")} subtitle={t("manageDailyFinances")} />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Summary
            income={summary.income}
            expense={summary.expense}
            balance={summary.balance}
          />
        </View>
        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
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
  section: {
    paddingBottom: 8,
  },
});

export default HomeScreen;
