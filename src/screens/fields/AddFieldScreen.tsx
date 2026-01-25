import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Button, Card } from '../../components';
import { theme } from '@/constants/theme';

interface AddFieldScreenProps {
  navigation: any;
}

export const AddFieldScreen: React.FC<AddFieldScreenProps> = ({ navigation }) => {
  const [fieldData, setFieldData] = useState({
    name: '',
    size: '',
    irrigationType: '',
    soilType: '',
    currentCrop: '',
    location: '',
  });

  const irrigationTypes = ['Drip', 'Sprinkler', 'Flood', 'Rain-fed'];
  const soilTypes = ['Loamy', 'Clay', 'Sandy', 'Silty', 'Mixed'];
  const cropTypes = ['Wheat', 'Rice', 'Sugarcane', 'Cotton', 'Maize', 'Other'];

  const updateField = (key: keyof typeof fieldData, value: string) => {
    setFieldData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!fieldData.name.trim() || !fieldData.size.trim()) {
      Alert.alert('Error', 'Please fill in field name and size');
      return;
    }

    Alert.alert(
      'Success',
      'Field added successfully! You can now get recommendations.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const renderSelector = (title: string, options: string[], selectedValue: string, onSelect: (value: string) => void) => (
    <View style={styles.selectorContainer}>
      <Text style={styles.label}>{title}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[styles.option, selectedValue === option && styles.selectedOption]}
            onPress={() => onSelect(option)}
          >
            <Text style={[styles.optionText, selectedValue === option && styles.selectedOptionText]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Add New Field</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.formCard}>
          <Text style={styles.cardTitle}>Field Details</Text>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Field Name *</Text>
            <TextInput
              style={styles.input}
              value={fieldData.name}
              onChangeText={(value) => updateField('name', value)}
              placeholder="Enter field name"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Size (acres) *</Text>
            <TextInput
              style={styles.input}
              value={fieldData.size}
              onChangeText={(value) => updateField('size', value)}
              placeholder="Enter field size"
              keyboardType="numeric"
            />
          </View>

          {renderSelector(
            'Irrigation Type',
            irrigationTypes,
            fieldData.irrigationType,
            (value) => updateField('irrigationType', value)
          )}

          {renderSelector(
            'Soil Type',
            soilTypes,
            fieldData.soilType,
            (value) => updateField('soilType', value)
          )}

          {renderSelector(
            'Current Crop',
            cropTypes,
            fieldData.currentCrop,
            (value) => updateField('currentCrop', value)
          )}

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Location</Text>
            <TouchableOpacity style={styles.locationInput}>
              <TextInput
                style={styles.locationText}
                value={fieldData.location}
                onChangeText={(value) => updateField('location', value)}
                placeholder="Select or enter location"
              />
              <Ionicons name="location-outline" size={20} color={theme.colors.mediumGray} />
            </TouchableOpacity>
          </View>
        </Card>

        <Card style={styles.recommendationCard}>
          <View style={styles.recommendationHeader}>
            <Ionicons name="bulb-outline" size={24} color={theme.colors.primary} />
            <Text style={styles.recommendationTitle}>Get Smart Recommendations</Text>
          </View>
          <Text style={styles.recommendationText}>
            Once you add this field, we'll analyze your location, soil type, and current conditions to provide personalized recommendations for:
          </Text>
          <View style={styles.featuresList}>
            <Text style={styles.featureItem}>• Crop selection and rotation</Text>
            <Text style={styles.featureItem}>• Fertilizer requirements</Text>
            <Text style={styles.featureItem}>• Pest management strategy</Text>
            <Text style={styles.featureItem}>• Irrigation scheduling</Text>
          </View>
        </Card>

        <Button
          title="Predict & Get Recommendations"
          onPress={handleSubmit}
          size="large"
          style={styles.submitButton}
        />

        <View style={styles.bottomSpace} />
      </ScrollView>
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
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  formCard: {
    marginBottom: theme.spacing.lg,
  },
  cardTitle: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.lg,
  },
  inputContainer: {
    marginBottom: theme.spacing.lg,
  },
  label: {
    ...theme.typography.bodyMedium,
    marginBottom: theme.spacing.sm,
    color: theme.colors.darkText,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.divider,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    fontSize: 16,
    backgroundColor: theme.colors.white,
  },
  selectorContainer: {
    marginBottom: theme.spacing.lg,
  },
  optionsScroll: {
    marginTop: theme.spacing.sm,
  },
  option: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.divider,
    marginRight: theme.spacing.md,
    backgroundColor: theme.colors.white,
  },
  selectedOption: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  optionText: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
  },
  selectedOptionText: {
    color: theme.colors.white,
  },
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.divider,
    borderRadius: theme.radii.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.colors.white,
  },
  locationText: {
    flex: 1,
    fontSize: 16,
  },
  recommendationCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  recommendationTitle: {
    ...theme.typography.cardTitle,
    marginLeft: theme.spacing.md,
    color: theme.colors.primary,
  },
  recommendationText: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  featuresList: {
    marginLeft: theme.spacing.md,
  },
  featureItem: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
    marginBottom: theme.spacing.xs,
  },
  submitButton: {
    marginBottom: theme.spacing.lg,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
