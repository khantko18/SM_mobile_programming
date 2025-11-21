import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const categoryIcons = {
  // Income icons
  Salary: "briefcase",
  Freelance: "laptop",
  Business: "store",
  Investment: "chart-line",
  Gift: "gift",
  // Expense icons
  Food: "food",
  Transport: "car",
  Shopping: "shopping",
  Bills: "file-document",
  Entertainment: "gamepad-variant",
  Health: "hospital",
  Education: "school",
  Other: "dots-horizontal",
};

const CategoryPicker = ({ categories, selectedCategory, onSelect, type }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.colors.text }]}>
        {t("selectCategory")}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const iconColor =
            type === "income" ? theme.colors.income : theme.colors.expense;

          return (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryItem,
                { backgroundColor: theme.colors.surface },
                isSelected && styles.categoryItemSelected,
                isSelected && { borderColor: iconColor },
              ]}
              onPress={() => onSelect(category)}
            >
              <MaterialCommunityIcons
                name={categoryIcons[category] || "help-circle"}
                size={28}
                color={isSelected ? iconColor : theme.colors.textSecondary}
              />
              <Text
                style={[
                  styles.categoryText,
                  { color: theme.colors.textSecondary },
                  isSelected && { color: iconColor, fontWeight: "bold" },
                ]}
              >
                {t(category.toLowerCase())}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 4,
  },
  categoryItem: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    minWidth: 80,
    borderWidth: 2,
    borderColor: "transparent",
  },
  categoryItemSelected: {
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  categoryText: {
    fontSize: 12,
    marginTop: 6,
    textAlign: "center",
  },
});

export default CategoryPicker;
