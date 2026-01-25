import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Platform, SafeAreaView, ScrollView, StatusBar, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getAllCropPrices, CropPrice as ImportedCropPrice } from '../src/utils/cropPrices';
import responsive from '../src/utils/responsive';

const { wp, hp, spacing, fontSize, borderRadius, iconSize, moderateScale } = responsive;

interface CropPrice {
  crop: string;
  mspPrice: string;
  localPrice: string;
}

export default function NewMarketScreen({ navigation }: { navigation: any }) {
  const [searchText, setSearchText] = useState('');
  const [cropPrices, setCropPrices] = useState<CropPrice[]>([]);
  
  useEffect(() => {
    loadCropPrices();
  }, []);
  
  const loadCropPrices = () => {
    try {
      const allPrices = getAllCropPrices();
      
      // Convert to our display format - use all prices, not just the first 10
      const displayPrices: CropPrice[] = allPrices.map((price: ImportedCropPrice) => {
        // Extract numeric value from price string and create range
        const numericPrice = parseFloat(price.price.replace(/[₹,]/g, ''));
        const lowerRange = Math.round(numericPrice * 0.95);
        const upperRange = Math.round(numericPrice * 1.05);
        
        return {
          crop: price.crop,
          mspPrice: `₹${numericPrice.toLocaleString()} /quintal`,
          localPrice: `₹${lowerRange.toLocaleString()}-${upperRange.toLocaleString()} /quintal`
        };
      });
      
      setCropPrices(displayPrices);
    } catch (error) {
      console.error('Failed to load crop prices:', error);
      // Fallback data
      setCropPrices([
        {
          crop: 'Wheat',
          mspPrice: '₹2,125 /quintal',
          localPrice: '₹2,050-2,100 /quintal'
        },
        {
          crop: 'Rice',
          mspPrice: '₹2,183 /quintal',
          localPrice: '₹2,100-2,150 /quintal'
        },
        {
          crop: 'Cotton',
          mspPrice: '₹6,620 /quintal',
          localPrice: '₹6,500-6,600 /quintal'
        }
      ]);
    }
  };

  const Header = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>
      
      <ModernText variant="h3" style={styles.headerTitle}>
        Market Prices
      </ModernText>
      
      <TouchableOpacity 
        style={styles.profileButton}
        onPress={() => navigation.navigate('Profile')}
      >
        <Ionicons name="person" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>
    </View>
  );

  const SearchBar = () => (
    <View style={styles.searchContainer}>
      <Ionicons name="search" size={20} color={newTheme.colors.textMuted} style={styles.searchIcon} />
      <TextInput
        style={styles.searchInput}
        placeholder="Search for more crop prices..."
        placeholderTextColor={newTheme.colors.textMuted}
        value={searchText}
        onChangeText={setSearchText}
        blurOnSubmit={false}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        enablesReturnKeyAutomatically={false}
      />
      {searchText ? (
        <TouchableOpacity onPress={() => setSearchText('')}>
          <Ionicons name="close-circle" size={20} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
      ) : null}
    </View>
  );

  const filteredCrops = cropPrices.filter(crop => 
    crop.crop.toLowerCase().includes(searchText.toLowerCase())
  );
  
  // Show only 5 items if no search query, otherwise show all filtered items
  const displayedCrops = searchText === '' ? filteredCrops.slice(0, 5) : filteredCrops;

  const MSPPricesSection = () => (
    <View style={styles.section}>
      <ModernText variant="h4" style={styles.sectionTitle}>
        MSP Prices
      </ModernText>
      
      {displayedCrops.map((crop, index) => (
        <View key={index} style={styles.priceRow}>
          <ModernText variant="body" style={styles.cropName}>
            {crop.crop}
          </ModernText>
          <ModernText variant="body" style={styles.price}>
            {crop.mspPrice}
          </ModernText>
        </View>
      ))}
      
      {searchText === '' && filteredCrops.length > 5 && (
        <ModernText variant="caption" style={styles.searchHint}>
          Showing only 5 prices. Search above to see more ({filteredCrops.length - 5} more available).
        </ModernText>
      )}
    </View>
  );

  const LocalMandiPricesSection = () => (
    <View style={styles.section}>
      <ModernText variant="h4" style={styles.sectionTitle}>
        Local Mandi Prices
      </ModernText>
      
      {displayedCrops.map((crop, index) => (
        <View key={index} style={styles.priceRow}>
          <ModernText variant="body" style={styles.cropName}>
            {crop.crop}
          </ModernText>
          <ModernText variant="body" style={styles.price}>
            {crop.localPrice}
          </ModernText>
        </View>
      ))}
      
      {searchText === '' && filteredCrops.length > 5 && (
        <ModernText variant="caption" style={styles.searchHint}>
          Showing only 5 prices. Search above to see more ({filteredCrops.length - 5} more available).
        </ModernText>
      )}
    </View>
  );

  const DisclaimerSection = () => (
    <View style={styles.disclaimer}>
      <ModernText variant="body" style={styles.disclaimerTitle}>
        Disclaimer:
      </ModernText>
      <ModernText variant="body" style={styles.disclaimerText}>
        Prices are indicative and may vary. Please verify with your local mandi before selling.
      </ModernText>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0 }]}> 
      <Header />
      
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="none"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <SearchBar />
        <MSPPricesSection />
        <LocalMandiPricesSection />
        <DisclaimerSection />
      </ScrollView>

      <FloatingChatbotButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: newTheme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: spacing.lg,
  },
  profileButton: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: newTheme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginTop: spacing.xl,
    marginBottom: spacing.xxl,
  },
  searchIcon: {
    marginRight: spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: fontSize.md,
    color: newTheme.colors.text,
    fontFamily: newTheme.typography.primary,
  },
  section: {
    marginBottom: spacing.xxxl,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: spacing.lg,
    color: newTheme.colors.text,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: newTheme.colors.border,
  },
  cropName: {
    color: newTheme.colors.text,
    fontWeight: '500',
  },
  price: {
    color: newTheme.colors.text,
    fontWeight: '600',
  },
  searchHint: {
    color: newTheme.colors.textMuted,
    marginTop: spacing.md,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  disclaimer: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.xxl,
  },
  disclaimerTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: spacing.xs,
  },
  disclaimerText: {
    color: newTheme.colors.textMuted,
    lineHeight: fontSize.base * 1.5,
  },
});