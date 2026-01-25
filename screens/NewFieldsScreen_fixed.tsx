import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
    View,
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import apiService from '../src/services/apiService';

// Responsive utilities
const { width: screenWidth, height: screenHeight } = Dimensions.get('window');
const scale = screenWidth / 375;
const heightScale = screenHeight / 812;

const normalize = (size: number) => {
  const newSize = size * scale;
  if (PixelRatio.get() < 2) {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 1;
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  }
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
  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  
  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(hp(5)))[0];

  const filteredFields = useMemo(() => {
    return fields.filter(field => {
      const matchesSearch = field.name.toLowerCase().includes(searchText.toLowerCase()) ||
                           field.crop.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus = filterStatus === 'all' || field.status === filterStatus;
      return matchesSearch && matchesStatus;
    });
  }, [fields, searchText, filterStatus]);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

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
      Alert.alert('Error', 'Failed to load fields');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [refreshing]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchFields();
  }, [fetchFields]);

  useFocusEffect(
    useCallback(() => {
      fetchFields();
    }, [fetchFields])
  );

  const FieldCard = ({ field, index }: { field: Field; index: number }) => {
    const cardAnim = useState(new Animated.Value(0))[0];
    
    React.useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View style={[
        viewMode === 'grid' ? styles.gridCard : styles.listCard,
        {
          opacity: cardAnim,
          transform: [{
            translateY: cardAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0]
            })
          }]
        }
      ]}>
        <TouchableOpacity
          style={styles.fieldCard}
          onPress={() => {
            setSelectedField(field._id);
            navigation?.navigate('FieldDetails', { field });
          }}
          activeOpacity={0.8}
        >
          {/* Field Header */}
          <View style={styles.fieldHeader}>
            <View style={styles.fieldTitleContainer}>
              <Text style={styles.fieldEmoji}>{getFieldEmoji(field.crop)}</Text>
              <View style={styles.fieldTitleText}>
                <Text style={styles.fieldName} numberOfLines={1}>{field.name}</Text>
                <Text style={styles.fieldCrop} numberOfLines={1}>{field.crop}</Text>
              </View>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(field.status) + '20' }]}>
              <Ionicons 
                name={getStatusIcon(field.status)} 
                size={normalize(12)} 
                color={getStatusColor(field.status)} 
              />
            </View>
          </View>

          {/* Field Stats */}
          <View style={styles.fieldStats}>
            <View style={styles.statItem}>
              <Ionicons name="resize-outline" size={normalize(14)} color={newTheme.colors.textSecondary} />
              <Text style={styles.statValue}>{field.area.value} {field.area.unit}</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="water-outline" size={normalize(14)} color={newTheme.colors.info} />
              <Text style={styles.statValue}>{field.irrigationType}</Text>
            </View>
          </View>

          {/* Field Footer */}
          <View style={styles.fieldFooter}>
            <Text style={styles.fieldDate}>Created {formatDate(field.createdAt)}</Text>
            <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(field.status) }]} />
          </View>

          {/* Field Progress Bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <Animated.View 
                style={[
                  styles.progressFill, 
                  { 
                    backgroundColor: getStatusColor(field.status),
                    width: cardAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', getFieldHealthPercentage(field.status)]
                    })
                  }
                ]} 
              />
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const getFieldHealthPercentage = (status: string) => {
    switch (status) {
      case 'healthy': return '85%';
      case 'warning': return '60%';
      case 'critical': return '30%';
      default: return '50%';
    }
  };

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
      'barley': '🌾',
      'oats': '🌾'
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <ModernText variant="h2" style={styles.title}>My Fields</ModernText>
        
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
      </Animated.View>

      <FlatList
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item._id}
        data={filteredFields}
        renderItem={({ item, index }) => <FieldCard field={item} index={index} />}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={`${viewMode}_${filteredFields.length}`}
        columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
        onRefresh={onRefresh}
        refreshing={refreshing}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="leaf-outline" size={wp(15)} color={newTheme.colors.textMuted} />
            <ModernText variant="h3" style={styles.emptyTitle}>No fields added yet</ModernText>
            <ModernText variant="body" color="secondary" style={styles.emptySubtitle}>
              Tap the + button to add your first field
            </ModernText>
          </View>
        )}
        ListHeaderComponent={
          filteredFields.length > 0 ? (
            <Text style={styles.sectionTitle}>
              {filteredFields.length} Field{filteredFields.length !== 1 ? 's' : ''}
            </Text>
          ) : null
        }
        ItemSeparatorComponent={() => <View style={{ height: wp(3) }} />}
      />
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
    ...newTheme.shadows.sm,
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
    ...newTheme.shadows.sm,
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
  gridCard: {
    width: (wp(100) - wp(12)) / 2,
    marginBottom: wp(4),
  },
  listCard: {
    width: '100%',
    marginBottom: wp(3),
  },
  fieldCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: normalize(16),
    padding: wp(4),
    ...newTheme.shadows.md,
    borderWidth: 1,
    borderColor: newTheme.colors.border + '20',
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: wp(3),
  },
  fieldTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fieldEmoji: {
    fontSize: normalize(20),
    marginRight: wp(3),
  },
  fieldTitleText: {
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
    marginBottom: wp(3),
  },
  fieldDate: {
    fontSize: normalize(11),
    color: newTheme.colors.textMuted,
  },
  statusIndicator: {
    width: normalize(8),
    height: normalize(8),
    borderRadius: normalize(4),
  },
  progressContainer: {
    marginTop: wp(2),
  },
  progressBar: {
    height: normalize(4),
    backgroundColor: newTheme.colors.background,
    borderRadius: normalize(2),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: normalize(2),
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
  sectionTitle: {
    fontSize: normalize(16),
    fontWeight: '600',
    color: newTheme.colors.textSecondary,
    marginBottom: wp(4),
    paddingHorizontal: wp(2),
  },
});