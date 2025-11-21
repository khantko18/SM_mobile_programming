import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../Contexts/ThemeContext";
import { useLanguage } from "../Contexts/LanguageContext";

const DrawerContent = ({
  navigation,
  transactions,
  getSummary,
  clearAllTransactions,
}) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const {
    language,
    changeLanguage,
    currency,
    changeCurrency,
    formatCurrency,
    t,
  } = useLanguage();

  const summary = getSummary();

  const handleClearData = () => {
    Alert.alert(t("clearDataTitle"), t("clearDataMessage"), [
      { text: t("cancel"), style: "cancel" },
      {
        text: t("deleteAll"),
        style: "destructive",
        onPress: () => {
          clearAllTransactions();
          Alert.alert(t("success"), t("allDeleted"));
        },
      },
    ]);
  };

  const SettingItem = ({
    icon,
    title,
    subtitle,
    onPress,
    color,
    rightComponent,
  }) => (
    <TouchableOpacity
      style={[styles.settingItem, { backgroundColor: theme.colors.surface }]}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <View style={styles.settingInfo}>
        <Text style={[styles.settingTitle, { color: theme.colors.text }]}>
          {title}
        </Text>
        {subtitle && (
          <Text
            style={[styles.settingSubtitle, { color: theme.colors.textLight }]}
          >
            {subtitle}
          </Text>
        )}
      </View>
      {rightComponent ||
        (onPress && (
          <MaterialCommunityIcons
            name="chevron-right"
            size={24}
            color={theme.colors.textLight}
          />
        ))}
    </TouchableOpacity>
  );

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.drawerBackground },
      ]}
    >
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryLight]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <MaterialCommunityIcons name="wallet" size={48} color="#fff" />
        <Text style={styles.headerTitle}>{t("moneyTracker")}</Text>
        <Text style={styles.headerSubtitle}>{t("settingsPreferences")}</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Statistics */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("statistics")}
          </Text>
          <View style={styles.statsRow}>
            <View
              style={[
                styles.statCard,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <MaterialCommunityIcons
                name="format-list-bulleted"
                size={28}
                color={theme.colors.primary}
              />
              <Text style={[styles.statValue, { color: theme.colors.text }]}>
                {transactions.length}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {t("totalTransactions")}
              </Text>
            </View>
            <View
              style={[
                styles.statCard,
                { backgroundColor: theme.colors.surface },
              ]}
            >
              <MaterialCommunityIcons
                name="wallet"
                size={28}
                color={
                  summary.balance >= 0
                    ? theme.colors.income
                    : theme.colors.expense
                }
              />
              <Text
                style={[
                  styles.statValue,
                  {
                    color:
                      summary.balance >= 0
                        ? theme.colors.income
                        : theme.colors.expense,
                  },
                ]}
              >
                {formatCurrency(summary.balance)}
              </Text>
              <Text
                style={[
                  styles.statLabel,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {t("currentBalance")}
              </Text>
            </View>
          </View>
        </View>

        {/* Theme Setting */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("appearance")}
          </Text>
          <SettingItem
            icon={isDark ? "weather-night" : "white-balance-sunny"}
            title={t("theme")}
            subtitle={isDark ? t("darkMode") : t("lightMode")}
            color="#ff9800"
            rightComponent={
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: "#767577", true: theme.colors.primary }}
                thumbColor={isDark ? theme.colors.primaryLight : "#f4f3f4"}
              />
            }
          />
        </View>

        {/* Language Setting */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("language")}
          </Text>

          {/* English */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  language === "en"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              language === "en" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeLanguage("en")}
          >
            <MaterialCommunityIcons
              name="translate"
              size={24}
              color={
                language === "en"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    language === "en"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                language === "en" && styles.languageTextActive,
              ]}
            >
              English
            </Text>
            {language === "en" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>

          {/* Korean */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  language === "ko"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              language === "ko" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeLanguage("ko")}
          >
            <MaterialCommunityIcons
              name="translate"
              size={24}
              color={
                language === "ko"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    language === "ko"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                language === "ko" && styles.languageTextActive,
              ]}
            >
              한국어 (Korean)
            </Text>
            {language === "ko" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>

          {/* Myanmar */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  language === "mm"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              language === "mm" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeLanguage("mm")}
          >
            <MaterialCommunityIcons
              name="translate"
              size={24}
              color={
                language === "mm"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    language === "mm"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                language === "mm" && styles.languageTextActive,
              ]}
            >
              မြန်မာ (Myanmar)
            </Text>
            {language === "mm" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>
        </View>

        {/* Currency Selection */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("currency")}
          </Text>

          {/* USD */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  currency === "USD"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              currency === "USD" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeCurrency("USD")}
          >
            <MaterialCommunityIcons
              name="currency-usd"
              size={24}
              color={
                currency === "USD"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    currency === "USD"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                currency === "USD" && styles.languageTextActive,
              ]}
            >
              US Dollar (USD)
            </Text>
            {currency === "USD" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>

          {/* KRW */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  currency === "KRW"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              currency === "KRW" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeCurrency("KRW")}
          >
            <MaterialCommunityIcons
              name="currency-krw"
              size={24}
              color={
                currency === "KRW"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    currency === "KRW"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                currency === "KRW" && styles.languageTextActive,
              ]}
            >
              Korean Won (KRW)
            </Text>
            {currency === "KRW" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>

          {/* MMK */}
          <TouchableOpacity
            style={[
              styles.languageButton,
              {
                backgroundColor: theme.colors.surface,
                borderColor:
                  currency === "MMK"
                    ? theme.colors.primary
                    : theme.colors.border,
              },
              currency === "MMK" && {
                backgroundColor: theme.colors.primary + "20",
              },
            ]}
            onPress={() => changeCurrency("MMK")}
          >
            <MaterialCommunityIcons
              name="cash"
              size={24}
              color={
                currency === "MMK"
                  ? theme.colors.primary
                  : theme.colors.textSecondary
              }
            />
            <Text
              style={[
                styles.languageText,
                {
                  color:
                    currency === "MMK"
                      ? theme.colors.primary
                      : theme.colors.textSecondary,
                },
                currency === "MMK" && styles.languageTextActive,
              ]}
            >
              Myanmar Kyat (MMK)
            </Text>
            {currency === "MMK" && (
              <MaterialCommunityIcons
                name="check-circle"
                size={20}
                color={theme.colors.primary}
              />
            )}
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("appInformation")}
          </Text>
          <SettingItem
            icon="information"
            title={t("about")}
            subtitle={t("moneyTrackerVersion")}
            color={theme.colors.primary}
            onPress={() => Alert.alert(t("about"), t("aboutMessage"))}
          />
          <SettingItem
            icon="help-circle"
            title={t("helpSupport")}
            subtitle={t("getHelp")}
            color={theme.colors.primary}
            onPress={() => Alert.alert(t("helpSupport"), t("helpMessage"))}
          />
        </View>

        {/* Data Management */}
        <View style={styles.section}>
          <Text
            style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}
          >
            {t("dataManagement")}
          </Text>
          <SettingItem
            icon="delete-forever"
            title={t("clearAllData")}
            subtitle={t("deleteAllTransactions")}
            color="#f44336"
            onPress={handleClearData}
          />
        </View>
      </ScrollView>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
          },
        ]}
      >
        <Text
          style={[styles.footerText, { color: theme.colors.textSecondary }]}
        >
          {t("madeWithLove")}
        </Text>
        <Text style={[styles.footerSubtext, { color: theme.colors.textLight }]}>
          {t("version")}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#fff",
    opacity: 0.9,
    marginTop: 4,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 12,
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    marginTop: 4,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
  },
  languageButton: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
  },
  languageText: {
    fontSize: 16,
    marginLeft: 12,
    flex: 1,
  },
  languageTextActive: {
    fontWeight: "bold",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 11,
  },
});

export default DrawerContent;
