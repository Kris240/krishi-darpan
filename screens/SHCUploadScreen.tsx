import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { Alert, Image, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function SHCUploadScreen({ navigation }: { navigation: any }) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const requestPermissions = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need camera roll permissions to upload your SHC photo.');
      return false;
    }
    return true;
  };

  const pickImage = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setUploadedImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'We need camera permissions to take a photo of your SHC.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setUploadedImage(result.assets[0].uri);
    }
  };

  const handleUpload = async () => {
    if (!uploadedImage) {
      Alert.alert('No photo selected', 'Please upload or take a photo of your Soil Health Card');
      return;
    }

    setIsProcessing(true);
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    
    Alert.alert(
      'SHC Uploaded Successfully!',
      'Your Soil Health Card has been processed. You now have access to precise recommendations.',
      [
        {
          text: 'Continue',
          onPress: () => navigation.navigate('MainApp', { hasShc: true })
        }
      ]
    );
  };

  const handleSkip = () => {
    navigation.navigate('MainApp', { hasShc: false });
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>

      <View style={styles.header}>
        <ModernText variant="h2" style={styles.title}>
          Upload SHC to unlock precise
        </ModernText>
        <ModernText variant="h2" style={styles.title}>
          Plans
        </ModernText>
        <ModernText variant="body" color="secondary" style={styles.subtitle}>
          Get fertilizer recommendations tailored to your soil's needs.
        </ModernText>
      </View>

      <ModernCard style={styles.uploadCard}>
        {uploadedImage ? (
          <View style={styles.imagePreview}>
            <Image source={{ uri: uploadedImage }} style={styles.previewImage} />
            <TouchableOpacity 
              style={styles.removeImage}
              onPress={() => setUploadedImage(null)}
            >
              <Ionicons name="close-circle" size={24} color={newTheme.colors.danger} />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.uploadArea}>
            <View style={styles.uploadIcon}>
              <Ionicons name="lock-open" size={48} color={newTheme.colors.primary} />
            </View>
            <ModernText variant="h4" style={styles.uploadTitle}>
              Upload SHC to Unlock Precise Plans
            </ModernText>
            <ModernText variant="body" color="secondary" style={styles.uploadDescription}>
              Get fertilizer recommendations tailored to your soil's needs.
            </ModernText>
          </View>
        )}

        <View style={styles.uploadActions}>
          <ModernButton
            title="Upload Now"
            variant="primary"
            size="lg"
            icon="cloud-upload"
            onPress={pickImage}
            style={styles.uploadButton}
          />
          
          <ModernButton
            title="Take Photo"
            variant="outline"
            size="lg"
            icon="camera"
            onPress={takePhoto}
            style={styles.photoButton}
          />
        </View>

        {uploadedImage && (
          <ModernButton
            title={isProcessing ? "Processing..." : "Upload & Continue"}
            variant="primary"
            size="lg"
            onPress={handleUpload}
            disabled={isProcessing}
            style={styles.continueButton}
          />
        )}
      </ModernCard>

      <View style={styles.infoSection}>
        <ModernText variant="body" color="secondary" style={styles.infoText}>
          <ModernText variant="body" style={styles.boldText}>Note:</ModernText> The precise fertilizer recommendations 
          for better crop yield. Please upload your current Soil health Card.
        </ModernText>
      </View>

      <View style={styles.footer}>
        <ModernButton
          title="Add Later"
          variant="outline"
          onPress={handleSkip}
          style={styles.skipButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: newTheme.spacing[6],
  },
  backButton: {
    marginTop: newTheme.spacing[4],
    marginBottom: newTheme.spacing[6],
    alignSelf: 'flex-start',
  },
  header: {
    marginBottom: newTheme.spacing[8],
  },
  title: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: newTheme.spacing[4],
    lineHeight: 22,
  },
  uploadCard: {
    padding: newTheme.spacing[6],
    marginBottom: newTheme.spacing[6],
    alignItems: 'center',
  },
  uploadArea: {
    alignItems: 'center',
    paddingVertical: newTheme.spacing[8],
  },
  uploadIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: newTheme.colors.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: newTheme.spacing[4],
  },
  uploadTitle: {
    color: newTheme.colors.text,
    textAlign: 'center',
    marginBottom: newTheme.spacing[3],
    fontWeight: '600',
  },
  uploadDescription: {
    textAlign: 'center',
    lineHeight: 20,
  },
  imagePreview: {
    position: 'relative',
    marginBottom: newTheme.spacing[6],
  },
  previewImage: {
    width: 250,
    height: 180,
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.surfaceVariant,
  },
  removeImage: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: newTheme.colors.surface,
    borderRadius: 12,
  },
  uploadActions: {
    width: '100%',
    gap: newTheme.spacing[3],
    marginTop: newTheme.spacing[6],
  },
  uploadButton: {
    width: '100%',
  },
  photoButton: {
    width: '100%',
  },
  continueButton: {
    width: '100%',
    marginTop: newTheme.spacing[4],
  },
  infoSection: {
    marginBottom: newTheme.spacing[6],
  },
  infoText: {
    textAlign: 'center',
    lineHeight: 20,
  },
  boldText: {
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: newTheme.spacing[6],
  },
  skipButton: {
    width: '100%',
    borderColor: newTheme.colors.border,
    backgroundColor: 'transparent',
  },
  skipText: {
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
});