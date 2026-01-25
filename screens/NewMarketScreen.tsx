import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { getAllCropPrices, CropPrice as ImportedCropPrice } from '../src/utils/cropPrices';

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
      
      // Convert to our display format
      const displayPrices: CropPrice[] = allPrices.slice(0, 10).map((price: ImportedCropPrice) => {
        // Extract numeric value from price string and create range
        const numericPrice = parseFloat(price.price.replace(/[₹,]/g, ''));
        const lowerRange = Math.round(numericPrice * 0.95);
        const upperRange = Math.round(numericPrice * 1.05);
        
        return {
          crop: price.crop,
          mspPrice: `₹${price.price}/${price.unit}`,
          localPrice: `₹${lowerRange.toLocaleString()}-₹${upperRange.toLocaleString()}/${price.unit}`
        };
      });
      
      setCropPrices(displayPrices);
    } catch (error) {
      console.error('Failed to load crop prices:', error);
      // Fallback data
      setCropPrices([
        {
          crop: 'Wheat',
          mspPrice: '₹2,125/quintal',
          localPrice: '₹2,050-₹2,100/quintal'
        },
        {
          crop: 'Rice',
          mspPrice: '₹2,183/quintal',
          localPrice: '₹2,100-₹2,150/quintal'
        },
        {
          crop: 'Cotton',
          mspPrice: '₹6,620/quintal',
          localPrice: '₹6,500-₹6,600/quintal'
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
        placeholder="Search for crops"
        placeholderTextColor={newTheme.colors.textMuted}
        value={searchText}
        onChangeText={setSearchText}
      />
    </View>
  );

  const filteredCrops = cropPrices.filter(crop => 
    crop.crop.toLowerCase().includes(searchText.toLowerCase())
  );

  const MSPPricesSection = () => (
    <View style={styles.section}>
      <ModernText variant="h4" style={styles.sectionTitle}>
        MSP Prices
      </ModernText>
      
      {filteredCrops.map((crop, index) => (
        <View key={index} style={styles.priceRow}>
          <ModernText variant="body" style={styles.cropName}>
            {crop.crop}
          </ModernText>
          <ModernText variant="body" style={styles.price}>
            {crop.mspPrice}
          </ModernText>
        </View>
      ))}
    </View>
  );

  const LocalMandiPricesSection = () => (
    <View style={styles.section}>
      <ModernText variant="h4" style={styles.sectionTitle}>
        Local Mandi Prices
      </ModernText>
      
      {filteredCrops.map((crop, index) => (
        <View key={index} style={styles.priceRow}>
          <ModernText variant="body" style={styles.cropName}>
            {crop.crop}
          </ModernText>
          <ModernText variant="body" style={styles.price}>
            {crop.localPrice}
          </ModernText>
        </View>
      ))}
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
    <SafeAreaView style={styles.container}>
      <Header />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <SearchBar />
        <MSPPricesSection />
        <LocalMandiPricesSection />
        <DisclaimerSection />
      </ScrollView>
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: 16,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: newTheme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginTop: 20,
    marginBottom: 24,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.text,
    fontFamily: newTheme.typography.primary,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
    color: newTheme.colors.text,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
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
  disclaimer: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  disclaimerTitle: {
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  disclaimerText: {
    color: newTheme.colors.textMuted,
    lineHeight: 20,
  },
});