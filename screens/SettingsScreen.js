import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Header from '../components/Header';

const SettingsScreen = ({ clearAllTransactions, transactions, getSummary }) => {
  const summary = getSummary();

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to delete all transactions? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete All',
          style: 'destructive',
          onPress: () => {
            clearAllTransactions();
            Alert.alert('Success', 'All transactions have been deleted.');
          },
        },
      ]
    );
  };

  const SettingItem = ({ icon, title, subtitle, onPress, color = '#6200ee', showArrow = true }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>
      <View style={styles.settingInfo}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {showArrow && (
        <MaterialCommunityIcons name="chevron-right" size={24} color="#ccc" />
      )}
    </TouchableOpacity>
  );

  const StatCard = ({ icon, label, value, color }) => (
    <View style={styles.statCard}>
      <MaterialCommunityIcons name={icon} size={32} color={color} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="Settings" subtitle="Manage your preferences" />
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Statistics Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Statistics</Text>
          <View style={styles.statsContainer}>
            <StatCard
              icon="format-list-bulleted"
              label="Total Transactions"
              value={transactions.length}
              color="#6200ee"
            />
            <StatCard
              icon="wallet"
              label="Current Balance"
              value={`$${summary.balance.toFixed(2)}`}
              color={summary.balance >= 0 ? '#4caf50' : '#f44336'}
            />
          </View>
        </View>

        {/* App Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Information</Text>
          <View style={styles.card}>
            <SettingItem
              icon="information"
              title="About"
              subtitle="Money Tracker v1.0.0"
              onPress={() => Alert.alert('About', 'Money Tracker - A simple and elegant money management app')}
            />
            <SettingItem
              icon="help-circle"
              title="Help & Support"
              subtitle="Get help using the app"
              onPress={() => Alert.alert('Help', 'Long press on any transaction to delete it. Switch between Income and Expense tabs to track your finances.')}
            />
            <SettingItem
              icon="star"
              title="Rate App"
              subtitle="Share your feedback"
              onPress={() => Alert.alert('Thank You!', 'Thanks for using Money Tracker!')}
            />
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <View style={styles.card}>
            <SettingItem
              icon="tag-multiple"
              title="Manage Categories"
              subtitle="Customize income and expense categories"
              onPress={() => Alert.alert('Coming Soon', 'Category management will be available in the next update')}
              color="#ff9800"
            />
            <SettingItem
              icon="palette"
              title="Category Colors"
              subtitle="Personalize category colors"
              onPress={() => Alert.alert('Coming Soon', 'Color customization will be available soon')}
              color="#ff9800"
            />
          </View>
        </View>

        {/* Data Management Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Management</Text>
          <View style={styles.card}>
            <SettingItem
              icon="export"
              title="Export Data"
              subtitle="Download your transaction history"
              onPress={() => Alert.alert('Coming Soon', 'Data export feature coming soon')}
              color="#2196f3"
            />
            <SettingItem
              icon="import"
              title="Import Data"
              subtitle="Restore from backup"
              onPress={() => Alert.alert('Coming Soon', 'Data import feature coming soon')}
              color="#2196f3"
            />
            <SettingItem
              icon="delete-forever"
              title="Clear All Data"
              subtitle="Delete all transactions"
              onPress={handleClearData}
              color="#f44336"
            />
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ❤️ for better money management</Text>
          <Text style={styles.footerSubtext}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#999',
  },
  footer: {
    alignItems: 'center',
    padding: 32,
  },
  footerText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#999',
  },
});

export default SettingsScreen;

