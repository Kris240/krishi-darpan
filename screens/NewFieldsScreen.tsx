import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface Field {
  id: string;
  name: string;
  crop: string;
  area: number;
  status: 'healthy' | 'warning' | 'critical';
  lastWatered: string;
  soilMoisture: number;
  temperature: number;
  plantingDate: string;
  expectedHarvest: string;
  image: string;
}

const mockFields: Field[] = [
  {
    id: '1',
    name: 'North Field',
    crop: 'Wheat',
    area: 25.5,
    status: 'healthy',
    lastWatered: '2 hours ago',
    soilMoisture: 75,
    temperature: 22,
    plantingDate: '2024-01-15',
    expectedHarvest: '2024-06-15',
    image: '🌾'
  },
  {
    id: '2',
    name: 'South Field',
    crop: 'Corn',
    area: 18.3,
    status: 'warning',
    lastWatered: '6 hours ago',
    soilMoisture: 45,
    temperature: 28,
    plantingDate: '2024-02-01',
    expectedHarvest: '2024-07-01',
    image: '🌽'
  },
  {
    id: '3',
    name: 'East Field',
    crop: 'Tomatoes',
    area: 12.0,
    status: 'critical',
    lastWatered: '12 hours ago',
    soilMoisture: 25,
    temperature: 32,
    plantingDate: '2024-01-20',
    expectedHarvest: '2024-05-20',
    image: '🍅'
  }
];

export default function NewFieldsScreen() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedField, setSelectedField] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return newTheme.colors.success;
      case 'warning': return newTheme.colors.warning;
      case 'critical': return newTheme.colors.danger;
      default: return newTheme.colors.textMuted;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return 'checkmark-circle';
      case 'warning': return 'warning';
      case 'critical': return 'alert-circle';
      default: return 'help-circle';
    }
  };

  const handleWaterField = (fieldId: string, fieldName: string) => {
    Alert.alert(
      'Water Field',
      `Start irrigation for ${fieldName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Water Now', style: 'default', onPress: () => {
          Alert.alert('Success', `Watering ${fieldName} started!`);
        }}
      ]
    );
  };

  const FieldCard = ({ field }: { field: Field }) => {
    return (
      <ModernCard style={viewMode === 'list' ? styles.fieldCardList : styles.fieldCard}>
        <View style={styles.fieldHeader}>
          <View style={styles.fieldTitleRow}>
            <ModernText style={styles.fieldEmoji}>{field.image}</ModernText>
            <View style={styles.fieldInfo}>
              <ModernText variant="h3" style={styles.fieldName}>{field.name}</ModernText>
              <ModernText variant="body" color="secondary">{field.crop} • {field.area} acres</ModernText>
            </View>
          </View>
          
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(field.status) }]}>
            <Ionicons 
              name={getStatusIcon(field.status) as any} 
              size={16} 
              color={newTheme.colors.surface} 
            />
          </View>
        </View>

        <View style={styles.fieldMetrics}>
          <View style={styles.metric}>
            <Ionicons name="water" size={20} color={newTheme.colors.primary} />
            <ModernText variant="caption" color="secondary">Soil Moisture</ModernText>
            <ModernText variant="h4">{field.soilMoisture}%</ModernText>
          </View>
          
          <View style={styles.metric}>
            <Ionicons name="thermometer" size={20} color={newTheme.colors.accent} />
            <ModernText variant="caption" color="secondary">Temperature</ModernText>
            <ModernText variant="h4">{field.temperature}°C</ModernText>
          </View>
          
          <View style={styles.metric}>
            <Ionicons name="time" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="caption" color="secondary">Last Watered</ModernText>
            <ModernText variant="caption">{field.lastWatered}</ModernText>
          </View>
        </View>

        <View style={styles.fieldActions}>
          <ModernButton
            title="Water"
            variant="primary"
            size="sm"
            icon="water"
            onPress={() => handleWaterField(field.id, field.name)}
            style={styles.actionButton}
          />
          <ModernButton
            title="Monitor"
            variant="outline"
            size="sm"
            icon="analytics"
            onPress={() => setSelectedField(field.id)}
            style={styles.actionButton}
          />
        </View>
      </ModernCard>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ModernText variant="h1" style={styles.title}>My Fields</ModernText>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'grid' && styles.viewModeActive]}
            onPress={() => setViewMode('grid')}
          >
            <Ionicons name="grid" size={20} color={viewMode === 'grid' ? newTheme.colors.surface : newTheme.colors.textMuted} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'list' && styles.viewModeActive]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons name="list" size={20} color={viewMode === 'list' ? newTheme.colors.surface : newTheme.colors.textMuted} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.addButton}>
            <Ionicons name="add" size={24} color={newTheme.colors.surface} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={viewMode === 'grid' ? styles.gridContainer : styles.listContainer}>
          {mockFields.map((field) => (
            <FieldCard key={field.id} field={field} />
          ))}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    backgroundColor: newTheme.colors.surface,
    ...newTheme.shadows.sm,
  },
  title: {
    color: newTheme.colors.text,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  viewModeButton: {
    padding: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.background,
  },
  viewModeActive: {
    backgroundColor: newTheme.colors.primary,
  },
  addButton: {
    padding: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.md,
    backgroundColor: newTheme.colors.primary,
    marginLeft: newTheme.spacing[3],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: newTheme.spacing[4],
    justifyContent: 'space-between',
  },
  listContainer: {
    gap: newTheme.spacing[4],
  },
  fieldCard: {
    padding: newTheme.spacing[6],
    marginBottom: 0,
  },
  fieldCardList: {
    width: '100%',
    padding: newTheme.spacing[6],
    marginBottom: 0,
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[4],
  },
  fieldTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fieldEmoji: {
    fontSize: 32,
    marginRight: newTheme.spacing[4],
  },
  fieldInfo: {
    flex: 1,
  },
  fieldName: {
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[2],
  },
  statusBadge: {
    padding: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[4],
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: newTheme.colors.border,
  },
  metric: {
    alignItems: 'center',
    flex: 1,
    gap: newTheme.spacing[2],
  },
  fieldActions: {
    flexDirection: 'row',
    gap: newTheme.spacing[4],
  },
  actionButton: {
    flex: 1,
  },
});