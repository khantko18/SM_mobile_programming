import React, { useState } from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import Header from "../components/Header";
import TransactionForm from "../components/TransactionForm";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const AddScreen = ({ categories, addTransaction, navigation }) => {
  const [transactionType, setTransactionType] = useState("expense");
  const { theme } = useTheme();
  const { t } = useLanguage();

  const handleSubmit = (transactionData) => {
    addTransaction(transactionData);
    Alert.alert(t("success"), t("transactionAdded"), [
      {
        text: t("addAnother"),
        style: "cancel",
      },
      {
        text: t("viewHome"),
        onPress: () => navigation.navigate("Home"),
      },
    ]);
  };

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <Header
        title={t("addTransaction")}
        subtitle={
          transactionType === "income"
            ? t("recordYourIncome")
            : t("recordYourExpense")
        }
      />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <TransactionForm
          categories={
            transactionType === "income"
              ? categories.income
              : categories.expense
          }
          onSubmit={handleSubmit}
          type={transactionType}
          onTypeChange={setTransactionType}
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
});

export default AddScreen;
