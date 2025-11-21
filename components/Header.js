import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useTheme } from "../Contexts/ThemeContext";

const Header = ({ title, subtitle }) => {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <View style={styles.headerContainer}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.openDrawer()}
        >
          <MaterialCommunityIcons
            name="menu"
            size={26}
            color={theme.colors.headerText}
          />
        </TouchableOpacity>
        <View style={styles.content}>
          <Text style={[styles.title, { color: theme.colors.headerText }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.subtitle, { color: theme.colors.headerText }]}>
              {subtitle}
            </Text>
          )}
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    overflow: "hidden",
  },
  gradient: {
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
  },
  menuButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
    padding: 8,
  },
  content: {
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
    opacity: 0.9,
  },
});

export default Header;
