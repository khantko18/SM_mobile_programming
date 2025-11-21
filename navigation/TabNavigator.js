import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import AddScreen from "../screens/AddScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const Tab = createBottomTabNavigator();

const TabNavigator = ({
  transactions,
  categories,
  addTransaction,
  deleteTransaction,
  getSummary,
  getTransactionsByCategory,
}) => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textLight,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          height: 90,
          paddingBottom: 12,
          paddingTop: 10,
          elevation: 8,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontWeight: "600",
          marginTop: 5,
          marginBottom: 10,
        },
        tabBarIconStyle: {
          marginTop: 10,
          marginBottom: 0,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        options={{
          tabBarLabel: t("home"),
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home" size={28} color={color} />
          ),
        }}
      >
        {(props) => (
          <HomeScreen
            {...props}
            transactions={transactions}
            getSummary={getSummary}
            deleteTransaction={deleteTransaction}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Add"
        options={{
          tabBarLabel: t("add"),
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons
              name="plus-circle"
              size={28}
              color={color}
            />
          ),
        }}
      >
        {(props) => (
          <AddScreen
            {...props}
            categories={categories}
            addTransaction={addTransaction}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Analytics"
        options={{
          tabBarLabel: t("analytics"),
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="chart-box" size={28} color={color} />
          ),
        }}
      >
        {(props) => (
          <AnalyticsScreen
            {...props}
            getTransactionsByCategory={getTransactionsByCategory}
            getSummary={getSummary}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default TabNavigator;
