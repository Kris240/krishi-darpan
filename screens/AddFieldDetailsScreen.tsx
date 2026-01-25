import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernButton, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import apiService from '../src/services/apiService';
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
// Extended crop list for better search options
const crops = [
  'Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Corn', 'Soybean', 'Tomato', 'Potato',
  'Barley', 'Gram', 'Mustard', 'Groundnut', 'Moong', 'Maize', 'Okra', 'Onion',
  'Brinjal', 'Cucumber', 'Cabbage', 'Cauliflower', 'Pea', 'Sunflower', 'Millet',
  'Sesame', 'Lentil', 'Bitter Gourd', 'Turmeric', 'Ginger', 'Garlic', 'Chilli'
];

// Map frontend irrigation types to backend enum values
const mapIrrigationType = (irrigationType: string): string => {
  const mapping: Record<string, string> = {
    'Drip Irrigation': 'drip',
    'Sprinkler': 'sprinkler', 
    'Flood Irrigation': 'flood',
    'Rainfed': 'rainfed',
    '': 'rainfed' // default
  };
  return mapping[irrigationType] || 'rainfed';
};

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
  const [isLoading, setIsLoading] = useState(false);
  
  // New state for crop search
  const [cropSearchQuery, setCropSearchQuery] = useState('');
  const [filteredCrops, setFilteredCrops] = useState<string[]>([]);
  const [showCropResults, setShowCropResults] = useState(false);

  // Filter crops based on search query
  useEffect(() => {
    // We need a small delay to prevent keyboard from dismissing during typing
    const filterTimer = setTimeout(() => {
      // Don't show results if the query is empty
      if (cropSearchQuery.trim() === '') {
        setFilteredCrops([]);
        setShowCropResults(false);
        return;
      }
      
      // If the search query exactly matches the selected crop, don't show the dropdown
      if (cropSearchQuery === formData.currentCrop) {
        setFilteredCrops([]);
        setShowCropResults(false);
        return;
      }
      
      const query = cropSearchQuery.toLowerCase();
      const filtered = crops.filter(crop => 
        crop.toLowerCase().includes(query)
      );
      setFilteredCrops(filtered);
      setShowCropResults(true);
    }, 100); // Small delay to avoid UI flickering and keyboard dismissal
    
    return () => clearTimeout(filterTimer);
  }, [cropSearchQuery, formData.currentCrop]);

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
    multiline = false,
    keyboardType = 'default'
  }: {
    label: string;
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    multiline?: boolean;
    keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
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
        keyboardType={keyboardType}
        returnKeyType="next"
        blurOnSubmit={false}
        autoCapitalize="sentences"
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
      <TouchableOpacity 
        style={styles.dropdown} 
        onPress={() => {
          Keyboard.dismiss();
          onToggle();
        }}
      >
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
  
  // New component for crop search with fixed structure
  const CropSearchField = () => {
    // Create a ref for the TextInput to manage focus
    const inputRef = React.useRef<TextInput>(null);
    
    // Local state to track if we should show the dropdown
    const handleSelectCrop = (crop: string) => {
      // Update form data with the selected crop
      setFormData(prev => ({ ...prev, currentCrop: crop }));
      // Set the search query to the selected crop (so it shows in the input)
      setCropSearchQuery(crop);
      // Hide the results dropdown
      setShowCropResults(false);
      
      // On iOS we'll keep the keyboard open, on Android we can dismiss it
      if (Platform.OS !== 'ios') {
        Keyboard.dismiss();
      } else {
        // For iOS, just blur the input instead of dismissing keyboard
        inputRef.current?.blur();
        // Set a timeout to re-focus if needed for continuous input
        setTimeout(() => {
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }, 50);
      }
    };

    // Handle input focus
    const handleInputFocus = () => {
      // If there's already a selected crop (in the search box), show the dropdown
      if (formData.currentCrop && cropSearchQuery === formData.currentCrop) {
        setCropSearchQuery('');
      }
    };

    return (
      <View style={styles.formField}>
        <ModernText variant="body" style={styles.fieldLabel}>
          Current Crop
        </ModernText>
        
        <View style={[
            styles.searchContainer, 
            formData.currentCrop && cropSearchQuery === formData.currentCrop ? styles.selectedSearchContainer : null
          ]}>
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="Search for crops..."
            placeholderTextColor={newTheme.colors.textMuted}
            value={cropSearchQuery || formData.currentCrop}
            onChangeText={setCropSearchQuery}
            onFocus={handleInputFocus}
            returnKeyType="search"
            autoCapitalize="words"
            blurOnSubmit={false}
            autoCorrect={false}
            keyboardType="default"
            onSubmitEditing={() => {
              // If there's exactly one result, select it on submit
              if (filteredCrops.length === 1) {
                handleSelectCrop(filteredCrops[0]);
              }
            }}
          />
          {cropSearchQuery ? (
            <TouchableOpacity 
              style={styles.clearButton} 
              onPress={() => {
                setCropSearchQuery('');
                setFormData(prev => ({ ...prev, currentCrop: '' }));
                setShowCropResults(false);
                // Re-focus the input after clearing
                inputRef.current?.focus();
              }}
            >
              <Ionicons name="close-circle" size={20} color={newTheme.colors.textMuted} />
            </TouchableOpacity>
          ) : formData.currentCrop ? (
            <Ionicons name="checkmark-circle" size={20} color={newTheme.colors.success} />
          ) : (
            <Ionicons name="search" size={20} color={newTheme.colors.textMuted} />
          )}
        </View>
        
        {showCropResults && filteredCrops.length > 0 && (
          <View style={styles.dropdownOptions}>
            <View style={styles.resultsHeader}>
              <ModernText variant="caption" style={styles.resultsCount}>
                {filteredCrops.length} crops found
              </ModernText>
            </View>
            
            <ScrollView 
              style={{ maxHeight: 200 }}
              keyboardShouldPersistTaps="always"
              nestedScrollEnabled
              contentContainerStyle={{ paddingBottom: 8 }}
            >
              {filteredCrops.map((crop, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.dropdownOption}
                  onPress={() => handleSelectCrop(crop)}
                >
                  <ModernText variant="body" style={styles.dropdownOptionText}>
                    {crop}
                  </ModernText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}
        
        {showCropResults && filteredCrops.length === 0 && cropSearchQuery.trim() !== '' && (
          <View style={[styles.dropdownOptions, styles.noResultsContainer]}>
            <ModernText variant="body" style={styles.noResultsText}>
              No crops found. Try a different search term.
            </ModernText>
          </View>
        )}
      </View>
    );
  };

  const validateAndSaveField = async () => {
    // Validate required fields
    if (!formData.fieldName.trim()) {
      Alert.alert('Required Field', 'Please enter a field name');
      return false;
    }
    if (!formData.fieldSize.trim()) {
      Alert.alert('Required Field', 'Please enter the field size');
      return false;
    }

    try {
      setIsLoading(true);
      
      // Convert unit to backend expected format
      const unitMap: Record<string, string> = {
        'Acres': 'acre',
        'Hectares': 'hectare', 
        'Square Feet': 'acre', // Convert to acres for consistency
        'Square Meters': 'acre' // Convert to acres for consistency
      };

      // Convert area to acres if needed
      let areaValue = parseFloat(formData.fieldSize);
      if (formData.unit === 'Square Feet') {
        areaValue = areaValue / 43560; // 1 acre = 43,560 sq ft
      } else if (formData.unit === 'Square Meters') {
        areaValue = areaValue / 4047; // 1 acre ≈ 4,047 sq m
      }

      // Create field object for API
      const fieldData = {
        name: formData.fieldName.trim(),
        crop: formData.currentCrop || 'Not specified',
        variety: '', // Optional field
        area: {
          value: areaValue,
          unit: unitMap[formData.unit] || 'acre'
        },
        // location: temporarily omitted to avoid geo validation issues
        irrigationType: mapIrrigationType(formData.irrigationType),
        status: 'planning',
        notes: `Created via mobile app. Original area: ${formData.fieldSize} ${formData.unit}`
      };

      console.log('🌱 Creating field with data:', fieldData);

      // Save field via API
      const response = await apiService.createField(fieldData);
      
      if (response.success) {
        console.log('✅ Field created successfully:', response.data);
        
        // Also save to local store for immediate UI update
        const localField = {
          name: fieldData.name,
          crop: fieldData.crop,
          area: `${formData.fieldSize} ${formData.unit}`,
          status: 'active' as const,
          soilType: formData.irrigationType,
          notes: formData.location,
        };
        addField(localField);
        
        return true;
      } else {
        throw new Error(response.message || 'Failed to create field');
      }
    } catch (error) {
      console.error('❌ Error creating field:', error);
      Alert.alert(
        'Error',
        'Failed to save field. Please try again.',
        [{ text: 'OK' }]
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const handlePredict = async () => {
    const success = await validateAndSaveField();
    if (success) {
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

  const handleSaveOnly = async () => {
    const success = await validateAndSaveField();
    if (success) {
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
      <StatusBar barStyle="dark-content" backgroundColor={newTheme.colors.surface} translucent={false} />
      <Header />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 88 : 0}
        enabled={Platform.OS === "ios"}
      >
        <TouchableOpacity 
          style={{ flex: 1 }} 
          activeOpacity={1} 
          onPress={() => {
            // Only dismiss keyboard when explicitly tapping outside input fields
            // And only when dropdowns are showing - this prevents accidental dismissal
            // when just tapping around the screen while typing
            if (showCropResults || showUnitDropdown || showIrrigationDropdown) {
              Keyboard.dismiss();
              // Close all dropdowns when tapping outside
              setShowCropResults(false);
              setShowUnitDropdown(false);
              setShowIrrigationDropdown(false);
            }
          }}
        >
          <ScrollView 
            style={styles.content} 
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            keyboardDismissMode="interactive"
            contentContainerStyle={{ paddingBottom: 40 }}
          >
          <View style={styles.formField}>
            <ModernText variant="body" style={styles.fieldLabel}>
              Field Name
            </ModernText>
            <TextInput
              style={styles.textInput}
              placeholder="e.g., Main Farm"
              placeholderTextColor={newTheme.colors.textMuted}
              value={formData.fieldName}
              onChangeText={(text) => setFormData(prev => ({ ...prev, fieldName: text }))}
              returnKeyType="next"
              blurOnSubmit={false}
              autoCapitalize="words"
            />
          </View>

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
              returnKeyType="next"
              blurOnSubmit={false}
            />
          </View>

          <View style={styles.unitField}>
            <ModernText variant="body" style={styles.fieldLabel}>
              Unit
            </ModernText>
            <TouchableOpacity 
              style={styles.dropdown} 
              onPress={() => {
                Keyboard.dismiss();
                setShowUnitDropdown(!showUnitDropdown);
              }}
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

        {/* Replace Dropdown with Search Field for crops */}
        <CropSearchField />

        <View style={styles.buttonContainer}>
          <ModernButton
            title={isLoading ? "Saving..." : "💾 Save Field"}
            onPress={handleSaveOnly}
            style={styles.saveButton}
            variant="secondary"
            disabled={isLoading}
          />
          
          <ModernButton
            title={isLoading ? "Saving..." : "🌱 Save & Get Recommendations"}
            onPress={handlePredict}
            style={styles.predictButton}
            variant="primary"
            disabled={isLoading}
          />
        </View>
        </ScrollView>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 16,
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
  // New styles for crop search
  searchContainer: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  selectedSearchContainer: {
    backgroundColor: newTheme.colors.surfaceVariant,
    borderColor: newTheme.colors.primary,
    borderWidth: 1.5,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: newTheme.colors.text,
    fontFamily: newTheme.typography.primary,
    paddingRight: 8,
  },
  clearButton: {
    padding: 4,
    marginHorizontal: 2,
  },
  selectedCropContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: newTheme.colors.primary + '15', // Primary color with opacity
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 8,
  },
  selectedCropText: {
    color: newTheme.colors.primary,
    fontWeight: '500',
  },
  resultsHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
    backgroundColor: newTheme.colors.surfaceVariant,
  },
  resultsCount: {
    color: newTheme.colors.textMuted,
  },
  noResultsContainer: {
    padding: 16,
    alignItems: 'center',
  },
  noResultsText: {
    color: newTheme.colors.textMuted,
    fontStyle: 'italic',
  },
});