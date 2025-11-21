import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import CategoryPicker from "./CategoryPicker";
import AmountSlider from "./AmountSlider";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const TransactionForm = ({ categories, onSubmit, type, onTypeChange }) => {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const { theme } = useTheme();
  const { t } = useLanguage();

  const handleSubmit = () => {
    if (!amount || parseFloat(amount) <= 0) {
      Alert.alert(t("error"), t("validAmount"));
      return;
    }
    if (!category) {
      Alert.alert(t("error"), t("selectCategoryError"));
      return;
    }

    onSubmit({
      type,
      amount: parseFloat(amount),
      category,
      description:
        description.trim() ||
        `${type === "income" ? "Income" : "Expense"} - ${category}`,
    });

    // Reset form
    setAmount("");
    setCategory("");
    setDescription("");
  };

  return (
    <View style={styles.container}>
      {/* Type Selector */}
      <View
        style={[styles.typeSelector, { backgroundColor: theme.colors.surface }]}
      >
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "income" && { backgroundColor: theme.colors.income },
          ]}
          onPress={() => {
            onTypeChange("income");
            setCategory("");
          }}
        >
          <Text
            style={[
              styles.typeButtonText,
              { color: theme.colors.textSecondary },
              type === "income" && styles.typeButtonTextActive,
            ]}
          >
            {t("income")}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.typeButton,
            type === "expense" && { backgroundColor: theme.colors.expense },
          ]}
          onPress={() => {
            onTypeChange("expense");
            setCategory("");
          }}
        >
          <Text
            style={[
              styles.typeButtonText,
              { color: theme.colors.textSecondary },
              type === "expense" && styles.typeButtonTextActive,
            ]}
          >
            {t("expense")}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Amount Slider */}
      <AmountSlider
        value={amount}
        onChange={setAmount}
        min={0}
        max={5000}
        step={10}
      />

      {/* Category Picker */}
      <CategoryPicker
        categories={categories}
        selectedCategory={category}
        onSelect={setCategory}
        type={type}
      />

      {/* Description Input */}
      <View style={styles.inputContainer}>
        <Text style={[styles.label, { color: theme.colors.text }]}>
          {t("descriptionOptional")}
        </Text>
        <TextInput
          style={[
            styles.input,
            { backgroundColor: theme.colors.surface, color: theme.colors.text },
          ]}
          value={description}
          onChangeText={setDescription}
          placeholder={`E.g., ${
            type === "income" ? "Monthly salary" : "Lunch at restaurant"
          }`}
          placeholderTextColor={theme.colors.textLight}
          multiline
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[
          styles.submitButton,
          {
            backgroundColor:
              type === "income" ? theme.colors.income : theme.colors.expense,
          },
        ]}
        onPress={handleSubmit}
      >
        <Text style={styles.submitButtonText}>{t("saveTransaction")}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  typeSelector: {
    flexDirection: "row",
    marginBottom: 24,
    borderRadius: 12,
    padding: 4,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  typeButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  typeButtonTextActive: {
    color: "#fff",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  input: {
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 60,
    textAlignVertical: "top",
  },
  submitButton: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  submitButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default TransactionForm;
