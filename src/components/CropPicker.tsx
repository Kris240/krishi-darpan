import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
    ViewStyle,
} from 'react-native';
import { CurrentCrop } from '../store/useAppStore';
import { logger } from '../utils/logger';

// Import crops data
import cropsData from '../../assets/crops.json';

interface CropPickerProps {
  currentCrop: CurrentCrop | null;
  onCropChange: (crop: CurrentCrop) => void;
  style?: ViewStyle;
}

export const CropPicker: React.FC<CropPickerProps> = ({
  currentCrop,
  onCropChange,
  style,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [otherCropText, setOtherCropText] = useState('');
  const [filteredCrops, setFilteredCrops] = useState<string[]>(cropsData);

  // Filter crops based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredCrops(cropsData);
    } else {
      const filtered = cropsData.filter(crop =>
        crop.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCrops(filtered);
    }
  }, [searchQuery]);

  // Initialize other crop text if current crop is "Other"
  useEffect(() => {
    if (currentCrop?.selection === 'Other' && currentCrop.otherText) {
      setOtherCropText(currentCrop.otherText);
      setShowOtherInput(true);
    }
  }, [currentCrop]);

  const handleCropSelect = (cropName: string) => {
    if (cropName === 'Other') {
      setShowOtherInput(true);
      setModalVisible(false);
      return;
    }

    // Check if crop is in our supported list (case-insensitive)
    const isSupported = cropsData.some(
      crop => crop.toLowerCase() === cropName.toLowerCase()
    );

    const newCrop: CurrentCrop = {
      selection: cropName,
      isSupported,
    };

    onCropChange(newCrop);
    setModalVisible(false);
    setShowOtherInput(false);

    logger.info('crop_selected', {
      crop: cropName,
      isSupported,
      source: 'predefined_list',
    });
  };

  const handleOtherCropSave = () => {
    const trimmedText = otherCropText.trim();
    
    if (!trimmedText) {
      Alert.alert('Error', 'Please enter a crop name');
      return;
    }

    // Normalize and check against crops list
    const normalizedInput = normalizeString(trimmedText);
    const matchedCrop = cropsData.find(crop => 
      normalizeString(crop) === normalizedInput
    );

    if (matchedCrop) {
      // Found a match in our supported crops
      const newCrop: CurrentCrop = {
        selection: matchedCrop,
        isSupported: true,
      };
      
      onCropChange(newCrop);
      setShowOtherInput(false);
      setOtherCropText('');

      logger.info('crop_selected', {
        crop: matchedCrop,
        isSupported: true,
        source: 'other_input_matched',
        originalInput: trimmedText,
      });
    } else {
      // Not in our supported list
      const newCrop: CurrentCrop = {
        selection: 'Other',
        otherText: trimmedText,
        isSupported: false,
      };
      
      onCropChange(newCrop);
      setShowOtherInput(false);
      setOtherCropText('');

      // Show non-blocking toast
      Alert.alert(
        'Crop Not Supported',
        "We can't support this crop yet. Some features may be limited.",
        [{ text: 'OK' }]
      );

      logger.info('crop_selected', {
        crop: 'Other',
        cropText: trimmedText,
        isSupported: false,
        source: 'other_input_unsupported',
      });
    }
  };

  const renderCropItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.cropItem}
      onPress={() => handleCropSelect(item)}
    >
      <Text style={styles.cropText}>{item}</Text>
      {currentCrop?.selection === item && (
        <Ionicons name="checkmark" size={20} color="#1C7C54" />
      )}
    </TouchableOpacity>
  );

  const getDisplayText = () => {
    if (!currentCrop) {
      return 'Select crop';
    }
    
    if (currentCrop.selection === 'Other' && currentCrop.otherText) {
      return currentCrop.otherText;
    }
    
    return currentCrop.selection;
  };

  const getStatusColor = () => {
    if (!currentCrop) return '#666666';
    return currentCrop.isSupported ? '#1C7C54' : '#FF9800';
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Current Crop</Text>
        
        <TouchableOpacity
          style={styles.selector}
          onPress={() => setModalVisible(true)}
        >
          <View style={styles.selectorContent}>
            <Text style={[styles.selectorText, { color: getStatusColor() }]}>
              {getDisplayText()}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#666666" />
          </View>
        </TouchableOpacity>

        {currentCrop && !currentCrop.isSupported && (
          <View style={styles.warningContainer}>
            <Ionicons name="warning" size={16} color="#FF9800" />
            <Text style={styles.warningText}>
              Limited support for this crop
            </Text>
          </View>
        )}

        {/* Other Crop Input Modal */}
        <Modal
          visible={showOtherInput}
          transparent
          animationType="fade"
          onRequestClose={() => {
            setShowOtherInput(false);
            setOtherCropText('');
          }}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.otherInputContainer}>
              <Text style={styles.otherInputTitle}>Enter Crop Name</Text>
              
              <TextInput
                style={styles.otherInput}
                value={otherCropText}
                onChangeText={setOtherCropText}
                placeholder="e.g., Mustard, Sunflower"
                autoFocus
                autoCapitalize="words"
                returnKeyType="done"
                onSubmitEditing={handleOtherCropSave}
              />
              
              <View style={styles.otherInputActions}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setShowOtherInput(false);
                    setOtherCropText('');
                  }}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleOtherCropSave}
                >
                  <Text style={styles.saveButtonText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Crop Selection Modal */}
        <Modal
          visible={modalVisible}
          animationType="slide"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Crop</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#666666" />
              </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#666666" />
              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search crops..."
                placeholderTextColor="#666666"
              />
            </View>

            <FlatList
              data={[...filteredCrops, 'Other']}
              renderItem={renderCropItem}
              keyExtractor={(item) => item}
              style={styles.cropList}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </Modal>
      </View>
    </View>
  );
};

// Helper function to normalize strings for comparison
function normalizeString(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/s$/, '') // Remove plural 's'
    .replace(/[^\w\s]/g, '') // Remove special characters
    .replace(/\s+/g, ' '); // Normalize whitespace
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2A2E',
    marginBottom: 12,
  },
  selector: {
    borderWidth: 1,
    borderColor: '#E7ECE9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  selectorContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectorText: {
    fontSize: 16,
    fontWeight: '500',
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingHorizontal: 8,
  },
  warningText: {
    fontSize: 12,
    color: '#FF9800',
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  otherInputContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    width: '100%',
    maxWidth: 320,
  },
  otherInputTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2A2E',
    marginBottom: 16,
    textAlign: 'center',
  },
  otherInput: {
    borderWidth: 1,
    borderColor: '#E7ECE9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    marginBottom: 20,
  },
  otherInputActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E7ECE9',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '500',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#1C7C54',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E7ECE9',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1F2A2E',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#F6F7F6',
    borderRadius: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2A2E',
    marginLeft: 8,
  },
  cropList: {
    flex: 1,
  },
  cropItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  cropText: {
    fontSize: 16,
    color: '#1F2A2E',
  },
});