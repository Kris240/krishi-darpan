import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { useAppStore } from '../src/store/useAppStore';

interface FormData {
  fieldName: string;
  fieldSize: string;
  unit: string;
  irrigationType: string;
  currentCrop: string;
  location: string;
}

const units = ['Acres', 'Hectares', 'Square Feet', 'Square Meters'];
const irrigationTypes = ['Drip Irrigation', 'Sprinkler', 'Flood Irrigation', 'Rainfed'];
const crops = ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Corn', 'Soybean', 'Tomato', 'Potato'];

export default function AddFieldDetailsScreen({ navigation }: { navigation: any }) {
  const { addField } = useAppStore();
  const [formData, setFormData] = useState<FormData>({
    fieldName: '',
    fieldSize: '',
    unit: 'Acres',
    irrigationType: '',
    currentCrop: '',
    location: ''
  });

  const [showUnitDropdown, setShowUnitDropdown] = useState(false);
  const [showIrrigationDropdown, setShowIrrigationDropdown] = useState(false);
  const [showCropDropdown, setShowCropDropdown] = useState(false);

  const Header = () => (
    <View style={styles.header}>
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color={newTheme.colors.text} />
      </TouchableOpacity>
      
      <ModernText variant="h3" style={styles.headerTitle}>
        Add Field Details
      </ModernText>
      
      <View style={styles.headerSpacer} />
    </View>
  );

  const FormField = ({ 
    label, 
    placeholder, 
    value, 
    onChangeText, 
    multiline = false 
  }: {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    multiline?: boolean;
  }) => (
    <View style={styles.formField}>
      <ModernText variant="body" style={styles.fieldLabel}>
        {label}
      </ModernText>
      <TextInput
        style={[styles.textInput, multiline && styles.multilineInput]}
        placeholder={placeholder}
        placeholderTextColor={newTheme.colors.textMuted}
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
      />
    </View>
  );

  const DropdownField = ({ 
    label, 
    placeholder, 
    value, 
    options, 
    onSelect,
    isOpen,
    onToggle 
  }: {
    label: string;
    placeholder: string;
    value: string;
    options: string[];
    onSelect: (value: string) => void;
    isOpen: boolean;
    onToggle: () => void;
  }) => (
    <View style={styles.formField}>
      <ModernText variant="body" style={styles.fieldLabel}>
        {label}
      </ModernText>
      <TouchableOpacity style={styles.dropdown} onPress={onToggle}>
        <ModernText 
          variant="body" 
          style={{
            ...styles.dropdownText,
            ...((!value) && styles.placeholderText)
          }}
        >
          {value || placeholder}
        </ModernText>
        <Ionicons 
          name={isOpen ? "chevron-up" : "chevron-down"} 
          size={20} 
          color={newTheme.colors.textMuted} 
        />
      </TouchableOpacity>
      
      {isOpen && (
        <View style={styles.dropdownOptions}>
          {options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={styles.dropdownOption}
              onPress={() => {
                onSelect(option);
                onToggle();
              }}
            >
              <ModernText variant="body" style={styles.dropdownOptionText}>
                {option}
              </ModernText>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );

  const LocationField = () => (
    <View style={styles.formField}>
      <ModernText variant="body" style={styles.fieldLabel}>
        Location
      </ModernText>
      <TouchableOpacity style={styles.locationButton}>
        <Ionicons name="location" size={20} color={newTheme.colors.primary} />
        <ModernText variant="body" style={styles.locationText}>
          Tap to select on map
        </ModernText>
        <Ionicons name="chevron-forward" size={20} color={newTheme.colors.textMuted} />
      </TouchableOpacity>
    </View>
  );

  const validateAndSaveField = () => {
    // Validate required fields
    if (!formData.fieldName.trim()) {
      Alert.alert('Required Field', 'Please enter a field name');
      return false;
    }
    if (!formData.fieldSize.trim()) {
      Alert.alert('Required Field', 'Please enter the field size');
      return false;
    }

    // Create field object
    const newField = {
      name: formData.fieldName.trim(),
      crop: formData.currentCrop || 'Not specified',
      area: `${formData.fieldSize} ${formData.unit}`,
      status: 'active' as const,
      soilType: formData.irrigationType,
      notes: formData.location,
    };

    // Save field to store
    addField(newField);
    return true;
  };

  const handlePredict = () => {
    if (validateAndSaveField()) {
      Alert.alert(
        'Field Added Successfully!',
        'Your field has been added to your fields list. Would you like to get crop recommendations?',
        [
          {
            text: 'Go to Fields',
            onPress: () => navigation.navigate('MainApp', { screen: 'Fields' })
          },
          {
            text: 'Get Recommendations',
            onPress: () => navigation.navigate('CropRecommendation', { fieldData: formData })
          }
        ]
      );
    }
  };

  const handleSaveOnly = () => {
    if (validateAndSaveField()) {
      Alert.alert(
        'Field Saved!',
        'Your field has been added successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack()
          }
        ]
      );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <FormField
          label="Field Name"
          placeholder="e.g., Main Farm"
          value={formData.fieldName}
          onChangeText={(text) => setFormData(prev => ({ ...prev, fieldName: text }))}
        />

        <View style={styles.sizeRow}>
          <View style={styles.sizeField}>
            <ModernText variant="body" style={styles.fieldLabel}>
              Field Size
            </ModernText>
            <TextInput
              style={styles.textInput}
              placeholder="e.g., 5"
              placeholderTextColor={newTheme.colors.textMuted}
              value={formData.fieldSize}
              onChangeText={(text) => setFormData(prev => ({ ...prev, fieldSize: text }))}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.unitField}>
            <ModernText variant="body" style={styles.fieldLabel}>
              Unit
            </ModernText>
            <TouchableOpacity 
              style={styles.dropdown} 
              onPress={() => setShowUnitDropdown(!showUnitDropdown)}
            >
              <ModernText variant="body" style={styles.dropdownText}>
                {formData.unit}
              </ModernText>
              <Ionicons 
                name={showUnitDropdown ? "chevron-up" : "chevron-down"} 
                size={20} 
                color={newTheme.colors.textMuted} 
              />
            </TouchableOpacity>
            
            {showUnitDropdown && (
              <View style={styles.dropdownOptions}>
                {units.map((unit, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setFormData(prev => ({ ...prev, unit }));
                      setShowUnitDropdown(false);
                    }}
                  >
                    <ModernText variant="body" style={styles.dropdownOptionText}>
                      {unit}
                    </ModernText>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        <DropdownField
          label="Irrigation Type"
          placeholder="Select type..."
          value={formData.irrigationType}
          options={irrigationTypes}
          onSelect={(value) => setFormData(prev => ({ ...prev, irrigationType: value }))}
          isOpen={showIrrigationDropdown}
          onToggle={() => setShowIrrigationDropdown(!showIrrigationDropdown)}
        />

        <DropdownField
          label="Current Crop (Optional)"
          placeholder="Select crop..."
          value={formData.currentCrop}
          options={crops}
          onSelect={(value) => setFormData(prev => ({ ...prev, currentCrop: value }))}
          isOpen={showCropDropdown}
          onToggle={() => setShowCropDropdown(!showCropDropdown)}
        />

        <LocationField />

        <View style={styles.buttonContainer}>
          <ModernButton
            title="💾 Save Field"
            onPress={handleSaveOnly}
            style={styles.saveButton}
            variant="secondary"
          />
          
          <ModernButton
            title="🌱 Save & Get Recommendations"
            onPress={handlePredict}
            style={styles.predictButton}
            variant="primary"
          />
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
    backgroundColor: newTheme.colors.surfaceVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '600',
    marginHorizontal: 16,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  formField: {
    marginBottom: 24,
  },
  fieldLabel: {
    fontWeight: '500',
    marginBottom: 8,
    color: newTheme.colors.text,
  },
  textInput: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: newTheme.colors.text,
    fontFamily: newTheme.typography.primary,
  },
  multilineInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  sizeRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  sizeField: {
    flex: 2,
  },
  unitField: {
    flex: 1,
  },
  dropdown: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dropdownText: {
    fontSize: 16,
    color: newTheme.colors.text,
    fontFamily: newTheme.typography.primary,
  },
  placeholderText: {
    color: newTheme.colors.textMuted,
  },
  dropdownOptions: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 12,
    marginTop: 4,
    ...newTheme.shadows.base,
  },
  dropdownOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  dropdownOptionText: {
    fontSize: 16,
    color: newTheme.colors.text,
  },
  locationButton: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationText: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.textMuted,
  },
  buttonContainer: {
    marginTop: 32,
    marginBottom: 40,
    gap: 16,
  },
  saveButton: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: newTheme.colors.primary,
  },
  predictButton: {
    backgroundColor: newTheme.colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
  },
});