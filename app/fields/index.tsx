import { useTheme } from '@/src/context/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

// Mock field data matching the uploaded design
const mockFields = [
  {
    id: 1,
    name: 'Wheat',
    area: '5.2 acres',
    location: 'North Field',
    image: require('@/assets/images/react-logo.png'), // Replace with actual field image
    ndvi: 0.78,
    lastActivity: 'Seed Checked',
    activityDate: '2 days ago',
    health: 'healthy',
  },
  {
    id: 2,
    name: 'Rice',
    area: '3.8 acres', 
    location: 'South Field',
    image: require('@/assets/images/react-logo.png'), // Replace with actual field image
    ndvi: 0.65,
    lastActivity: 'Water Applied',
    activityDate: '1 day ago',
    health: 'attention',
  },
  {
    id: 3,
    name: 'Sugarcane',
    area: '7.1 acres',
    location: 'East Field', 
    image: require('@/assets/images/react-logo.png'), // Replace with actual field image
    ndvi: 0.82,
    lastActivity: 'Fertilizer Applied',
    activityDate: '5 days ago',
    health: 'healthy',
  },
];

export default function FieldsScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const FieldCard = ({ field }: any) => (
    <TouchableOpacity 
      style={[styles.fieldCard, { backgroundColor: theme.colors.surface }]}
      onPress={() => router.push(`/fields/${field.id}`)}
    >
      <View style={styles.fieldImageContainer}>
        <Image source={field.image} style={styles.fieldImage} />
        <View style={[styles.ndviBadge, { backgroundColor: field.health === 'healthy' ? theme.colors.success : theme.colors.warning }]}>
          <Text style={[styles.ndviText, { color: theme.colors.textOnPrimary }]}>
            {field.ndvi}
          </Text>
        </View>
      </View>
      
      <View style={styles.fieldInfo}>
        <View style={styles.fieldHeader}>
          <Text style={[styles.fieldName, { color: theme.colors.textPrimary }]}>{field.name}</Text>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
        </View>
        
        <View style={styles.fieldDetails}>
          <View style={styles.fieldDetail}>
            <Ionicons name="location" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.fieldDetailText, { color: theme.colors.textSecondary }]}>
              {field.location} • {field.area}
            </Text>
          </View>
          
          <View style={styles.fieldDetail}>
            <Ionicons name="time" size={14} color={theme.colors.textSecondary} />
            <Text style={[styles.fieldDetailText, { color: theme.colors.textSecondary }]}>
              {field.lastActivity} • {field.activityDate}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.background }]}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.colors.textPrimary }]}>My Fields</Text>
          <TouchableOpacity 
            style={[styles.filterButton, { backgroundColor: theme.colors.surface }]}
          >
            <Ionicons name="filter" size={20} color={theme.colors.textPrimary} />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Fields List */}
          <View style={styles.fieldsContainer}>
            {mockFields.map((field) => (
              <FieldCard key={field.id} field={field} />
            ))}
          </View>

          {/* Add Field Button */}
          <TouchableOpacity 
            style={[styles.addFieldButton, { backgroundColor: theme.colors.primary }]}
            onPress={() => router.push('/fields/add')}
          >
            <Ionicons name="add" size={24} color={theme.colors.textOnPrimary} />
            <Text style={[styles.addFieldText, { color: theme.colors.textOnPrimary }]}>
              Add Field
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 16,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  scrollView: {
    flex: 1,
  },
  fieldsContainer: {
    padding: 20,
    gap: 16,
  },
  fieldCard: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  fieldImageContainer: {
    position: 'relative',
    height: 120,
  },
  fieldImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E8F5E9',
  },
  ndviBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ndviText: {
    fontSize: 12,
    fontWeight: '600',
  },
  fieldInfo: {
    padding: 16,
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  fieldName: {
    fontSize: 18,
    fontWeight: '600',
  },
  fieldDetails: {
    gap: 8,
  },
  fieldDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fieldDetailText: {
    fontSize: 14,
  },
  addFieldButton: {
    margin: 20,
    marginTop: 0,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addFieldText: {
    fontSize: 16,
    fontWeight: '600',
  },
});