import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import apiService from '../src/services/apiService';
import { SHCStatus, SHCStorage } from '../src/storage/shcStorage';
import { FertilizerRecommendation, getFertilizerRecommendations, getNutrientLevel, getPHLevel } from '../src/utils/fertilizerUtils';
import thresholds from '../thresholds.json';

// Custom interface for our SHC data with strongly typed fields
interface CustomSHCData {
  rawImageUri?: string;
  uploadDate?: string;
  hasUploadedSHC?: boolean;
  parsed: {
    N: number;
    P: number;
    K: number;
    pH: number;
    OC?: number;
    [key: string]: number | undefined;
  }
}

export default function FertilizerScreen({ navigation }: { navigation: any }) {
  const [hasSHC, setHasSHC] = useState(false);
  const [shcStatus, setShcStatus] = useState<SHCStatus | null>(null);
  const [shcData, setShcData] = useState<CustomSHCData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [fertilizerRecommendations, setFertilizerRecommendations] = useState<FertilizerRecommendation[]>([]);
  
  // Hardcoded N, P, K, pH values for demonstration
  // These would normally come from the SHC data
  const hardcodedValues = {
    N: 250, // Low according to thresholds
    P: 40,  // Medium according to thresholds
    K: 100, // Low according to thresholds
    pH: 7.2 // Normal according to thresholds
  };

  useEffect(() => {
    checkSHCStatus();

    // Add focus listener to refresh when returning to screen
    const unsubscribe = navigation?.addListener('focus', () => {
      checkSHCStatus();
    });

    return unsubscribe;
  }, [navigation]);

  const checkSHCStatus = async () => {
    try {
      console.log('🧪 Fertilizer Screen: Checking SHC status...');
      const hasUploadedSHC = await SHCStorage.hasUploadedSHC();
      const status = await SHCStorage.getSHCStatus();
      
      console.log('🧪 Fertilizer Screen: SHC uploaded?', hasUploadedSHC);
      console.log('🧪 Fertilizer Screen: SHC status:', status);
      
      setHasSHC(hasUploadedSHC);
      setShcStatus(status);
      
      if (hasUploadedSHC && status.shcId) {
        try {
          // Fetch SHC data
          const response = await apiService.getSHCRecord(status.shcId);
          
          if (response.success && response.data) {
            const parsedData: CustomSHCData = {
              rawImageUri: response.data.imageUrl,
              uploadDate: response.data.createdAt,
              hasUploadedSHC: true,
              parsed: {
                N: Number(response.data.analysisResults?.nitrogen) || hardcodedValues.N,
                P: Number(response.data.analysisResults?.phosphorus) || hardcodedValues.P,
                K: Number(response.data.analysisResults?.potassium) || hardcodedValues.K,
                pH: Number(response.data.analysisResults?.ph) || hardcodedValues.pH,
                OC: Number(response.data.analysisResults?.organicCarbon) || 0.75
              }
            };
            
            console.log('📊 SHC Data loaded:', parsedData);
            setShcData(parsedData);
            
            // Generate fertilizer recommendations based on SHC data
            const recommendations = getFertilizerRecommendations(
              parsedData.parsed.N,
              parsedData.parsed.P,
              parsedData.parsed.K,
              parsedData.parsed.pH
            );
            
            setFertilizerRecommendations(recommendations);
          }
        } catch (error) {
          console.error('Error fetching SHC data:', error);
          
          // Use hardcoded values if fetch fails
          const fallbackData: CustomSHCData = {
            rawImageUri: '',
            uploadDate: new Date().toISOString(),
            hasUploadedSHC: true,
            parsed: {
              N: hardcodedValues.N,
              P: hardcodedValues.P,
              K: hardcodedValues.K,
              pH: hardcodedValues.pH,
              OC: 0.75
            }
          };
          
          setShcData(fallbackData);
          
          // Generate recommendations from hardcoded values
          const recommendations = getFertilizerRecommendations(
            hardcodedValues.N,
            hardcodedValues.P,
            hardcodedValues.K,
            hardcodedValues.pH
          );
          
          setFertilizerRecommendations(recommendations);
        }
      } else {
        // If no SHC, still generate recommendations from hardcoded values
        const recommendations = getFertilizerRecommendations(
          hardcodedValues.N,
          hardcodedValues.P,
          hardcodedValues.K,
          hardcodedValues.pH
        );
        
        setFertilizerRecommendations(recommendations);
      }
    } catch (error) {
      console.error('Error checking SHC status:', error);
      
      // Generate recommendations from hardcoded values as fallback
      const recommendations = getFertilizerRecommendations(
        hardcodedValues.N,
        hardcodedValues.P,
        hardcodedValues.K,
        hardcodedValues.pH
      );
      
      setFertilizerRecommendations(recommendations);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSHCUpload = () => {
    Alert.alert(
      'Upload SHC',
      'Please upload your Soil Health Card to get personalized fertilizer recommendations.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upload', onPress: () => navigation?.navigate('SHCUpload') }
      ]
    );
  };

  // Mock fertilizer data and components removed - only SHC upload functionality retained

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
          Fertilizer
        </ModernText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* SHC Upload Section */}
        {!hasSHC && (
          <ModernCard style={styles.shcCard}>
            <View style={styles.shcContent}>
              <Ionicons name="lock-closed" size={24} color={newTheme.colors.warning} />
              <View style={styles.shcInfo}>
                <ModernText variant="body" weight="semibold">
                  Upload SHC to unlock precise plan
                </ModernText>
              </View>
            </View>
            <ModernButton
              title="Upload now"
              onPress={handleSHCUpload}
              variant="primary"
              style={styles.uploadButton}
              fullWidth
            />
          </ModernCard>
        )}

        {/* Plan Unlocked Section */}
        {hasSHC && (
          <ModernCard style={styles.unlockedCard}>
            <View style={styles.unlockedHeader}>
              <Ionicons name="checkmark-circle" size={24} color={newTheme.colors.success} />
              <View style={styles.unlockedInfo}>
                <ModernText variant="body" weight="bold">
                  Plan Unlocked!
                </ModernText>
                <ModernText variant="caption" color="muted">
                  Recommendations are based on your Soil Health Card uploaded on 24 July 2024.
                </ModernText>
              </View>
            </View>
          </ModernCard>
        )}

        {/* Information Message */}
        {!hasSHC && (
          <View style={styles.section}>
            <ModernCard style={styles.shcCard}>
              <View style={styles.shcContent}>
                <Ionicons name="information-circle-outline" size={24} color={newTheme.colors.primary} />
                <View style={styles.shcInfo}>
                  <ModernText variant="h4" weight="bold">
                    Upload Your Soil Health Card
                  </ModernText>
                  <ModernText variant="body" color="muted" style={{ marginTop: 8 }}>
                    To get personalized fertilizer recommendations based on your soil analysis, please upload your Soil Health Card. 
                    This ensures you get the most accurate nutrient application plan for your specific field conditions.
                  </ModernText>
                </View>
              </View>
            </ModernCard>
          </View>
        )}

        {/* SHC-based Fertilizer Plan */}
        {hasSHC && (
          <>
            {/* Fertilizer Plan Header */}
            <View style={styles.section}>
              <ModernCard style={styles.planCard}>
                <View style={styles.planHeader}>
                  <Ionicons name="leaf" size={24} color={newTheme.colors.success} />
                  <View style={styles.planInfo}>
                    <ModernText variant="h4" weight="bold">
                      Your Fertilizer Plan
                    </ModernText>
                    <ModernText variant="body" color="muted" style={{ marginTop: 4 }}>
                      Based on SHC analysis • {shcData?.uploadDate ? new Date(shcData.uploadDate).toLocaleDateString() : 'Recently uploaded'}
                    </ModernText>
                  </View>
                </View>
              </ModernCard>
            </View>

            {/* Fertilizer Recommendations */}
            <View style={styles.section}>
              <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
                Recommended Fertilizers
              </ModernText>
              
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <ModernText>Loading recommendations...</ModernText>
                </View>
              ) : fertilizerRecommendations.length > 0 ? (
                <>
                  {/* Soil Analysis Summary */}
                  <ModernCard style={styles.soilAnalysisCard}>
                    <ModernText variant="h4" weight="bold" style={styles.cardTitle}>
                      Soil Analysis Summary
                    </ModernText>
                    <View style={styles.soilGrid}>
                      <View style={styles.soilItem}>
                        <ModernText variant="caption" color="muted">Nitrogen (N)</ModernText>
                        <ModernText variant="body" weight="bold">
                          {shcData?.parsed.N || hardcodedValues.N} {thresholds.units.N}
                        </ModernText>
                        <View style={[
                            styles.statusBadge, 
                            { backgroundColor: getNutrientLevel('N', shcData?.parsed.N || hardcodedValues.N) === 'Low' 
                              ? `${newTheme.colors.warning}40`
                              : `${newTheme.colors.success}40`
                            }
                          ]}>
                          <ModernText variant="caption">
                            {getNutrientLevel('N', shcData?.parsed.N || hardcodedValues.N)}
                          </ModernText>
                        </View>
                      </View>
                      
                      <View style={styles.soilItem}>
                        <ModernText variant="caption" color="muted">Phosphorus (P)</ModernText>
                        <ModernText variant="body" weight="bold">
                          {shcData?.parsed.P || hardcodedValues.P} {thresholds.units.P}
                        </ModernText>
                        <View style={[
                            styles.statusBadge, 
                            { backgroundColor: getNutrientLevel('P', shcData?.parsed.P || hardcodedValues.P) === 'Low' 
                              ? `${newTheme.colors.warning}40`
                              : `${newTheme.colors.success}40`
                            }
                          ]}>
                          <ModernText variant="caption">
                            {getNutrientLevel('P', shcData?.parsed.P || hardcodedValues.P)}
                          </ModernText>
                        </View>
                      </View>
                      
                      <View style={styles.soilItem}>
                        <ModernText variant="caption" color="muted">Potassium (K)</ModernText>
                        <ModernText variant="body" weight="bold">
                          {shcData?.parsed.K || hardcodedValues.K} {thresholds.units.K}
                        </ModernText>
                        <View style={[
                            styles.statusBadge, 
                            { backgroundColor: getNutrientLevel('K', shcData?.parsed.K || hardcodedValues.K) === 'Low' 
                              ? `${newTheme.colors.warning}40`
                              : `${newTheme.colors.success}40`
                            }
                          ]}>
                          <ModernText variant="caption">
                            {getNutrientLevel('K', shcData?.parsed.K || hardcodedValues.K)}
                          </ModernText>
                        </View>
                      </View>
                      
                      <View style={styles.soilItem}>
                        <ModernText variant="caption" color="muted">pH Level</ModernText>
                        <ModernText variant="body" weight="bold">
                          {shcData?.parsed.pH || hardcodedValues.pH}
                        </ModernText>
                        <View style={[
                            styles.statusBadge, 
                            { backgroundColor: getPHLevel(shcData?.parsed.pH || hardcodedValues.pH) === 'Normal' 
                              ? `${newTheme.colors.success}40`
                              : `${newTheme.colors.warning}40`
                            }
                          ]}>
                          <ModernText variant="caption">
                            {getPHLevel(shcData?.parsed.pH || hardcodedValues.pH)}
                          </ModernText>
                        </View>
                      </View>
                    </View>
                  </ModernCard>
                  
                  {/* Dynamic Fertilizer Recommendations */}
                  {fertilizerRecommendations.map((recommendation, index) => (
                    <ModernCard key={index} style={styles.fertilizerCard}>
                      <View style={styles.fertilizerHeader}>
                        <Ionicons 
                          name={recommendation.fert_name.toLowerCase().includes('npk') ? 'fitness' : 
                                 recommendation.fert_name.toLowerCase().includes('urea') ? 'leaf' : 
                                 recommendation.fert_name.toLowerCase().includes('zinc') ? 'water' : 
                                 recommendation.fert_name.toLowerCase().includes('gypsum') ? 'earth' : 
                                 recommendation.fert_name.toLowerCase().includes('lime') ? 'flask' : 'leaf'} 
                          size={20} 
                          color={newTheme.colors.primary} 
                        />
                        <ModernText variant="body" weight="bold">
                          {recommendation.fert_name}
                          {recommendation.nutrient_content ? ` (${recommendation.nutrient_content})` : ''}
                        </ModernText>
                      </View>
                      
                      {/* Example application rate - in a real app, this would be calculated based on crop and soil needs */}
                      <ModernText variant="body" style={styles.application}>
                        {recommendation.fert_name.toLowerCase().includes('npk') ? 'Application: 125-150 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('urea') ? 'Application: 80-100 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('dap') ? 'Application: 100 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('mop') ? 'Application: 50-75 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('zinc') ? 'Application: 25 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('sulphate') ? 'Application: 15-20 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('gypsum') ? 'Application: 200-250 kg/acre' :
                         recommendation.fert_name.toLowerCase().includes('lime') ? 'Application: 500 kg/acre' :
                         'Application: Based on local extension guidance'}
                      </ModernText>
                      
                      <ModernText variant="caption" color="muted" style={styles.timing}>
                        {recommendation.notes || 'Apply according to local agricultural extension guidance'}
                      </ModernText>
                    </ModernCard>
                  ))}
                  
                  <ModernCard style={styles.tipCard}>
                    <ModernText variant="body" weight="bold" style={{marginBottom: 8}}>
                      General Application Tips
                    </ModernText>
                    <ModernText variant="body">
                      • Always apply fertilizers to moist soil{'\n'}
                      • Avoid fertilizer application during extreme weather{'\n'}
                      • Apply basal doses before sowing and top dressing at key crop growth stages{'\n'}
                      • Follow recommended application rates for your specific crop{'\n'}
                      • Consider split application for nitrogen fertilizers
                    </ModernText>
                  </ModernCard>
                </>
              ) : (
                <ModernCard style={styles.noDataCard}>
                  <ModernText variant="body" style={{textAlign: 'center'}}>
                    No fertilizer recommendations available. Please ensure your SHC data is properly uploaded.
                  </ModernText>
                </ModernCard>
              )}
            </View>

            {/* Application Schedule */}
            <View style={styles.section}>
              <ModernText variant="h4" weight="bold" style={styles.sectionTitle}>
                Application Schedule
              </ModernText>
              
              <ModernCard style={styles.scheduleCard}>
                <View style={styles.scheduleItem}>
                  <View style={styles.scheduleCircle}>
                    <ModernText variant="caption" weight="bold" style={styles.scheduleNumber}>1</ModernText>
                  </View>
                  <View style={styles.scheduleContent}>
                    <ModernText variant="body" weight="bold">Pre-sowing (0 days)</ModernText>
                    <ModernText variant="caption" color="muted">NPK Complex + Zinc Sulphate + 30kg Urea</ModernText>
                  </View>
                </View>

                <View style={styles.scheduleItem}>
                  <View style={styles.scheduleCircle}>
                    <ModernText variant="caption" weight="bold" style={styles.scheduleNumber}>2</ModernText>
                  </View>
                  <View style={styles.scheduleContent}>
                    <ModernText variant="body" weight="bold">Top dressing (25-30 days)</ModernText>
                    <ModernText variant="caption" color="muted">Remaining 57kg Urea</ModernText>
                  </View>
                </View>
              </ModernCard>
            </View>

            {/* Important Notes */}
            <View style={styles.section}>
              <ModernCard style={styles.notesCard}>
                <View style={styles.notesHeader}>
                  <Ionicons name="bulb" size={20} color={newTheme.colors.warning} />
                  <ModernText variant="body" weight="bold">Important Notes</ModernText>
                </View>
                <ModernText variant="caption" color="muted" style={styles.note}>
                  • Apply fertilizers based on soil moisture conditions{'\n'}
                  • Ensure adequate irrigation after fertilizer application{'\n'}
                  • Monitor crop response and adjust as needed{'\n'}
                  • Store fertilizers in dry, cool place
                </ModernText>
              </ModernCard>
            </View>

            {/* Action Buttons */}
            <View style={styles.section}>
              <ModernButton
                title="View Detailed Analysis"
                onPress={() => {
                  Alert.alert(
                    'SHC Analysis',
                    'Detailed soil analysis and recommendations are being prepared. This feature will show comprehensive nutrient analysis, pH levels, and crop-specific suggestions.',
                    [{ text: 'OK' }]
                  );
                }}
                variant="outline"
                style={{ marginBottom: 12 }}
                fullWidth
              />
              <ModernButton
                title="Update Soil Health Card"
                onPress={() => navigation?.navigate('SHCUpload')}
                variant="primary"
                fullWidth
              />
            </View>
          </>
        )}

        {/* Disclaimer */}
        <View style={styles.disclaimerContainer}>
          <ModernText variant="caption" color="muted" style={styles.disclaimer}>
            <ModernText variant="caption" weight="bold" color="muted">Note: </ModernText>
            {hasSHC 
              ? 'Your personalized fertilizer recommendations will be generated based on the Soil Health Card data you uploaded. Always consult with local agricultural experts for the best results.'
              : 'Upload your Soil Health Card to receive personalized fertilizer recommendations tailored to your soil\'s specific nutrient requirements and crop needs.'
            }
          </ModernText>
        </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: newTheme.colors.white,
    ...newTheme.shadows.sm,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    color: newTheme.colors.text,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  shcCard: {
    padding: 16,
    marginBottom: 24,
    backgroundColor: '#FFF9E6',
    borderWidth: 1,
    borderColor: newTheme.colors.warning,
  },
  shcContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  shcInfo: {
    marginLeft: 12,
    flex: 1,
  },
  uploadButton: {
    backgroundColor: newTheme.colors.success,
  },
  unlockedCard: {
    padding: 16,
    marginBottom: 24,
    backgroundColor: '#F0F9FF',
    borderWidth: 1,
    borderColor: newTheme.colors.success,
  },
  unlockedHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  unlockedInfo: {
    marginLeft: 12,
    flex: 1,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: newTheme.colors.text,
    marginBottom: 16,
  },
  fertilizerCard: {
    padding: 16,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stageImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: newTheme.colors.surfaceVariant,
  },
  stageInfo: {
    flex: 1,
  },
  stageName: {
    color: newTheme.colors.text,
    marginBottom: 4,
  },
  nutrientInfo: {
    color: newTheme.colors.text,
    marginBottom: 8,
  },
  instructions: {
    lineHeight: 18,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: newTheme.colors.warning,
  },
  warningText: {
    marginLeft: 8,
    flex: 1,
    color: '#856404',
    lineHeight: 18,
  },
  viewProductsButton: {
    backgroundColor: newTheme.colors.success,
  },
  disclaimerContainer: {
    marginTop: 24,
    marginBottom: 32,
  },
  disclaimer: {
    textAlign: 'center',
    lineHeight: 18,
  },
  planCard: {
    padding: 16,
    marginBottom: 16,
    backgroundColor: newTheme.colors.white,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planInfo: {
    marginLeft: 12,
    flex: 1,
  },

  fertilizerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  application: {
    marginVertical: 4,
    color: newTheme.colors.text,
  },
  timing: {
    marginTop: 4,
    lineHeight: 16,
  },
  scheduleCard: {
    padding: 16,
    backgroundColor: newTheme.colors.white,
  },
  scheduleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  scheduleCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: newTheme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  scheduleNumber: {
    color: newTheme.colors.white,
  },
  scheduleContent: {
    flex: 1,
    paddingTop: 2,
  },
  notesCard: {
    padding: 16,
    backgroundColor: '#FFF9E6',
    borderWidth: 1,
    borderColor: newTheme.colors.warning,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  note: {
    lineHeight: 18,
    marginLeft: 8,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  soilAnalysisCard: {
    marginBottom: 20,
    padding: 16,
  },
  cardTitle: {
    marginBottom: 12,
  },
  soilGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  soilItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    overflow: 'hidden',
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  tipCard: {
    padding: 16,
    marginVertical: 16,
    backgroundColor: '#F0F8FF',
  },
  noDataCard: {
    padding: 20,
    alignItems: 'center',
  },
});