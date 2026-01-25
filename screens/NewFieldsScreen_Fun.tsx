import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useRef, useState } from 'react';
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
import newTheme from '../constants/newTheme';
import apiService from '../src/services/apiService';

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
  const [fields, setFields] = useState<Field[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedField, setSelectedField] = useState<string | null>(null);
  
  // Exciting animation values for maximum fun! 🎉
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(100)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const sparkleAnim = useRef(new Animated.Value(0)).current;

  // 🌟 AMAZING entrance animations with explosive effects!
  const startAnimations = useCallback(() => {
    Animated.parallel([
      // Epic fade in with sparkle
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      // Dramatic bounce from bottom
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 6,
        useNativeDriver: true,
      }),
      // Scale with BOUNCE effect
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 120,
        friction: 7,
        useNativeDriver: true,
      }),
      // Fun rotation for extra flair
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      // Sparkle animation
      Animated.timing(sparkleAnim, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // 🌟 Dynamic pulse for interactive elements
  const startPulseAnimation = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    ).start();
  }, []);

  // 🌟 Super fun crop emojis with categories!
  const getFieldEmoji = (crop: string) => {
    const cropEmojis: { [key: string]: string } = {
      // 🌾 Grains & Cereals - The foundation crops
      'wheat': '🌾', 'rice': '🌾', 'corn': '🌽', 'maize': '🌽', 'barley': '🌾', 'oats': '🌾',
      
      // 🍅 Vegetables - Nightshades (colorful family!)
      'tomato': '🍅', 'potato': '🥔', 'pepper': '🌶️', 'chili': '🌶️', 'eggplant': '🍆',
      
      // 🥕 Root vegetables (underground treasures!)
      'carrot': '🥕', 'onion': '🧅', 'garlic': '🧄', 'radish': '🥕', 'turnip': '🥕', 'beet': '🥕',
      
      // 🥬 Leafy greens (the healthy squad!)
      'cabbage': '🥬', 'lettuce': '🥬', 'broccoli': '🥦', 'cauliflower': '🥦', 'spinach': '🥬', 'kale': '🥬',
      
      // 🥒 Other vegetables
      'cucumber': '🥒', 'pumpkin': '🎃', 'squash': '🎃', 'zucchini': '🥒',
      
      // 🫘 Legumes (protein powerhouses!)
      'beans': '🫘', 'peas': '🫛', 'soybean': '🫘', 'chickpea': '🫛', 'lentil': '🫛',
      
      // 💰 Cash crops (money makers!)
      'cotton': '☁️', 'sugarcane': '🎋', 'sunflower': '🌻', 'tobacco': '🌿',
      
      // 🍓 Fruits (sweet rewards!)
      'banana': '🍌', 'apple': '🍎', 'orange': '🍊', 'grape': '🍇', 'strawberry': '🍓',
      'watermelon': '🍉', 'mango': '🥭', 'pineapple': '🍍',
      
      // ✨ Premium crops (luxury items!)
      'saffron': '🟡✨', 'vanilla': '🌟', 'cocoa': '🍫', 'coffee': '☕',
      
      // 🌱 Default fallback
      'default': '🌱'
    };
    
    const lowerCrop = crop.toLowerCase();
    return cropEmojis[lowerCrop] || cropEmojis['default'];
  };

  // 🎭 Field health with expressive emojis!
  const getFieldHealthEmoji = (status: string) => {
    const healthEmojis: { [key: string]: string } = {
      'excellent': '🌟✨', 'healthy': '💚', 'good': '😊', 
      'growing': '🌱💪', 'average': '😐', 'warning': '⚠️', 
      'attention': '👀', 'poor': '😟', 'critical': '🚨'
    };
    return healthEmojis[status.toLowerCase()] || '🌱';
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'excellent':
      case 'healthy':
      case 'good':
        return newTheme.colors.success;
      case 'growing':
      case 'planted':
        return newTheme.colors.primary;
      case 'attention':
      case 'warning':
        return newTheme.colors.warning;
      case 'poor':
      case 'critical':
        return newTheme.colors.danger;
      default:
        return newTheme.colors.info;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'excellent':
      case 'healthy':
      case 'good':
        return 'checkmark-circle';
      case 'growing':
      case 'planted':
        return 'leaf';
      case 'attention':
      case 'warning':
        return 'warning';
      case 'poor':
      case 'critical':
        return 'alert-circle';
      default:
        return 'information-circle';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Yesterday 📅';
    if (diffDays < 7) return `${diffDays} days ago 📅`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago 📅`;
    return date.toLocaleDateString();
  };

  const fetchFields = useCallback(async () => {
    if (refreshing) return;
    
    try {
      setLoading(true);
      console.log('🌾 Fetching fields with EXCITEMENT...');
      
      const response = await apiService.getFields();
      if (response && response.data && Array.isArray(response.data)) {
        console.log('✅ Fields fetched successfully:', response.data.length);
        setFields(response.data);
        startAnimations(); // 🎉 Trigger animations on successful load!
      } else {
        console.log('⚠️ No fields found or invalid response');
        setFields([]);
      }
    } catch (error) {
      console.error('❌ Error fetching fields:', error);
      Alert.alert('Oops! 😅', 'Could not fetch your amazing fields. Please try again!');
      setFields([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [refreshing, startAnimations]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchFields();
  }, [fetchFields]);

  useFocusEffect(
    useCallback(() => {
      fetchFields();
      startPulseAnimation();
    }, [fetchFields, startPulseAnimation])
  );

  // 🎨 EPIC Field Card Component with animations!
  const FieldCard = ({ field, index }: { field: Field; index: number }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const rotateAnim = useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
      // Staggered entrance animation for each card 🌟
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 120, // Each card appears 120ms after the previous
        useNativeDriver: true,
      }).start();
    }, [cardAnim, index]);

    const handlePressIn = () => {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const handlePressOut = () => {
      Animated.parallel([
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 200,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    };

    const rotateInterpolate = rotateAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '2deg']
    });

    return (
      <Animated.View style={[
        styles.fieldCard,
        {
          opacity: cardAnim,
          transform: [
            {
              translateY: cardAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [20, 0]
              })
            },
            { scale: scaleAnim },
            { rotate: rotateInterpolate }
          ]
        }
      ]}>
        <TouchableOpacity
          style={styles.cardContent}
          onPress={() => navigation?.navigate('FieldDetails', { field })}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.9}
        >
          {/* 🎨 Fun header with emoji and status */}
          <View style={styles.fieldHeader}>
            <View style={styles.fieldEmojiContainer}>
              <Text style={styles.fieldEmoji}>{getFieldEmoji(field.crop)}</Text>
              <Text style={styles.healthEmoji}>{getFieldHealthEmoji(field.status)}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(field.status) }]}>
              <Ionicons name={getStatusIcon(field.status) as any} size={12} color="white" />
              <Text style={styles.statusText}>{field.status}</Text>
            </View>
          </View>

          {/* 🌟 Field info with fun styling */}
          <View style={styles.fieldInfo}>
            <Text style={styles.fieldName}>{field.name} 🏞️</Text>
            <Text style={styles.cropName}>{field.crop} 🌿</Text>
            
            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <Ionicons name="resize-outline" size={14} color={newTheme.colors.textSecondary} />
                <Text style={styles.detailText}>
                  {field.area.value} {field.area.unit} 📏
                </Text>
              </View>
              
              <View style={styles.detailItem}>
                <Ionicons name="water-outline" size={14} color={newTheme.colors.textSecondary} />
                <Text style={styles.detailText}>{field.irrigationType} 💧</Text>
              </View>
            </View>

            <Text style={styles.dateText}>{formatDate(field.createdAt)}</Text>
          </View>

          {/* 🎨 Fun visual indicator */}
          <View style={styles.cardAccent} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // 🎉 Empty state with fun messaging
  const renderEmptyState = () => (
    <Animated.View style={[styles.emptyContainer, { 
      opacity: fadeAnim,
      transform: [{ scale: scaleAnim }]
    }]}>
      <Text style={styles.emptyEmoji}>🌾✨</Text>
      <Text style={styles.emptyTitle}>Your Fields Await! 🚀</Text>
      <Text style={styles.emptySubtitle}>
        Ready to start your farming adventure? Add your first field and watch your agricultural empire grow! 🌱➡️🌾
      </Text>
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <TouchableOpacity 
          style={styles.addFirstFieldButton}
          onPress={() => navigation?.navigate('AddFieldDetails')}
        >
          <Ionicons name="add-circle" size={24} color="white" />
          <Text style={styles.addFirstFieldText}>Add Your First Field! 🎯</Text>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View style={[
        styles.header,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }
      ]}>
        <View style={styles.headerTop}>
          <Text style={styles.title}>My Fields 🌾✨</Text>
          <Text style={styles.subtitle}>{fields.length} amazing fields! 🎉</Text>
        </View>
        
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'grid' && styles.viewModeActive]}
            onPress={() => setViewMode('grid')}
          >
            <Ionicons name="grid-outline" size={20} color={
              viewMode === 'grid' ? newTheme.colors.primary : newTheme.colors.textSecondary
            } />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.viewModeButton, viewMode === 'list' && styles.viewModeActive]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons name="list-outline" size={20} color={
              viewMode === 'list' ? newTheme.colors.primary : newTheme.colors.textSecondary
            } />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {fields.length === 0 ? (
        renderEmptyState()
      ) : (
        <Animated.View style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }]
          }
        ]}>
          <FlatList
            data={fields}
            keyExtractor={(item) => item._id}
            renderItem={({ item, index }) => (
              <FieldCard field={item} index={index} />
            )}
            numColumns={viewMode === 'grid' ? 2 : 1}
            key={viewMode} // Force re-render when changing view mode
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <Text>Pull to refresh... 🔄</Text>
            }
            onRefresh={onRefresh}
            refreshing={refreshing}
          />
        </Animated.View>
      )}

      {/* 🌟 Floating action button with pulse animation */}
      <Animated.View style={[
        styles.fabContainer,
        {
          transform: [
            { scale: pulseAnim },
            { rotate: rotateAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '360deg']
            })}
          ]
        }
      ]}>
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation?.navigate('AddFieldDetails')}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={28} color="white" />
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

// 🎨 Fun and vibrant styles!
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  header: {
    paddingHorizontal: wp(4),
    paddingVertical: hp(2),
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
    elevation: 2,
    shadowColor: newTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTop: {
    marginBottom: hp(1),
  },
  title: {
    fontSize: normalize(24),
    fontWeight: '700',
    color: newTheme.colors.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: normalize(14),
    color: newTheme.colors.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },
  headerActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp(2),
  },
  viewModeButton: {
    padding: wp(2),
    borderRadius: 8,
    backgroundColor: newTheme.colors.background,
    borderWidth: 1,
    borderColor: newTheme.colors.border,
  },
  viewModeActive: {
    backgroundColor: newTheme.colors.primaryLight,
    borderColor: newTheme.colors.primary,
  },
  content: {
    flex: 1,
  },
  listContainer: {
    padding: wp(2),
    paddingBottom: hp(10), // Space for FAB
  },
  fieldCard: {
    flex: 1,
    margin: wp(1),
    backgroundColor: newTheme.colors.surface,
    borderRadius: 16,
    elevation: 4,
    shadowColor: newTheme.colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  cardContent: {
    padding: wp(3),
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hp(1),
  },
  fieldEmojiContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  fieldEmoji: {
    fontSize: normalize(28),
  },
  healthEmoji: {
    fontSize: normalize(16),
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp(2),
    paddingVertical: hp(0.5),
    borderRadius: 12,
    gap: wp(1),
  },
  statusText: {
    fontSize: normalize(10),
    color: 'white',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  fieldInfo: {
    gap: hp(0.5),
  },
  fieldName: {
    fontSize: normalize(16),
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  cropName: {
    fontSize: normalize(14),
    color: newTheme.colors.primary,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp(0.5),
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: wp(1),
  },
  detailText: {
    fontSize: normalize(12),
    color: newTheme.colors.textSecondary,
  },
  dateText: {
    fontSize: normalize(11),
    color: newTheme.colors.textTertiary,
    marginTop: hp(0.5),
  },
  cardAccent: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: wp(1),
    height: '100%',
    backgroundColor: newTheme.colors.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp(8),
  },
  emptyEmoji: {
    fontSize: normalize(64),
    marginBottom: hp(2),
  },
  emptyTitle: {
    fontSize: normalize(20),
    fontWeight: '600',
    color: newTheme.colors.text,
    textAlign: 'center',
    marginBottom: hp(1),
  },
  emptySubtitle: {
    fontSize: normalize(14),
    color: newTheme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: normalize(20),
    marginBottom: hp(3),
  },
  addFirstFieldButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: newTheme.colors.primary,
    paddingHorizontal: wp(6),
    paddingVertical: hp(1.5),
    borderRadius: 25,
    gap: wp(2),
    elevation: 4,
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addFirstFieldText: {
    color: 'white',
    fontSize: normalize(16),
    fontWeight: '600',
  },
  fabContainer: {
    position: 'absolute',
    bottom: hp(3),
    right: wp(4),
  },
  fab: {
    width: wp(14),
    height: wp(14),
    borderRadius: wp(7),
    backgroundColor: newTheme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: newTheme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
});