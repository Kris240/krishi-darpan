import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Card } from '../../components';
import { marketData } from '../../mock';
import { theme } from '@/constants/theme';

interface MarketPricesScreenProps {
  navigation: any;
}

export const MarketPricesScreen: React.FC<MarketPricesScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'msp' | 'mandi'>('msp');

  const filteredMSPPrices = marketData.mspPrices.filter(item =>
    item.crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMandiPrices = marketData.mandiPrices.filter(item =>
    item.crop.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderPriceTable = (data: any[], type: 'msp' | 'mandi') => (
    <View style={styles.tableContainer}>
      <View style={styles.tableHeader}>
        <Text style={[styles.tableHeaderText, { flex: 2 }]}>Crop</Text>
        {type === 'msp' ? (
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Variety</Text>
        ) : (
          <Text style={[styles.tableHeaderText, { flex: 2 }]}>Market</Text>
        )}
        <Text style={[styles.tableHeaderText, { flex: 1.5 }]}>Price (₹)</Text>
        {type === 'mandi' && (
          <Text style={[styles.tableHeaderText, { flex: 1 }]}>Change</Text>
        )}
      </View>
      
      {data.map((item, index) => (
        <View key={index} style={styles.tableRow}>
          <Text style={[styles.tableCellText, { flex: 2 }]}>{item.crop}</Text>
          <Text style={[styles.tableCellText, { flex: 2 }]}>
            {type === 'msp' ? item.variety : item.market}
          </Text>
          <Text style={[styles.tableCellText, styles.priceText, { flex: 1.5 }]}>
            {item.price.toLocaleString()}
          </Text>
          {type === 'mandi' && (
            <Text style={[
              styles.tableCellText, 
              styles.changeText,
              { flex: 1, color: theme.colors.success }
            ]}>
              {item.change}
            </Text>
          )}
        </View>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Market Prices</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.content}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color={theme.colors.mediumGray} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search crops..."
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'msp' && styles.activeTab]}
            onPress={() => setActiveTab('msp')}
          >
            <Text style={[styles.tabText, activeTab === 'msp' && styles.activeTabText]}>
              MSP Prices
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'mandi' && styles.activeTab]}
            onPress={() => setActiveTab('mandi')}
          >
            <Text style={[styles.tabText, activeTab === 'mandi' && styles.activeTabText]}>
              Local Mandi
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContent}>
          <Card style={styles.pricesCard}>
            {activeTab === 'msp' ? (
              <>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>Minimum Support Prices</Text>
                  <Text style={styles.cardSubtitle}>Kharif Season 2024-25</Text>
                </View>
                {renderPriceTable(filteredMSPPrices, 'msp')}
              </>
            ) : (
              <>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>Local Mandi Prices</Text>
                  <Text style={styles.cardSubtitle}>Today's rates in Punjab</Text>
                </View>
                {renderPriceTable(filteredMandiPrices, 'mandi')}
              </>
            )}
          </Card>

          {/* Disclaimer */}
          <Card style={styles.disclaimerCard}>
            <View style={styles.disclaimerHeader}>
              <Ionicons name="information-circle-outline" size={24} color={theme.colors.primary} />
              <Text style={styles.disclaimerTitle}>Important Note</Text>
            </View>
            <Text style={styles.disclaimerText}>{marketData.disclaimer}</Text>
          </Card>

          {/* Quick Actions */}
          <Card style={styles.actionsCard}>
            <Text style={styles.actionsTitle}>Quick Actions</Text>
            <TouchableOpacity style={styles.actionItem}>
              <Ionicons name="call-outline" size={24} color={theme.colors.primary} />
              <View style={styles.actionContent}>
                <Text style={styles.actionText}>Contact Local Mandi</Text>
                <Text style={styles.actionDescription}>Get real-time price updates</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionItem}>
              <Ionicons name="notifications-outline" size={24} color={theme.colors.primary} />
              <View style={styles.actionContent}>
                <Text style={styles.actionText}>Price Alerts</Text>
                <Text style={styles.actionDescription}>Get notified of price changes</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
            </TouchableOpacity>
          </Card>

          <View style={styles.bottomSpace} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.white,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.divider,
  },
  searchInput: {
    flex: 1,
    marginLeft: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.darkText,
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.white,
    marginHorizontal: theme.spacing.lg,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    marginBottom: theme.spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    borderRadius: theme.radii.md,
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.mediumGray,
  },
  activeTabText: {
    color: theme.colors.white,
    fontWeight: '600',
  },
  scrollContent: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  pricesCard: {
    marginBottom: theme.spacing.lg,
  },
  cardHeader: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.xs,
  },
  cardSubtitle: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  tableContainer: {
    backgroundColor: theme.colors.white,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    backgroundColor: theme.colors.lightGray,
    borderRadius: theme.radii.sm,
    marginBottom: theme.spacing.sm,
  },
  tableHeaderText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '600',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  tableCellText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  priceText: {
    fontWeight: '600',
    color: theme.colors.darkText,
  },
  changeText: {
    fontWeight: '600',
  },
  disclaimerCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  disclaimerTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginLeft: theme.spacing.md,
  },
  disclaimerText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
  },
  actionsCard: {
    marginBottom: theme.spacing.lg,
  },
  actionsTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.lg,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  actionContent: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  actionText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    marginBottom: theme.spacing.xs,
  },
  actionDescription: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
