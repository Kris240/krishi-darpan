import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useRef, useState } from 'react';
// Option B (namespace + hooks);


import {
  Alert,
  Animated,
  Dimensions,
  FlatList,
  PixelRatio,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { useLanguage } from '../src/context/LanguageContext';
import apiService from '../src/services/apiService';
import { t } from '../src/utils/translations';

// Responsive utilities
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const scale = screenWidth / 375;

const normalize = (size: number) => {
  const newSize = size * scale;
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

const wp = (percentage: number) => {
  return (percentage * screenWidth) / 100;
};

const hp = (percentage: number) => {
  return (percentage * screenHeight) / 100;
};

interface Field {
  _id: string;
  name: string;
  crop: string;
  area: {
    value: number;
    unit: string;
  };
  status: string;
  irrigationType: string;
  createdAt: string;
  notes?: string;
}

export default function NewFieldsScreen({ navigation }: { navigation?: any }) {
  const { language } = useLanguage();
  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Fixed useCallback with proper dependencies
  const fetchFields = useCallback(async () => {
    if (refreshing) return;
    
    try {
      setLoading(!refreshing);
      console.log('🌾 Fetching fields...');
      const response = await apiService.getFields();
      
      if (response?.success && Array.isArray(response.data)) {
        console.log('✅ Fields fetched successfully:', response.data.length);
        setFields(response.data);
      } else {
        console.log('⚠️ No fields found or invalid response');
        setFields([]);
      }
    } catch (error) {
      console.error('❌ Error fetching fields:', error);
      Alert.alert(t('common', 'error', language), t('fields', 'failedToLoadFields', language));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [refreshing]); // ✅ Fixed: Added proper dependency

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchFields();
  }, [fetchFields]); // ✅ Fixed: Added fetchFields dependency

  useFocusEffect(
    useCallback(() => {
      fetchFields();
    }, [fetchFields]) // ✅ Fixed: Added fetchFields dependency
  );

  // 🗑️ Enhanced Field Deletion with detailed confirmation
  const deleteField = useCallback(async (fieldId: string, fieldName: string) => {
    Alert.alert(
      `🗑️ ${t('fields', 'deleteField', language)}`,
      `${t('fields', 'deleteFieldConfirm', language)}\n\n${t('common', 'actionCannotBeUndone', language)}`,
      [
        {
          text: t('common', 'cancel', language),
          style: 'cancel',
          onPress: () => console.log('❌ Field deletion cancelled')
        },
        {
          text: t('fields', 'deleteForever', language),
          style: 'destructive',
          onPress: async () => {
            try {
              console.log(`🗑️ Deleting field: ${fieldName} (${fieldId})`);
              
              // Show loading state
              setLoading(true);
              
              const response = await apiService.deleteField(fieldId);
              
              if (response?.success) {
                // Remove from local state with animation
                setFields(prevFields => prevFields.filter(f => f._id !== fieldId));
                
                // Success feedback with haptic
                Alert.alert(
                  `✅ ${t('fields', 'fieldDeleted', language)}`,
                  t('fields', 'fieldDeletedMessage', language),
                  [{ text: t('common', 'ok', language), style: 'default' }]
                );
                
                console.log('✅ Field deleted successfully');
              } else {
                throw new Error(response?.message || 'Failed to delete field');
              }
            } catch (error) {
              console.error('❌ Field deletion failed:', error);
              Alert.alert(
                `❌ ${t('common', 'error', language)}`, 
                `${t('common', 'operationFailed', language)}`,
                [{ text: t('common', 'ok', language), style: 'default' }]
              );
            } finally {
              setLoading(false);
            }
          }
        }
      ],
      { cancelable: true }
    );
  }, []);

  const getFieldEmoji = (crop: string) => {
    const cropEmojis: { [key: string]: string } = {
      'wheat': '🌾',
      'rice': '🌾',
      'corn': '🌽',
      'tomato': '🍅',
      'potato': '🥔',
      'carrot': '🥕',
      'onion': '🧅',
      'cotton': '🌿',
      'sugarcane': '🎋',
      'soybean': '🌱',
    };
    return cropEmojis[crop.toLowerCase()] || '🌱';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return newTheme.colors.success;
      case 'warning': return newTheme.colors.warning;
      case 'critical': return newTheme.colors.danger;
      default: return newTheme.colors.info;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy': return 'checkmark-circle';
      case 'warning': return 'warning';
      case 'critical': return 'alert-circle';
      default: return 'information-circle';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'healthy': return t('fields', 'healthy', language);
      case 'warning': return t('fields', 'warning', language);
      case 'critical': return t('fields', 'critical', language);
      default: return status;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return t('fields', 'yesterday', language);
    if (diffDays < 7) return `${diffDays} ${t('common', 'daysAgo', language)}`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} ${t('common', 'weeksAgo', language)}`;
    return date.toLocaleDateString();
  };

  const FieldCard = ({ field, index }: { field: Field; index: number }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    
    React.useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 80,
        useNativeDriver: true,
      }).start();
    }, [cardAnim, index]);

    const handlePressIn = () => {
      Animated.timing(scaleAnim, {
        toValue: 0.96,
        duration: 100,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }).start();
    };

    const soilMoisture = Math.floor(Math.random() * 40) + 60; // 60-100%
    const temperature = Math.floor(Math.random() * 10) + 25; // 25-35°C
    const expectedYield = (field.area.value * 0.15).toFixed(1); // Rough calculation
    
    return (
      <Animated.View style={[
        styles.modernFieldCard,
        {
          opacity: cardAnim,
          transform: [
            {
              translateY: cardAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0]
              })
            },
            { scale: scaleAnim }
          ]
        }
      ]}>
        <TouchableOpacity
          style={styles.cardTouchable}
          onPress={() => navigation?.navigate('FieldDetails', { field })}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={1}
        >
          {/* Beautiful gradient background */}
          <View style={[styles.gradientBackground, { 
            backgroundColor: getStatusColor(field.status) + '15' 
          }]} />
          
          {/* Farmer Avatar and Field Info */}
          <View style={styles.cardHeader}>
            <View style={styles.farmerAvatar}>
              <View style={styles.avatarImage}>
                <Text style={styles.avatarText}>
                  {field.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={[styles.statusIndicator, { 
                backgroundColor: getStatusColor(field.status) 
              }]} />
            </View>
            
            <View style={styles.fieldMainInfo}>
              <Text style={styles.fieldTitle} numberOfLines={1}>
                {field.name}
              </Text>
              <View style={styles.cropInfo}>
                <Text style={styles.cropName}>{getFieldEmoji(field.crop)} {field.crop}</Text>
                <Text style={styles.areaText}>{field.area.value} {field.area.unit}</Text>
              </View>
              <View style={styles.statusRow}>
                <View style={[styles.statusBadge, { 
                  backgroundColor: getStatusColor(field.status) + '20' 
                }]}>
                  <Ionicons 
                    name={getStatusIcon(field.status)} 
                    size={12} 
                    color={getStatusColor(field.status)} 
                  />
                  <Text style={[styles.statusText, { 
                    color: getStatusColor(field.status) 
                  }]}>
                    {getStatusText(field.status)}
                  </Text>
                </View>
              </View>
            </View>

            {/* Menu Button */}
            <TouchableOpacity
              style={styles.menuButton}
              onLongPress={() => {
                Alert.alert(
                  `${getFieldEmoji(field.crop)} ${field.name}`,
                  t('common', 'chooseAction', language),
                  [
                    { text: t('fields', 'viewDetails', language), onPress: () => navigation?.navigate('FieldDetails', { field }) },
                    { text: t('fields', 'editField', language), onPress: () => navigation?.navigate('AddFieldDetails', { field, mode: 'edit' }) },
                    { text: t('fields', 'viewAnalytics', language), onPress: () => navigation?.navigate('FieldAnalytics', { field }) },
                    { text: t('fields', 'shareField', language), onPress: () => console.log('Share field:', field.name) },
                    { text: t('common', 'delete', language), style: 'destructive', onPress: () => deleteField(field._id, field.name) },
                    { text: t('common', 'cancel', language), style: 'cancel' }
                  ]
                );
              }}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons name="ellipsis-vertical" size={normalize(18)} color={newTheme.colors.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Progress Section - now just Field Health: Good */}
          <View style={styles.progressSection}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressTitle}>{t('fields', 'Field Health', language)}</Text>
              <Text style={[styles.progressPercentage, { color: newTheme.colors.success, marginLeft: 8 }]}>Good</Text>
            </View>
          </View>

          {/* Time and Tasks Info */}
          <View style={styles.timeTasksRow}>
            <View style={styles.timeInfo}>
              <Ionicons name="time-outline" size={14} color={newTheme.colors.success} />
              <Text style={styles.timeText}>60d to harvest</Text>
            </View>
            <View style={styles.taskInfo}>
              <Ionicons name="water-outline" size={14} color={newTheme.colors.info} />
              <Text style={styles.taskText}>Today</Text>
            </View>
          </View>

          {/* Tasks Section */}
          <View style={styles.tasksSection}>
            <Text style={styles.tasksTitle}>{t('fields', 'tasks', language)}:</Text>
            <Text style={styles.tasksText}>{t('fields', 'Monitor Growth', language)}, {t('fields', 'Check Irrigation', language)}</Text>
          </View>

          {/* Metrics Grid */}
          <View style={styles.metricsGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>{t('fields', 'Soil Moisture', language)}</Text>
              <View style={styles.metricValue}>
                <View style={[styles.miniProgressBar, { backgroundColor: newTheme.colors.success + '20' }]}>
                  <View style={[styles.miniProgressFill, {
                    width: `${soilMoisture}%`,
                    backgroundColor: newTheme.colors.success
                  }]} />
                </View>
                <Text style={styles.metricText}>{soilMoisture}%</Text>
              </View>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Temperature</Text>
              <View style={styles.metricValue}>
                <Text style={[styles.metricText, { color: newTheme.colors.warning }]}>
                  {temperature}°C
                </Text>
              </View>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>{t('fields', 'Expected Yield', language)}</Text>
              <View style={styles.metricValue}>
                <Text style={styles.metricText}>{expectedYield} {t('fields', 'tons', language)}</Text>
              </View>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>{t('fields', 'Last Fertilized', language)}</Text>
              <View style={styles.metricValue}>
                <Text style={styles.metricText}>2 days ago</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, styles.editActionButton]}
              onPress={() => navigation?.navigate('AddFieldDetails', { field, mode: 'edit' })}
            >
              <Ionicons name="pencil-outline" size={16} color={newTheme.colors.primary} />
              <Text style={[styles.actionButtonText, { color: newTheme.colors.primary }]}>
                {t('common', 'edit', language)}
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[styles.actionButton, styles.deleteActionButton]}
              onPress={() => deleteField(field._id, field.name)}
            >
              <Ionicons name="trash-outline" size={16} color={newTheme.colors.danger} />
              <Text style={[styles.actionButtonText, { color: newTheme.colors.danger }]}>
                {t('common', 'delete', language)}
              </Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <ModernText variant="h2" style={styles.title}>{t('fields', 'myFields', language)}</ModernText>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'grid' && styles.viewModeActive]}
            onPress={() => setViewMode('grid')}
          >
            <Ionicons name="grid" size={normalize(20)} color={viewMode === 'grid' ? newTheme.colors.surface : newTheme.colors.textMuted} />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'list' && styles.viewModeActive]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons name="list" size={normalize(20)} color={viewMode === 'list' ? newTheme.colors.surface : newTheme.colors.textMuted} />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation?.navigate?.('AddFieldDetails')}
          >
            <Ionicons name="add" size={normalize(24)} color={newTheme.colors.surface} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        data={fields}
        renderItem={({ item, index }) => <FieldCard field={item} index={index} />}
        numColumns={1}
        onRefresh={onRefresh}
        refreshing={refreshing}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={wp(15)} color={newTheme.colors.textMuted} />
            <ModernText variant="h3" style={styles.emptyTitle}>{t('fields', 'noFields', language)}</ModernText>
            <ModernText variant="body" color="secondary" style={styles.emptySubtitle}>
              {t('fields', 'tapToAdd', language)}
            </ModernText>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: wp(3) }} />}
      />
      <FloatingChatbotButton />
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
    paddingHorizontal: wp(4),
    paddingTop: hp(2.5),
    paddingBottom: wp(3),
    backgroundColor: newTheme.colors.surface,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border + '20',
  },
  title: {
    color: newTheme.colors.text,
    fontSize: normalize(24),
    fontWeight: '700',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  viewModeButton: {
    padding: wp(3),
    borderRadius: normalize(12),
    backgroundColor: newTheme.colors.background,
    borderWidth: 1,
    borderColor: newTheme.colors.border + '40',
  },
  viewModeActive: {
    backgroundColor: newTheme.colors.primary,
    borderColor: newTheme.colors.primary,
  },
  addButton: {
    padding: wp(3),
    borderRadius: normalize(12),
    backgroundColor: newTheme.colors.primary,
    marginLeft: wp(2),
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: wp(4),
    paddingBottom: hp(10),
  },
  gridRow: {
    justifyContent: 'space-between',
    paddingHorizontal: wp(1),
  },
  fieldCard: {
    width: wp(42),
    marginBottom: wp(4),
  },
  cardContent: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: normalize(16),
    padding: wp(4),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    borderWidth: 1,
    borderColor: newTheme.colors.border + '20',
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: wp(3),
  },
  fieldInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fieldEmoji: {
    fontSize: normalize(20),
    marginRight: wp(3),
  },
  fieldDetails: {
    flex: 1,
  },
  fieldName: {
    fontSize: normalize(16),
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: normalize(2),
  },
  fieldCrop: {
    fontSize: normalize(13),
    color: newTheme.colors.textSecondary,
    textTransform: 'capitalize',
  },
  statusBadge: {
    borderRadius: normalize(12),
    padding: wp(2),
    minWidth: normalize(24),
    minHeight: normalize(24),
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldStats: {
    flexDirection: 'row',
    gap: wp(4),
    marginBottom: wp(3),
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1.5),
    flex: 1,
  },
  statValue: {
    fontSize: normalize(12),
    color: newTheme.colors.textSecondary,
    fontWeight: '500',
  },
  fieldFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(2),
  },
  editButton: {
    padding: wp(1.5),
    borderRadius: normalize(8),
    backgroundColor: newTheme.colors.primary + '10',
  },
  deleteButton: {
    padding: wp(1.5),
    borderRadius: normalize(8),
    backgroundColor: newTheme.colors.danger + '10',
  },
  menuButton: {
    position: 'absolute',
    top: wp(2),
    right: wp(2),
    padding: wp(2),
    borderRadius: normalize(8),
    backgroundColor: newTheme.colors.background + '80',
  },
  fieldDate: {
    fontSize: normalize(11),
    color: newTheme.colors.textMuted,
    flex: 1,
  },
  statusDot: {
    width: normalize(8),
    height: normalize(8),
    borderRadius: normalize(4),
  },
  
  // Modern Field Card Styles
  modernFieldCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: normalize(20),
    margin: wp(2),
    marginBottom: wp(4),
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    borderWidth: 1,
    borderColor: newTheme.colors.border + '20',
    overflow: 'hidden',
  },

  cardTouchable: {
    padding: wp(4),
  },

  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: hp(8),
    borderTopLeftRadius: normalize(20),
    borderTopRightRadius: normalize(20),
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: wp(4),
  },

  farmerAvatar: {
    position: 'relative',
    marginRight: wp(3),
  },

  avatarImage: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
    backgroundColor: newTheme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: newTheme.colors.surface,
  },

  avatarText: {
    fontSize: normalize(18),
    fontWeight: '700',
    color: newTheme.colors.primary,
  },

  statusIndicator: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: wp(4),
    height: wp(4),
    borderRadius: wp(2),
    borderWidth: 2,
    borderColor: newTheme.colors.surface,
  },

  fieldMainInfo: {
    flex: 1,
    marginTop: wp(1),
  },

  fieldTitle: {
    fontSize: normalize(18),
    fontWeight: '700',
    color: newTheme.colors.text,
    marginBottom: wp(1),
  },

  cropInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp(2),
  },

  cropName: {
    fontSize: normalize(14),
    color: newTheme.colors.textSecondary,
    marginRight: wp(3),
  },

  areaText: {
    fontSize: normalize(13),
    color: newTheme.colors.textMuted,
    backgroundColor: newTheme.colors.background,
    paddingHorizontal: wp(2),
    paddingVertical: wp(0.5),
    borderRadius: normalize(6),
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  statusText: {
    fontSize: normalize(12),
    fontWeight: '600',
  },

  // Progress Section
  progressSection: {
    marginBottom: wp(3),
  },

  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp(2),
  },

  progressTitle: {
    fontSize: normalize(14),
    fontWeight: '600',
    color: newTheme.colors.text,
  },

  progressPercentage: {
    fontSize: normalize(16),
    fontWeight: '700',
  },

  progressBarContainer: {
    height: hp(1),
    borderRadius: hp(0.5),
    overflow: 'hidden',
  },

  progressBar: {
    flex: 1,
    borderRadius: hp(0.5),
  },

  progressFill: {
    height: '100%',
    borderRadius: hp(0.5),
  },

  // Time and Tasks
  timeTasksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp(3),
  },

  timeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },

  timeText: {
    fontSize: normalize(12),
    color: newTheme.colors.success,
    fontWeight: '500',
  },

  taskInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },

  taskText: {
    fontSize: normalize(12),
    color: newTheme.colors.info,
    fontWeight: '500',
  },

  tasksSection: {
    marginBottom: wp(3),
  },

  tasksTitle: {
    fontSize: normalize(13),
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: wp(1),
  },

  tasksText: {
    fontSize: normalize(12),
    color: newTheme.colors.textSecondary,
    lineHeight: normalize(16),
  },

  // Metrics Grid
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: wp(3),
  },

  metricCard: {
    width: '48%',
    backgroundColor: newTheme.colors.background + '50',
    borderRadius: normalize(10),
    padding: wp(2.5),
    marginBottom: wp(2),
  },

  metricLabel: {
    fontSize: normalize(11),
    color: newTheme.colors.textMuted,
    marginBottom: wp(1),
  },

  metricValue: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  metricText: {
    fontSize: normalize(13),
    fontWeight: '600',
    color: newTheme.colors.text,
  },

  miniProgressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    marginRight: wp(2),
  },

  miniProgressFill: {
    height: '100%',
    borderRadius: 2,
  },

  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: wp(2),
  },

  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: wp(2.5),
    borderRadius: normalize(10),
    gap: wp(1.5),
  },

  editActionButton: {
    backgroundColor: newTheme.colors.primary + '15',
    borderWidth: 1,
    borderColor: newTheme.colors.primary + '30',
  },

  deleteActionButton: {
    backgroundColor: newTheme.colors.danger + '15',
    borderWidth: 1,
    borderColor: newTheme.colors.danger + '30',
  },

  actionButtonText: {
    fontSize: normalize(12),
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(8),
    paddingHorizontal: wp(8),
  },
  emptyTitle: {
    color: newTheme.colors.text,
    fontSize: normalize(18),
    fontWeight: '600',
    marginTop: wp(4),
    marginBottom: wp(2),
  },
  emptySubtitle: {
    textAlign: 'center',
    fontSize: normalize(14),
    lineHeight: normalize(20),
  },
});
