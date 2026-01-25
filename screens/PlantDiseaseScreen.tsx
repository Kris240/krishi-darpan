import { API_HOST, API_PORT } from '@env';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PlantDiseaseScreen() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
      setPrediction(null);
    }
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0].uri);
      setPrediction(null);
    }
  };

  const convertImageToBase64 = async (uri: string): Promise<string> => {
    try {
      console.log('Converting image to base64 from URI:', uri);
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: 'base64',
      });
      console.log('Successfully converted image to base64, length:', base64.length);
      return base64;
    } catch (error) {
      console.error('Error converting image to base64:', error);
      throw new Error(`Failed to process image: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const predictDisease = async () => {
    if (!selectedImage) return;
    setLoading(true);
    try {
      // Convert image to base64
      const imageBase64 = await convertImageToBase64(selectedImage);
      console.log('Image converted to base64, length:', imageBase64.length);

      const response = await fetch(`http://${API_HOST}:${API_PORT}/api/classify`, {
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

      const data = await response.json();
      setPrediction(`Prediction: ${data.class_name}\nConfidence: ${(data.confidence * 100).toFixed(1)}%`);
    } catch (error: any) {
      console.error('Error during prediction:', error);
      Alert.alert('Prediction Error', error?.message || 'Failed to predict disease.');
    }
    setLoading(false);
  };

  return (
    <View style={styles.bg}>
      <View style={styles.card}>
        <Text style={styles.title}>🌱 Plant Disease Detection</Text>
        <Text style={styles.subtitle}>Upload or capture a leaf image to get instant AI-powered diagnosis.</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={pickImage}>
            <Ionicons name="image-outline" size={20} color="#fff" style={{marginRight: 8}} />
            <Text style={styles.buttonText}>Gallery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={takePhoto}>
            <Ionicons name="camera-outline" size={20} color="#fff" style={{marginRight: 8}} />
            <Text style={styles.buttonText}>Camera</Text>
          </TouchableOpacity>
        </View>
        {selectedImage && (
          <View style={styles.imageBox}>
            <Image source={{ uri: selectedImage }} style={styles.image} />
          </View>
        )}
        {selectedImage && !loading && (
          <TouchableOpacity style={styles.predictButton} onPress={predictDisease}>
            <Ionicons name="search-outline" size={18} color="#fff" style={{marginRight: 6}} />
            <Text style={styles.buttonText}>Predict Disease</Text>
          </TouchableOpacity>
        )}
        {loading && <ActivityIndicator size="large" color="#2563eb" style={{marginTop: 16}} />}
        {prediction && (
          <View style={styles.resultCard}>
            <Ionicons name="medkit-outline" size={22} color="#059669" style={{marginBottom: 4}} />
            <Text style={styles.resultTitle}>Result</Text>
            <Text style={styles.resultText}>{prediction}</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 18,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 18,
    justifyContent: 'center',
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginHorizontal: 8,
    shadowColor: '#2563eb',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  imageBox: {
    backgroundColor: '#f1f5f9',
    borderRadius: 14,
    padding: 8,
    marginVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  predictButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#059669',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 10,
    marginTop: 8,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 2,
  },
  resultCard: {
    backgroundColor: '#e0f2fe',
    borderRadius: 14,
    padding: 18,
    marginTop: 18,
    alignItems: 'center',
    shadowColor: '#0ea5e9',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.10,
    shadowRadius: 4,
    elevation: 2,
    width: '100%',
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 6,
  },
  resultText: {
    fontSize: 16,
    color: '#1e293b',
    fontWeight: '600',
    textAlign: 'center',
  },
});
