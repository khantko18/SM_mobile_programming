import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Platform } from "react-native";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

// Conditionally import Slider only for native platforms
let Slider;
if (Platform.OS !== "web") {
  try {
    Slider = require("@react-native-community/slider").default;
  } catch (e) {
    Slider = null;
  }
}

const AmountSlider = ({ value, onChange, min = 0, max = 1000, step = 10 }) => {
  const [sliderValue, setSliderValue] = useState(value || min);
  const { theme } = useTheme();
  const { t, getCurrencySymbol } = useLanguage();

  const handleSliderChange = (val) => {
    setSliderValue(val);
    onChange(val.toFixed(2));
  };

  const handleTextChange = (text) => {
    const numValue = parseFloat(text) || 0;
    const clampedValue = Math.min(Math.max(numValue, min), max);
    setSliderValue(clampedValue);
    onChange(text);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: theme.colors.text }]}>
        {t("amount")}
      </Text>
      <View
        style={[
          styles.amountContainer,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <Text style={[styles.currency, { color: theme.colors.primary }]}>
          {getCurrencySymbol()}
        </Text>
        <TextInput
          style={[styles.amountInput, { color: theme.colors.text }]}
          value={value}
          onChangeText={handleTextChange}
          keyboardType="decimal-pad"
          placeholder="0.00"
          placeholderTextColor={theme.colors.textLight}
        />
      </View>
      {Platform.OS !== "web" && Slider && (
        <View style={styles.sliderContainer}>
          <Slider
            style={styles.slider}
            minimumValue={min}
            maximumValue={max}
            step={step}
            value={parseFloat(value) || min}
            onValueChange={handleSliderChange}
            minimumTrackTintColor={theme.colors.primary}
            maximumTrackTintColor={theme.colors.border}
            thumbTintColor={theme.colors.primary}
          />
          <View style={styles.rangeLabels}>
            <Text
              style={[styles.rangeText, { color: theme.colors.textSecondary }]}
            >
              {getCurrencySymbol()}
              {min}
            </Text>
            <Text
              style={[styles.rangeText, { color: theme.colors.textSecondary }]}
            >
              {getCurrencySymbol()}
              {max}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  amountContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  currency: {
    fontSize: 32,
    fontWeight: "bold",
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 32,
    fontWeight: "bold",
    padding: 12,
  },
  sliderContainer: {
    marginTop: 8,
  },
  slider: {
    width: "100%",
    height: 40,
  },
  rangeLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 8,
  },
  rangeText: {
    fontSize: 12,
  },
});

export default AmountSlider;
