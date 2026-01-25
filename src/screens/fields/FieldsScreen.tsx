import { theme } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    RefreshControl,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { logger } from '../../utils/logger';

interface FieldsScreenProps {
  navigation: any;
}

interface Field {
  id: string;
  name: string;
  crop: string;
  area: number; // in acres
  health: 'Excellent' | 'Good' | 'Moderate' | 'Poor';
  healthScore: number; // 0-100
  ndvi: number;
  lastWatered: string;
  nextAction: string;
  temperature: number;
  humidity: number;
  soilMoisture: number;
  pestRisk: 'Low' | 'Medium' | 'High';
  diseaseRisk: 'Low' | 'Medium' | 'High';
  yieldPrediction: number; // tons per acre
  irrigationStatus: 'Active' | 'Scheduled' | 'Off';
  coordinates: {
    latitude: number;
    longitude: number;
  };
  image?: string;
}

const mockFields: Field[] = [
  {
    id: '1',
    name: 'North Field',
    crop: 'Wheat',
    area: 25.5,
    health: 'Excellent',
    healthScore: 92,
    ndvi: 0.85,
    lastWatered: '2024-01-15',
    nextAction: 'Fertilizer application in 3 days',
    temperature: 24,
    humidity: 65,
    soilMoisture: 78,
    pestRisk: 'Low',
    diseaseRisk: 'Low',
    yieldPrediction: 4.2,
    irrigationStatus: 'Scheduled',
    coordinates: { latitude: 40.7128, longitude: -74.0060 },
  },
  {
    id: '2',
    name: 'South Field',
    crop: 'Corn',
    area: 18.3,
    health: 'Good',
    healthScore: 78,
    ndvi: 0.72,
    lastWatered: '2024-01-14',
    nextAction: 'Pest monitoring required',
    temperature: 26,
    humidity: 72,
    soilMoisture: 65,
    pestRisk: 'Medium',
    diseaseRisk: 'Low',
    yieldPrediction: 6.8,
    irrigationStatus: 'Active',
    coordinates: { latitude: 40.7589, longitude: -73.9851 },
  },
  {
    id: '3',
    name: 'East Field',
    crop: 'Soybeans',
    area: 32.1,
    health: 'Moderate',
    healthScore: 65,
    ndvi: 0.58,
    lastWatered: '2024-01-13',
    nextAction: 'Irrigation needed today',
    temperature: 23,
    humidity: 80,
    soilMoisture: 45,
    pestRisk: 'Low',
    diseaseRisk: 'Medium',
    yieldPrediction: 2.9,
    irrigationStatus: 'Off',
    coordinates: { latitude: 40.6782, longitude: -73.9442 },
  },
];

const getHealthColor = (health: string): string => {
  switch (health) {
    case 'Excellent': return '#4CAF50';
    case 'Good': return '#8BC34A';
    case 'Moderate': return '#FF9800';
    case 'Poor': return '#F44336';
    default: return '#9E9E9E';
  }
};

const getRiskColor = (risk: string): string => {
  switch (risk) {
    case 'Low': return '#4CAF50';
    case 'Medium': return '#FF9800';
    case 'High': return '#F44336';
    default: return '#9E9E9E';
  }
};

export const FieldsScreen: React.FC<FieldsScreenProps> = ({ navigation }) => {
  const [fields, setFields] = useState<Field[]>(mockFields);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedView, setSelectedView] = useState<'list' | 'map'>('list');

  useEffect(() => {
    logger.info('FieldsScreen mounted');
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      logger.info('Fields data refreshed');
    } catch (error) {
      logger.error('Failed to refresh fields', error as Error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleFieldPress = (field: Field) => {
    logger.info('Field selected', { fieldId: field.id, fieldName: field.name });
    Alert.alert(
      field.name,
      `Crop: ${field.crop}\nHealth: ${field.health} (${field.healthScore}%)\nArea: ${field.area} acres\n\nDetailed field management coming soon!`,
      [{ text: 'OK' }]
    );
  };

  const handleAddField = () => {
    logger.info('Add field button pressed');
    Alert.alert(
      'Add New Field',
      'Field creation wizard coming soon! This will include:\n• GPS boundary mapping\n• Crop selection\n• Soil analysis setup\n• Irrigation planning',
      [{ text: 'OK' }]
    );
  };

  const handleIrrigationControl = (field: Field) => {
    logger.info('Irrigation control accessed', { fieldId: field.id });
    Alert.alert(
      'Irrigation Control',
      `Control irrigation for ${field.name}:\n• Current status: ${field.irrigationStatus}\n• Soil moisture: ${field.soilMoisture}%\n• Last watered: ${field.lastWatered}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Start Irrigation', onPress: () => {
          logger.info('Irrigation started', { fieldId: field.id });
          Alert.alert('Success', 'Irrigation started successfully!');
        }},
      ]
    );
  };

  const renderFieldCard = (field: Field) => (
    <TouchableOpacity
      key={field.id}
      style={styles.fieldCard}
      onPress={() => handleFieldPress(field)}
      activeOpacity={0.7}
    >
      <View style={styles.fieldHeader}>
        <View style={styles.fieldInfo}>
          <Text style={styles.fieldName}>{field.name}</Text>
          <Text style={styles.fieldCrop}>{field.crop} • {field.area} acres</Text>
        </View>
        <View style={[styles.healthBadge, { backgroundColor: getHealthColor(field.health) }]}>
          <Text style={styles.healthText}>{field.healthScore}%</Text>
        </View>
      </View>

      <View style={styles.fieldMetrics}>
        <View style={styles.metricItem}>
          <Ionicons name="leaf-outline" size={16} color={theme.colors.primary} />
          <Text style={styles.metricLabel}>NDVI</Text>
          <Text style={styles.metricValue}>{field.ndvi}</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="water-outline" size={16} color="#2196F3" />
          <Text style={styles.metricLabel}>Moisture</Text>
          <Text style={styles.metricValue}>{field.soilMoisture}%</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="thermometer-outline" size={16} color="#FF9800" />
          <Text style={styles.metricLabel}>Temp</Text>
          <Text style={styles.metricValue}>{field.temperature}°C</Text>
        </View>
        <View style={styles.metricItem}>
          <Ionicons name="trending-up-outline" size={16} color="#9C27B0" />
          <Text style={styles.metricLabel}>Yield</Text>
          <Text style={styles.metricValue}>{field.yieldPrediction}t/a</Text>
        </View>
      </View>

      <View style={styles.fieldStatus}>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Pest Risk</Text>
          <View style={[styles.riskBadge, { backgroundColor: getRiskColor(field.pestRisk) }]}>
            <Text style={styles.riskText}>{field.pestRisk}</Text>
          </View>
        </View>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Disease Risk</Text>
          <View style={[styles.riskBadge, { backgroundColor: getRiskColor(field.diseaseRisk) }]}>
            <Text style={styles.riskText}>{field.diseaseRisk}</Text>
          </View>
        </View>
      </View>

      <View style={styles.fieldActions}>
        <Text style={styles.nextAction}>{field.nextAction}</Text>
        <TouchableOpacity
          style={styles.irrigationButton}
          onPress={() => handleIrrigationControl(field)}
        >
          <Ionicons name="water" size={16} color="#FFFFFF" />
          <Text style={styles.irrigationButtonText}>Irrigation</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Fields</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddField}
        >
          <Ionicons name="add" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.viewToggle}>
        <TouchableOpacity
          style={[styles.toggleButton, selectedView === 'list' && styles.activeToggle]}
          onPress={() => setSelectedView('list')}
        >
          <Ionicons name="list-outline" size={20} color={selectedView === 'list' ? '#FFFFFF' : theme.colors.mediumGray} />
          <Text style={[styles.toggleText, selectedView === 'list' && styles.activeToggleText]}>List</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleButton, selectedView === 'map' && styles.activeToggle]}
          onPress={() => setSelectedView('map')}
        >
          <Ionicons name="map-outline" size={20} color={selectedView === 'map' ? '#FFFFFF' : theme.colors.mediumGray} />
          <Text style={[styles.toggleText, selectedView === 'map' && styles.activeToggleText]}>Map</Text>
        </TouchableOpacity>
      </View>

      {selectedView === 'map' ? (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={64} color={theme.colors.mediumGray} />
          <Text style={styles.mapPlaceholderText}>Map view coming soon!</Text>
          <Text style={styles.mapPlaceholderSubtext}>
            Interactive field mapping with GPS boundaries, satellite imagery, and real-time monitoring.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.summaryCards}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>{fields.length}</Text>
              <Text style={styles.summaryLabel}>Total Fields</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>
                {fields.reduce((sum, field) => sum + field.area, 0).toFixed(1)}
              </Text>
              <Text style={styles.summaryLabel}>Total Acres</Text>
            </View>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>
                {Math.round(fields.reduce((sum, field) => sum + field.healthScore, 0) / fields.length)}%
              </Text>
              <Text style={styles.summaryLabel}>Avg Health</Text>
            </View>
          </View>

          <View style={styles.fieldsContainer}>
            {fields.map(renderFieldCard)}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.darkText,
  },
  addButton: {
    padding: 8,
  },
  viewToggle: {
    flexDirection: 'row',
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  activeToggle: {
    backgroundColor: theme.colors.primary,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.mediumGray,
  },
  activeToggleText: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  summaryCards: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 14,
    color: theme.colors.mediumGray,
    textAlign: 'center',
  },
  fieldsContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
  fieldCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 0,
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  fieldInfo: {
    flex: 1,
  },
  fieldName: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginBottom: 4,
  },
  fieldCrop: {
    fontSize: 14,
    color: theme.colors.mediumGray,
  },
  healthBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  healthText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  fieldMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    color: theme.colors.mediumGray,
    marginTop: 4,
    marginBottom: 2,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.darkText,
  },
  fieldStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statusItem: {
    flex: 1,
    marginRight: 8,
  },
  statusLabel: {
    fontSize: 12,
    color: theme.colors.mediumGray,
    marginBottom: 6,
  },
  riskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  riskText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  fieldActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextAction: {
    flex: 1,
    fontSize: 14,
    color: theme.colors.mediumGray,
    marginRight: 12,
  },
  irrigationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2196F3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    gap: 6,
  },
  irrigationButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  mapPlaceholderText: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.mediumGray,
    marginTop: 16,
    marginBottom: 8,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: theme.colors.mediumGray,
    textAlign: 'center',
    lineHeight: 20,
  },
});
