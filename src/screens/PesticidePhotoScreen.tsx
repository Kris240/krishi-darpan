import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useState, useRef } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Animated,
    Dimensions,
    Vibration,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Card } from '../components';
import newTheme from '../../constants/newTheme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface DiagnosisAnalysis {
  pest: string;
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
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Request camera permissions on component mount
    requestCameraPermissions();
    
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
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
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
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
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

  const analyzeImage = async () => {
    if (!imageUri) return;

    setIsAnalyzing(true);
    
    try {
      // Simulate analysis delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockAnalysis: DiagnosisAnalysis = {
        pest: 'Whitefly',
        severity: 'High',
        recommendation: MOCK_RECOMMENDATIONS.primary
      };

      setAnalysis(mockAnalysis);
      setIsAlternative(false);

      // Persist to AsyncStorage
      const diagnosisData: LastDiagnosis = {
        imageUri,
        analysis: mockAnalysis,
        at: new Date().toISOString()
      };
      await AsyncStorage.setItem('last_diag', JSON.stringify(diagnosisData));
    } catch (error) {
      console.error('Error during analysis:', error);
      Alert.alert('Error', 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const showAlternative = () => {
    if (analysis) {
      const alternativeAnalysis = {
        ...analysis,
        recommendation: MOCK_RECOMMENDATIONS.alternative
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
                  <Text style={styles.resultLabel}>📈 Severity:</Text>
                  <Text style={[styles.resultValue, { color: getSeverityColor(analysis.severity) }]}>
                    {analysis.severity}
                  </Text>
                </View>
                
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
});
