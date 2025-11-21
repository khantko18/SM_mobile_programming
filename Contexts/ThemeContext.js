import React, { createContext, useState, useContext } from "react";

const ThemeContext = createContext();

export const lightTheme = {
  type: "light",
  colors: {
    primary: "#6200ee",
    primaryLight: "#9c27b0",
    background: "#f5f5f5",
    surface: "#ffffff",
    card: "#ffffff",
    text: "#000000",
    textSecondary: "#666666",
    textLight: "#999999",
    border: "#e0e0e0",
    income: "#4caf50",
    expense: "#f44336",
    shadow: "#000000",
    headerText: "#ffffff",
    drawerBackground: "#f5f5f5",
  },
};

export const darkTheme = {
  type: "dark",
  colors: {
    primary: "#bb86fc",
    primaryLight: "#cf6679",
    background: "#121212",
    surface: "#1e1e1e",
    card: "#2c2c2c",
    text: "#ffffff",
    textSecondary: "#b0b0b0",
    textLight: "#808080",
    border: "#3a3a3a",
    income: "#66bb6a",
    expense: "#ef5350",
    shadow: "#000000",
    headerText: "#ffffff",
    drawerBackground: "#1e1e1e",
  },
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
};
