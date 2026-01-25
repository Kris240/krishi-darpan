import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { Field as StoreField, useFields } from '../src/store/useAppStore';

// Import the pest data
const pestsData = require('../pests_pesticides.json');

interface PestInfo {
  crop: string;
  pests: string[];
  pesticides: string[];
}

export default function PestManagementScreen({ navigation }: { navigation: any }) {
  const fields = useFields(); // Get real fields from store
  const [selectedField, setSelectedField] = useState<StoreField | null>(null);
  const [pestInfo, setPestInfo] = useState<PestInfo[]>([]);

  useEffect(() => {
    console.log('📋 PestManagementScreen - Fields from store:', fields);
    console.log('📋 Number of fields:', fields.length);
    loadPestData();
  }, [fields]);

  useEffect(() => {
    loadPestData();
  }, [fields]);

  const normalizeCropKey = (crop: string) => {
    // Try to match keys like 'Pearl millet' to 'Pearl_millet', ignore case
    const direct = crop;
    const lower = crop.toLowerCase();
    const underscored = crop.replace(/ /g, '_');
    const lowerUnderscored = lower.replace(/ /g, '_');
    // Try all variants
    if (pestsData[direct]) return direct;
    if (pestsData[underscored]) return underscored;
    if (pestsData[lower]) return lower;
    if (pestsData[lowerUnderscored]) return lowerUnderscored;
    // Try loose match
    const found = Object.keys(pestsData).find(
      key => key.toLowerCase().replace(/_/g, ' ') === lower.replace(/_/g, ' ')
    );
    return found || direct;
  };

  const loadPestData = () => {
    try {
      const pestInfoData: PestInfo[] = [];
      fields.forEach(field => {
        const cropKey = normalizeCropKey(field.crop);
        if (pestsData[cropKey]) {
          pestInfoData.push({
            crop: field.crop,
            pests: pestsData[cropKey].pests || [],
            pesticides: pestsData[cropKey].pesticides || [],
          });
        }
      });
      setPestInfo(pestInfoData);
    } catch (error) {
      console.error('Error loading pest data:', error);
      Alert.alert('Error', 'Failed to load pest management data');
    }
  };

  const handlePhotoUpload = () => {
    // Use push to always open the screen, avoiding stack issues
    if (navigation && typeof navigation.push === 'function') {
      navigation.push('PhotoDiagnosis');
    } else {
      navigation.navigate('PhotoDiagnosis');
    }
  };

  const handleFieldSelect = (field: StoreField) => {
    console.log('🎯 Field selected:', field);
    setSelectedField(field);
  };

  const getPestInfoForCrop = (cropName: string) => {
    return pestInfo.find(info => info.crop === cropName);
  };

  const renderFieldCard = (field: StoreField) => {
    const isSelected = selectedField?.id === field.id;
    const cropPestInfo = getPestInfoForCrop(field.crop);
    
    return (
      <TouchableOpacity
        key={field.id}
        onPress={() => handleFieldSelect(field)}
        style={[
          styles.fieldCard,
          isSelected && styles.selectedFieldCard
        ]}
      >
        <View style={styles.fieldHeader}>
          <View>
            <ModernText variant="body" weight="bold">
              {field.name}
            </ModernText>
            <ModernText variant="caption" color="secondary">
              {field.crop} • {field.area}
            </ModernText>
          </View>
          <View style={[
            styles.statusDot,
            { backgroundColor: field.status === 'active' ? '#4CAF50' : '#FF9800' }
          ]} />
        </View>
        
        {cropPestInfo && (
          <View style={styles.pestPreview}>
            <ModernText variant="caption" color="muted">
              Common Pests: {cropPestInfo.pests.length}
            </ModernText>
          </View>
        )}
      </TouchableOpacity>
    );
  };

  const renderPestDetails = () => {
    if (!selectedField) {
      return (
        <ModernCard style={styles.instructionCard}>
          <ModernText variant="body" color="muted" style={{ textAlign: 'center' }}>
            Select a field above to view pest management recommendations
          </ModernText>
        </ModernCard>
      );
    }

    const cropPestInfo = getPestInfoForCrop(selectedField.crop);
    
    if (!cropPestInfo) {
      return (
        <ModernCard style={styles.instructionCard}>
          <ModernText variant="body" color="muted" style={{ textAlign: 'center' }}>
            No pest data available for {selectedField.crop}
          </ModernText>
        </ModernCard>
      );
    }

    return (
      <View>
        <ModernCard style={styles.pestCard}>
          <View style={styles.pestHeader}>
            <Ionicons name="bug-outline" size={24} color={newTheme.colors.danger} />
            <ModernText variant="h3" weight="bold" style={{ marginLeft: 8 }}>
              Common Pests - {selectedField.crop}
            </ModernText>
          </View>
          
          <View style={styles.pestList}>
            {cropPestInfo.pests.map((pest, index) => (
              <View key={index} style={styles.pestItem}>
                <View style={styles.pestBullet} />
                <ModernText variant="body" style={{ flex: 1 }}>
                  {pest}
                </ModernText>
              </View>
            ))}
          </View>
        </ModernCard>

        <ModernCard style={styles.pesticidesCard}>
          <View style={styles.pesticideHeader}>
            <Ionicons name="medical-outline" size={24} color={newTheme.colors.success} />
            <ModernText variant="h3" weight="bold" style={{ marginLeft: 8 }}>
              Recommended Pesticides
            </ModernText>
          </View>
          
          <View style={styles.pesticideList}>
            {cropPestInfo.pesticides.map((pesticide, index) => (
              <View key={index} style={styles.pesticideItem}>
                <View style={styles.pesticideBullet} />
                <ModernText variant="body" style={{ flex: 1 }}>
                  {pesticide}
                </ModernText>
              </View>
            ))}
          </View>
        </ModernCard>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0 }]}> 
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h2" weight="bold">
          Pest Management
        </ModernText>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Photo Upload Section */}
        <ModernCard style={styles.photoCard}>
          <View style={styles.photoHeader}>
            <Ionicons name="camera-outline" size={24} color={newTheme.colors.primary} />
            <ModernText variant="h3" weight="bold" style={{ marginLeft: 8 }}>
              Plant Photo Diagnosis
            </ModernText>
          </View>
          <ModernText variant="body" color="secondary" style={{ marginBottom: 16 }}>
            Take a photo of your plant to get AI-powered pest diagnosis and treatment recommendations.
          </ModernText>
          <TouchableOpacity 
            style={styles.photoButton}
            onPress={handlePhotoUpload}
          >
            <Ionicons name="camera" size={20} color="white" style={{ marginRight: 8 }} />
            <ModernText variant="body" weight="medium" style={{ color: 'white' }}>
              Upload Plant Photo
            </ModernText>
          </TouchableOpacity>
        </ModernCard>

        {/* Field Selection Section */}
        <View style={styles.sectionHeader}>
          <ModernText variant="h3" weight="bold">
            Your Fields
          </ModernText>
          <ModernText variant="caption" color="secondary">
            Select a field to view pest recommendations
          </ModernText>
        </View>

        <View style={styles.fieldsContainer}>
          {fields.length === 0 ? (
            <ModernCard style={styles.emptyCard}>
              <View style={styles.emptyContainer}>
                <Ionicons name="leaf-outline" size={64} color={newTheme.colors.textMuted} />
                <ModernText variant="body" style={styles.emptyText}>
                  No fields found. Add a field first to see pest management recommendations.
                </ModernText>
                <TouchableOpacity 
                  style={styles.addFieldButton}
                  onPress={() => navigation.navigate('AddFieldDetails')}
                >
                  <Ionicons name="add" size={20} color="white" />
                  <ModernText style={styles.addFieldText}>Add Field</ModernText>
                </TouchableOpacity>
              </View>
            </ModernCard>
          ) : (
            fields.map(field => renderFieldCard(field))
          )}
        </View>

        {/* Pest Details Section */}
        <View style={styles.sectionHeader}>
          <ModernText variant="h3" weight="bold">
            Pest Information
          </ModernText>
        </View>

        {renderPestDetails()}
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
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  photoCard: {
    marginBottom: 24,
  },
  photoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  photoButton: {
    backgroundColor: newTheme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  fieldsContainer: {
    marginBottom: 24,
  },
  fieldCard: {
    backgroundColor: newTheme.colors.surface,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedFieldCard: {
    borderColor: newTheme.colors.primary,
    backgroundColor: newTheme.colors.primaryLight + '20',
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pestPreview: {
    marginTop: 4,
  },
  instructionCard: {
    padding: 32,
  },
  pestCard: {
    marginBottom: 16,
  },
  pestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pestList: {
    marginLeft: 8,
  },
  pestItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  pestBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.danger,
    marginTop: 6,
    marginRight: 12,
  },
  pesticidesCard: {
    marginBottom: 16,
  },
  pesticideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  pesticideList: {
    marginLeft: 8,
  },
  pesticideItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  pesticideBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: newTheme.colors.success,
    marginTop: 6,
    marginRight: 12,
  },
  emptyCard: {
    marginBottom: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
    color: newTheme.colors.textMuted,
    lineHeight: 22,
  },
  addFieldButton: {
    backgroundColor: newTheme.colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  addFieldText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: '600',
  },
});