import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Animated,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import newTheme from '../../constants/newTheme';
import { getApiEndpoint } from '../config/apiConfig';
import { testAPIHealth } from '../config/apiTest';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface PestPrediction {
  rank: number;
  pest_name: string;
  confidence: number;
  probability: number;
  pesticides: string[];
  description: string;
}

interface APIResponse {
  success: boolean;
  predictions: PestPrediction[];
  inference_time_ms: number;
  timestamp: string;
  model_version: string;
  error?: string;
}

interface DiagnosisAnalysis {
  pest: string;
  confidence: number;
  pesticides: string[];
  severity: 'Low' | 'Medium' | 'High';
  recommendation: string;
}

interface LastDiagnosis {
  imageUri: string;
  analysis: DiagnosisAnalysis;
  at: string;
}

interface PesticidePhotoScreenProps {
  navigation: any;
}

const MOCK_RECOMMENDATIONS = {
  primary: `**Whitefly Treatment Protocol:**

• **Immediate Action**: Apply neem oil spray (2-3ml per liter) during early morning or evening hours
• **Follow-up**: Repeat application every 7-10 days for 3 weeks
• **Physical Control**: Install yellow sticky traps around affected plants
• **Systemic Treatment**: Consider imidacloprid-based systemic insecticide if infestation persists

**Application Safety:**
- Wear protective equipment (gloves, mask, goggles)
- Avoid application during flowering to protect pollinators
- Maintain 3-day pre-harvest interval`,

  alternative: `**Alternative Whitefly Management:**

• **Biological Control**: Release Encarsia formosa parasitic wasps (predator introduction)
• **Organic Approach**: Insecticidal soap spray (15ml per liter) + reflective mulching
• **Companion Planting**: Marigolds and nasturtiums as natural repellents
• **Cultural Control**: Remove infected lower leaves, improve air circulation

**Integrated Approach:**
- Combine 2-3 methods for better efficacy
- Monitor weekly using yellow sticky cards
- Maintain field hygiene and weed control`
};

export const PesticidePhotoScreen: React.FC<PesticidePhotoScreenProps> = ({ navigation }) => {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<DiagnosisAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isAlternative, setIsAlternative] = useState(false);
  const [apiStatus, setApiStatus] = useState<'unknown' | 'connected' | 'disconnected'>('unknown');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Request camera permissions on component mount
    requestCameraPermissions();
    
    // Test API connection
    checkAPIConnection();
    
    // Cool entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const checkAPIConnection = async () => {
    try {
      const healthResult = await testAPIHealth();
      setApiStatus(healthResult.success ? 'connected' : 'disconnected');
      if (healthResult.success) {
        console.log('✅ API Connection Successful:', healthResult.message);
      } else {
        console.warn('❌ API Health Check Failed:', healthResult.message);
      }
    } catch (error) {
      console.error('API Connection Test Error:', error);
      setApiStatus('disconnected');
    }
  };

  const requestCameraPermissions = async () => {
    try {
      const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
      const mediaLibraryPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (cameraPermission.status !== 'granted' || mediaLibraryPermission.status !== 'granted') {
        Alert.alert(
          'Permissions Required',
          'Camera and photo library access are needed for pest diagnosis.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Error requesting permissions:', error);
    }
  };

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: 'images' as any,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
        setAnalysis(null);
        setIsAlternative(false);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const chooseFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images' as any,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
        setAnalysis(null);
        setIsAlternative(false);
      }
    } catch (error) {
      console.error('Error selecting photo:', error);
      Alert.alert('Error', 'Failed to select photo. Please try again.');
    }
  };

  const convertImageToBase64 = async (uri: string): Promise<string> => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: 'base64',
      });
      return base64;
    } catch (error) {
      console.error('Error converting image to base64:', error);
      throw new Error('Failed to process image');
    }
  };

  const callPestClassificationAPI = async (imageBase64: string): Promise<APIResponse> => {
    try {
      const response = await fetch(getApiEndpoint('CLASSIFY'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          image: imageBase64,
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed with status: ${response.status}`);
      }

      const data: APIResponse = await response.json();
      
      if (!data.success) {
        throw new Error(data.error || 'API returned an error');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  };

  const getSeverityFromConfidence = (confidence: number): 'Low' | 'Medium' | 'High' => {
    if (confidence >= 80) return 'High';
    if (confidence >= 60) return 'Medium';
    return 'Low';
  };

  const generateRecommendation = (pestName: string, pesticides: string[], confidence: number): string => {
    const severity = getSeverityFromConfidence(confidence);
    const pesticidesList = pesticides.length > 0 ? pesticides.slice(0, 3).join(', ') : 'Consult agricultural expert';
    
    return `**${pestName} Treatment Protocol (${confidence.toFixed(1)}% confidence):**

• **Immediate Action**: Apply recommended pesticides: ${pesticidesList}
• **Application Rate**: Follow label instructions for proper dilution rates
• **Timing**: Apply during early morning or evening hours for better efficacy
• **Safety**: Wear protective equipment (gloves, mask, goggles)
• **Follow-up**: Monitor after 7-10 days and reapply if necessary

**Severity Level**: ${severity}
${severity === 'High' ? '⚠️ Immediate treatment recommended' : severity === 'Medium' ? '⚡ Treatment within 2-3 days' : '✅ Monitor and treat as preventive measure'}

**Important**: Always follow pesticide label instructions and maintain proper pre-harvest intervals.`;
  };

  const analyzeImage = async () => {
    if (!imageUri) return;

    setIsAnalyzing(true);
    
    try {
      console.log('Starting image analysis...');
      
      // Convert image to base64
      const imageBase64 = await convertImageToBase64(imageUri);
      console.log('Image converted to base64, length:', imageBase64.length);
      
      // Call the API
      const apiResponse = await callPestClassificationAPI(imageBase64);
      console.log('API Response:', apiResponse);
      
      if (apiResponse.predictions && apiResponse.predictions.length > 0) {
        const topPrediction = apiResponse.predictions[0];
        
        const analysis: DiagnosisAnalysis = {
          pest: topPrediction.pest_name,
          confidence: topPrediction.confidence,
          pesticides: topPrediction.pesticides,
          severity: getSeverityFromConfidence(topPrediction.confidence),
          recommendation: generateRecommendation(topPrediction.pest_name, topPrediction.pesticides, topPrediction.confidence)
        };

        setAnalysis(analysis);
        setIsAlternative(false);

        // Persist to AsyncStorage
        const diagnosisData: LastDiagnosis = {
          imageUri,
          analysis,
          at: new Date().toISOString()
        };
        await AsyncStorage.setItem('last_diag', JSON.stringify(diagnosisData));
        
        console.log('Analysis completed successfully');
      } else {
        throw new Error('No predictions received from API');
      }
    } catch (error) {
      console.error('Error during analysis:', error);
      
      // Fallback to show some results even if API fails
      const fallbackAnalysis: DiagnosisAnalysis = {
        pest: 'Unknown Pest',
        confidence: 0,
        pesticides: ['Consult agricultural expert'],
        severity: 'Medium',
        recommendation: `**Unable to identify pest automatically:**

• **Manual Inspection**: Please consult with a local agricultural expert
• **General Treatment**: Use broad-spectrum organic pesticides as interim measure
• **Monitoring**: Check plant regularly for symptom changes
• **Expert Help**: Contact your local agricultural extension office

**Error**: ${error instanceof Error ? error.message : 'API connection failed'}

**Alternative**: Try taking a clearer photo in good lighting conditions and retry analysis.`
      };

      setAnalysis(fallbackAnalysis);
      setIsAlternative(false);
      
      Alert.alert(
        'Analysis Issue', 
        'Could not connect to pest identification service. Showing general recommendations. Please check your internet connection and try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generateAlternativeRecommendation = (pestName: string, pesticides: string[]): string => {
    return `**Alternative ${pestName} Management:**

• **Biological Control**: Use beneficial insects and natural predators
• **Organic Approach**: Neem oil, insecticidal soap, or botanical extracts
• **Cultural Control**: Crop rotation, proper spacing, and sanitation
• **IPM Strategy**: Integrate multiple control methods for sustainability

**Organic Pesticides**: ${pesticides.length > 0 ? pesticides.slice(0, 2).join(', ') + ' (organic formulations)' : 'Neem oil, Bt spray'}

**Preventive Measures**:
- Monitor regularly using pheromone traps
- Maintain field hygiene and weed control
- Use resistant varieties when available
- Encourage natural predators

**Long-term Strategy**: Reduce chemical dependency through integrated pest management (IPM) practices.`;
  };

  const showAlternative = () => {
    if (analysis) {
      const alternativeAnalysis = {
        ...analysis,
        recommendation: generateAlternativeRecommendation(analysis.pest, analysis.pesticides)
      };
      setAnalysis(alternativeAnalysis);
      setIsAlternative(true);
    }
  };

  const handleDone = () => {
    setImageUri(null);
    setAnalysis(null);
    setIsAlternative(false);
    navigation.goBack();
  };

  const getImageSizeText = () => {
    if (imageUri) {
      // Extract filename from URI
      const filename = imageUri.split('/').pop() || 'image.jpg';
      return `${filename} • Ready for analysis`;
    }
    return '';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return newTheme.colors.danger;
      case 'Medium': return newTheme.colors.warning;
      case 'Low': return newTheme.colors.success;
      default: return newTheme.colors.textSecondary;
    }
  };

  return (
    <LinearGradient
      colors={[newTheme.colors.primaryLight, newTheme.colors.background]}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <Animated.View style={[styles.animatedContainer, {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }]}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color={newTheme.colors.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>🔍 Pest Diagnosis</Text>
              <View style={styles.headerSpacer} />
            </View>

            {/* API Status Indicator */}
            <View style={styles.statusCard}>
              <View style={styles.statusRow}>
                <View style={[
                  styles.statusDot, 
                  { backgroundColor: 
                    apiStatus === 'connected' ? '#4CAF50' : 
                    apiStatus === 'disconnected' ? '#F44336' : '#FF9800' 
                  }
                ]} />
                <Text style={styles.statusText}>
                  AI Service: {
                    apiStatus === 'connected' ? '🟢 Connected' : 
                    apiStatus === 'disconnected' ? '🔴 Offline' : '🟡 Checking...'
                  }
                </Text>
                <TouchableOpacity onPress={checkAPIConnection} style={styles.refreshButton}>
                  <Ionicons name="refresh" size={16} color={newTheme.colors.primary} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Photo Capture Buttons */}
            <View style={styles.captureCard}>
              <Text style={styles.cardTitle}>📸 Upload Plant Photo</Text>
              <View style={styles.buttonRow}>
                <TouchableOpacity style={[styles.captureButton, styles.cameraButton]} onPress={takePhoto}>
                  <LinearGradient
                    colors={[newTheme.colors.primary, newTheme.colors.primaryDark]}
                    style={styles.gradientButton}
                  >
                    <Ionicons name="camera" size={24} color={newTheme.colors.white} />
                    <Text style={styles.captureButtonText}>Take Photo</Text>
                  </LinearGradient>
                </TouchableOpacity>
                
                <TouchableOpacity style={[styles.captureButton, styles.galleryButton]} onPress={chooseFromGallery}>
                  <LinearGradient
                    colors={[newTheme.colors.accent, '#8E44AD']}
                    style={styles.gradientButton}
                  >
                    <Ionicons name="images" size={24} color={newTheme.colors.white} />
                    <Text style={styles.captureButtonText}>Choose from Gallery</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>

            {/* Photo Preview */}
            {imageUri && (
              <View style={styles.previewCard}>
                <Text style={styles.cardTitle}>📷 Photo Preview</Text>
                <View style={styles.imageContainer}>
                  <Image source={{ uri: imageUri }} style={styles.previewImage} />
                  <Text style={styles.imageInfo}>{getImageSizeText()}</Text>
                </View>
                
                <TouchableOpacity 
                  style={[styles.analyzeButton, isAnalyzing && styles.analyzeButtonDisabled]} 
                  onPress={analyzeImage}
                  disabled={isAnalyzing}
                >
                  <LinearGradient
                    colors={isAnalyzing ? ['#ccc', '#999'] : [newTheme.colors.success, '#27AE60']}
                    style={styles.gradientButton}
                  >
                    {isAnalyzing ? (
                      <ActivityIndicator color={newTheme.colors.white} />
                    ) : (
                      <Ionicons name="search" size={20} color={newTheme.colors.white} />
                    )}
                    <Text style={styles.analyzeButtonText}>
                      {isAnalyzing ? 'Analyzing...' : '🔍 Analyze'}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}

            {/* Safety Warning */}
            {imageUri && (
              <View style={styles.warningCard}>
                <View style={styles.warningHeader}>
                  <Ionicons name="warning" size={20} color="#FF6B35" />
                  <Text style={styles.warningTitle}>⚠️ Safety Reminder</Text>
                </View>
                <Text style={styles.warningText}>
                  Always wear protective equipment (PPE) when handling pesticides. Follow label instructions and maintain proper application intervals.
                </Text>
              </View>
            )}

            {/* Analysis Results */}
            {analysis && (
              <View style={styles.resultsCard}>
                <Text style={styles.cardTitle}>📊 Diagnosis Results</Text>
                
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>🐛 Pest Identified:</Text>
                  <Text style={styles.resultValue}>{analysis.pest}</Text>
                </View>
                
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>🎯 Confidence:</Text>
                  <Text style={styles.resultValue}>{analysis.confidence.toFixed(1)}%</Text>
                </View>
                
                <View style={styles.resultItem}>
                  <Text style={styles.resultLabel}>📈 Severity:</Text>
                  <Text style={[styles.resultValue, { color: getSeverityColor(analysis.severity) }]}>
                    {analysis.severity}
                  </Text>
                </View>
                
                {analysis.pesticides.length > 0 && (
                  <View style={styles.pesticidesSection}>
                    <Text style={styles.pesticidesTitle}>💊 Recommended Pesticides:</Text>
                    {analysis.pesticides.slice(0, 5).map((pesticide, index) => (
                      <View key={index} style={styles.pesticideItem}>
                        <Text style={styles.pesticideBullet}>•</Text>
                        <Text style={styles.pesticideText}>{pesticide}</Text>
                      </View>
                    ))}
                  </View>
                )}
                
                <View style={styles.recommendationSection}>
                  <Text style={styles.recommendationTitle}>💊 Treatment Recommendation</Text>
                  <Text style={styles.recommendationText}>{analysis.recommendation}</Text>
                </View>
                
                <View style={styles.actionButtons}>
                  <TouchableOpacity 
                    style={[styles.actionButton, styles.alternativeButton]} 
                    onPress={showAlternative}
                    disabled={isAlternative}
                  >
                    <Text style={[styles.actionButtonText, styles.alternativeButtonText]}>
                      {isAlternative ? '✨ Showing Alternative' : '🔄 Alternative'}
                    </Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={[styles.actionButton, styles.doneButton]} onPress={handleDone}>
                    <LinearGradient
                      colors={[newTheme.colors.primary, newTheme.colors.primaryDark]}
                      style={styles.gradientButton}
                    >
                      <Text style={styles.actionButtonText}>✅ Done</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  animatedContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(255,255,255,0.9)',
    backdropFilter: 'blur(10px)',
  },
  backButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: newTheme.colors.white,
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  captureCard: {
    margin: 16,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  captureButton: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  cameraButton: {},
  galleryButton: {},
  gradientButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    gap: 8,
  },
  captureButtonText: {
    color: newTheme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  previewCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  previewImage: {
    width: '100%',
    height: 240,
    borderRadius: 16,
    marginBottom: 8,
  },
  imageInfo: {
    fontSize: 13,
    color: newTheme.colors.textSecondary,
  },
  analyzeButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  analyzeButtonDisabled: {
    opacity: 0.6,
  },
  analyzeButtonText: {
    color: newTheme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  warningCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 20,
    backgroundColor: '#FFF3E0',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FFB74D',
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6B35',
  },
  warningText: {
    fontSize: 14,
    color: '#D84315',
    lineHeight: 20,
  },
  resultsCard: {
    marginHorizontal: 16,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: newTheme.colors.textSecondary,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  recommendationSection: {
    marginTop: 20,
    marginBottom: 20,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: 12,
  },
  recommendationText: {
    fontSize: 14,
    lineHeight: 22,
    color: newTheme.colors.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  alternativeButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  doneButton: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: newTheme.colors.white,
  },
  alternativeButtonText: {
    color: newTheme.colors.textSecondary,
  },
  pesticidesSection: {
    marginTop: 16,
    marginBottom: 12,
    padding: 16,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  pesticidesTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: 12,
  },
  pesticideItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  pesticideBullet: {
    fontSize: 16,
    color: newTheme.colors.success,
    marginRight: 8,
    marginTop: 2,
  },
  pesticideText: {
    fontSize: 14,
    color: newTheme.colors.text,
    flex: 1,
    lineHeight: 20,
  },
  statusCard: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    color: newTheme.colors.text,
    flex: 1,
    fontWeight: '500',
  },
  refreshButton: {
    padding: 8,
    borderRadius: 16,
    backgroundColor: newTheme.colors.primaryLight + '20',
  },
});
