import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, Image, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import apiService, { FertilizerRecommendation, SoilAnalysisResults } from '../src/services/apiService';
import { notificationService } from '../src/services/notificationService';
import { SHCStorage } from '../src/storage/shcStorage';

export default function SHCUploadScreen({ navigation }: { navigation: any }) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<SoilAnalysisResults | null>(null);
  const [recommendations, setRecommendations] = useState<FertilizerRecommendation[]>([]);
  const [showResults, setShowResults] = useState(false);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need camera roll permissions to upload your SHC photo.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    console.log('📁 SHC Upload: Opening image picker...');
    
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      console.log('❌ SHC Upload: No permission for image library');
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      console.log('📁 SHC Upload: Image picker result:', result);

      if (!result.canceled && result.assets[0]) {
        console.log('✅ SHC Upload: Image selected:', result.assets[0].uri);
        setUploadedImage(result.assets[0].uri);
      } else {
        console.log('❌ SHC Upload: Image selection canceled or no image');
      }
    } catch (error) {
      console.error('❌ SHC Upload: Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const takePhoto = async () => {
    console.log('📷 SHC Upload: Opening camera...');
    
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        console.log('❌ SHC Upload: Camera permission denied');
        Alert.alert('Permission needed', 'We need camera permissions to take a photo of your SHC.');
        return;
      }

      console.log('✅ SHC Upload: Camera permission granted');

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      console.log('📷 SHC Upload: Camera result:', result);

      if (!result.canceled && result.assets[0]) {
        console.log('✅ SHC Upload: Photo taken:', result.assets[0].uri);
        setUploadedImage(result.assets[0].uri);
      } else {
        console.log('❌ SHC Upload: Photo canceled or no image');
      }
    } catch (error) {
      console.error('❌ SHC Upload: Error taking photo:', error);
      Alert.alert('Camera Error', 'Failed to take photo. Please try again.');
    }
  };

  const handleUpload = async () => {
    console.log('🚀 SHC Upload: Starting upload process...');
    console.log('📷 SHC Upload: Image URI:', uploadedImage);
    
    if (!uploadedImage) {
      console.log('❌ SHC Upload: No image selected');
      Alert.alert('No photo selected', 'Please upload or take a photo of your Soil Health Card');
      return;
    }

    setIsProcessing(true);
    
    try {
      console.log('📤 SHC Upload: Calling API service...');
      
      // Upload image to backend and get analysis
      const response = await apiService.uploadSHC(uploadedImage);
      
      console.log('📡 SHC Upload: API response:', response);
      
      if (response.success) {
        console.log('✅ SHC Upload: Success! Setting results...');
        setAnalysisResults(response.data.analysisResults);
        setRecommendations(response.data.fertilizerRecommendations);
        setShowResults(true);
        
        // Save SHC upload status (now handled by API, but keeping for compatibility)
        await SHCStorage.markSHCUploaded(response.data.shcId);
        
        // Send congratulations notification for SHC upload
        notificationService.addNotification({
          id: `shc-upload-${Date.now()}`,
          title: 'Congratulations! 🎉',
          message: 'Your Soil Health Card has been successfully uploaded and analyzed!',
          type: 'success',
          timestamp: new Date(),
          read: false
        });
        
        Alert.alert(
          'SHC Analysis Complete!',
          'Your soil has been analyzed. Check the results and fertilizer recommendations below.',
          [{ text: 'View Results', onPress: () => {} }]
        );
      } else {
        console.log('❌ SHC Upload: API returned unsuccessful response');
        Alert.alert(
          'Upload Failed',
          response.message || 'Failed to process your SHC. Please try again.'
        );
      }
    } catch (error) {
      console.error('❌ SHC Upload Error:', error);
      
      // More detailed error handling
      let errorMessage = 'Failed to process your SHC. Please try again.';
      if (error instanceof Error) {
        errorMessage = error.message;
        console.error('Error details:', error.stack);
      }
      
      Alert.alert(
        'Upload Failed', 
        errorMessage
      );
    } finally {
      console.log('🏁 SHC Upload: Process finished, stopping loading...');
      setIsProcessing(false);
    }
  };

  const handleContinue = () => {
    navigation.navigate('MainApp', { hasShc: true });
  };

  const handleSkip = () => {
    navigation.navigate('MainApp', { hasShc: false });
  };

  const renderNutrientCard = (nutrient: string, value: number, unit: string, status: string) => (
    <ModernCard key={nutrient} style={styles.nutrientCard}>
      <ModernText variant="h4" style={styles.nutrientName}>{nutrient}</ModernText>
      <ModernText variant="h3" style={styles.nutrientValue}>
        {value.toFixed(1)} {unit}
      </ModernText>
      <ModernText 
        variant="body" 
        style={{
          ...styles.nutrientStatus,
          color: status === 'Low' ? '#FF6B6B' : status === 'High' ? '#FFA500' : '#4ECDC4'
        }}
      >
        {status}
      </ModernText>
    </ModernCard>
  );

  const renderRecommendationCard = (rec: FertilizerRecommendation, index: number) => (
    <ModernCard key={index} style={styles.recommendationCard}>
      <View style={styles.recommendationHeader}>
        <ModernText variant="h4" style={styles.fertilizerType}>
          {rec.fertilizerType}
        </ModernText>
        <View style={[styles.priorityBadge, 
          rec.priority === 'High' ? styles.highPriority : 
          rec.priority === 'Medium' ? styles.mediumPriority : styles.lowPriority
        ]}>
          <ModernText variant="caption" style={styles.priorityText}>
            {rec.priority}
          </ModernText>
        </View>
      </View>
      <ModernText variant="body" style={styles.dosage}>
        Dosage: {rec.dosage}
      </ModernText>
      <ModernText variant="body" color="secondary" style={styles.applicationTime}>
        {rec.applicationTime}
      </ModernText>
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <View style={styles.titleContainer}>
            <Ionicons name="flask" size={24} color="#4CAF50" style={styles.titleIcon} />
            <Text style={styles.headerTitle}>AI Soil Analysis</Text>
          </View>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Advanced Soil Health Scanner Card */}
        <View style={styles.scannerCard}>
          <LinearGradient
            colors={['#E8F5E8', '#F0F8F0']}
            style={styles.gradientCard}
          >
            <View style={styles.scannerHeader}>
              <Ionicons name="leaf" size={24} color="#4CAF50" />
              <Text style={styles.scannerTitle}>Advanced Soil Health Scanner</Text>
            </View>
            <Text style={styles.scannerDescription}>
              Upload your Soil Health Card and watch our AI extract detailed nutrient analysis instantly!
            </Text>
          </LinearGradient>
        </View>

        {/* Capture Your SHC Section */}
        <View style={styles.captureSection}>
          <View style={styles.captureTitleContainer}>
            <Ionicons name="camera" size={20} color="#333" />
            <Text style={styles.captureTitle}>Capture Your SHC</Text>
          </View>

          {/* Take Photo Option */}
          <TouchableOpacity style={styles.photoOption} onPress={takePhoto}>
            <View style={styles.photoOptionContent}>
              <View style={styles.photoIconContainer}>
                <Ionicons name="camera" size={32} color="#4CAF50" />
              </View>
              <View style={styles.photoTextContainer}>
                <Text style={styles.photoOptionTitle}>Take Photo</Text>
                <Text style={styles.photoOptionSubtitle}>Best quality</Text>
              </View>
            </View>
          </TouchableOpacity>

          {/* OR Divider */}
          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>

          {/* Choose from Gallery Option */}
          <TouchableOpacity style={styles.galleryOption} onPress={pickImage}>
            <View style={styles.galleryOptionContent}>
              <View style={styles.galleryIconContainer}>
                <Ionicons name="images" size={32} color="#4CAF50" />
              </View>
              <View style={styles.galleryTextContainer}>
                <Text style={styles.galleryOptionTitle}>Choose from Gallery</Text>
                <Text style={styles.galleryOptionSubtitle}>Select existing</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Image Preview */}
        {uploadedImage && (
          <View style={styles.imagePreviewContainer}>
            <Text style={styles.previewTitle}>Selected Image</Text>
            <View style={styles.imagePreview}>
              <Image source={{ uri: uploadedImage }} style={styles.previewImage} />
              <TouchableOpacity 
                style={styles.removeImageButton}
                onPress={() => setUploadedImage(null)}
              >
                <Ionicons name="close-circle" size={24} color="#ff4444" />
              </TouchableOpacity>
            </View>
            
            <ModernButton
              title={isProcessing ? "Processing..." : "Analyze Soil Health"}
              variant="primary"
              size="lg"
              onPress={handleUpload}
              disabled={isProcessing}
              style={styles.analyzeButton}
              icon="analytics"
            />
          </View>
        )}

        {/* Analysis Results Section */}
        {showResults && analysisResults && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Soil Analysis Results</Text>
            
            {/* Nutrient Values */}
            <View style={styles.nutrientsGrid}>
              {renderNutrientCard('Nitrogen', analysisResults.nitrogen, 'kg/ha', 
                analysisResults.nitrogen < 280 ? 'Low' : analysisResults.nitrogen > 400 ? 'High' : 'Good')}
              {renderNutrientCard('Phosphorus', analysisResults.phosphorus, 'kg/ha',
                analysisResults.phosphorus < 22 ? 'Low' : analysisResults.phosphorus > 50 ? 'High' : 'Good')}
              {renderNutrientCard('Potassium', analysisResults.potassium, 'kg/ha',
                analysisResults.potassium < 280 ? 'Low' : analysisResults.potassium > 500 ? 'High' : 'Good')}
              {renderNutrientCard('pH Level', analysisResults.ph, '', 
                analysisResults.ph < 6.0 ? 'Acidic' : analysisResults.ph > 8.0 ? 'Alkaline' : 'Good')}
              {renderNutrientCard('Organic Carbon', analysisResults.organicCarbon, '%',
                analysisResults.organicCarbon < 0.5 ? 'Low' : analysisResults.organicCarbon > 1.0 ? 'High' : 'Good')}
              {analysisResults.zinc && renderNutrientCard('Zinc', analysisResults.zinc, 'ppm',
                analysisResults.zinc < 0.6 ? 'Low' : 'Good')}
            </View>

            {/* Fertilizer Recommendations */}
            {recommendations.length > 0 && (
              <View style={styles.recommendationsSection}>
                <Text style={styles.resultsTitle}>Fertilizer Recommendations</Text>
                {recommendations.map((rec, index) => renderRecommendationCard(rec, index))}
              </View>
            )}

            {/* Continue Button */}
            <ModernButton
              title="Continue to Dashboard"
              variant="primary"
              size="lg"
              onPress={handleContinue}
              style={styles.continueButton}
            />
          </View>
        )}

        {!uploadedImage && !showResults && (
          <View style={styles.bottomActions}>
            <ModernButton
              title="Skip for Now"
              variant="outline"
              onPress={handleSkip}
              style={styles.skipButton}
            />
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleIcon: {
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  scannerCard: {
    marginBottom: 30,
  },
  gradientCard: {
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  scannerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  scannerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4CAF50',
    marginLeft: 8,
  },
  scannerDescription: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    textAlign: 'center',
  },
  captureSection: {
    marginBottom: 30,
  },
  captureTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  captureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  photoOption: {
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  photoOptionContent: {
    alignItems: 'center',
  },
  photoIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  photoTextContainer: {
    alignItems: 'center',
  },
  photoOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 4,
  },
  photoOptionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e0e0e0',
  },
  orText: {
    marginHorizontal: 20,
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  galleryOption: {
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
  },
  galleryOptionContent: {
    alignItems: 'center',
  },
  galleryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8F5E8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  galleryTextContainer: {
    alignItems: 'center',
  },
  galleryOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 4,
  },
  galleryOptionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  imagePreviewContainer: {
    marginBottom: 30,
  },
  previewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  imagePreview: {
    position: 'relative',
    alignItems: 'center',
    marginBottom: 20,
  },
  previewImage: {
    width: 300,
    height: 200,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  removeImageButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  analyzeButton: {
    backgroundColor: '#4CAF50',
  },
  bottomActions: {
    marginTop: 40,
    alignItems: 'center',
  },
  skipButton: {
    borderColor: '#e0e0e0',
    backgroundColor: 'transparent',
  },
  // Results styles (keeping existing ones)
  resultsContainer: {
    marginTop: 30,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  nutrientsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  nutrientCard: {
    width: '48%',
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nutrientName: {
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 8,
    fontSize: 14,
    color: '#333',
  },
  nutrientValue: {
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
    fontSize: 18,
  },
  nutrientStatus: {
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 12,
  },
  recommendationsSection: {
    marginTop: 20,
  },
  recommendationCard: {
    padding: 16,
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  recommendationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  fertilizerType: {
    flex: 1,
    fontWeight: '600',
    color: '#333',
    fontSize: 16,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  highPriority: {
    backgroundColor: '#FF6B6B20',
  },
  mediumPriority: {
    backgroundColor: '#FFA50020',
  },
  lowPriority: {
    backgroundColor: '#4ECDC420',
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  dosage: {
    fontWeight: '500',
    marginBottom: 4,
    color: '#333',
  },
  applicationTime: {
    lineHeight: 18,
    color: '#666',
  },
  continueButton: {
    backgroundColor: '#4CAF50',
    marginTop: 20,
  },
});