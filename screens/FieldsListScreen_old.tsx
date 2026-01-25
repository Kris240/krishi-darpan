import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function FieldsListScreen({ navigation }: { navigation: any }) {
  const fieldsData = [
    {
      id: 1,
      name: 'Main Farm',
      crop: 'Wheat',
      area: '1.5 acres',
      lastUpdated: 'Updated 2d ago',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', // external image
    },
    {
      id: 2,
      name: 'River Plot',
      crop: 'Rice',
      area: '2.0 acres',
      lastUpdated: 'Updated 1w ago',
  image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=400&h=300&fit=crop', // external image
    },
    {
      id: 3,
      name: 'North Patch',
      crop: 'Sugarcane',
      area: '1.0 acres',
      lastUpdated: 'Updated 3w ago',
  image: 'https://images.unsplash.com/photo-1593113630400-ea4288922497?w=400&h=300&fit=crop', // external image
    },
  ];

  const FieldCard = ({ field }: { field: any }) => (
    <TouchableOpacity 
      style={styles.fieldCard}
      onPress={() => navigation?.navigate('FieldDetails', { field })}
    >
      <Image 
        source={{ uri: field.image }}
        style={styles.fieldImage}
        defaultSource={require('../assets/images/icon.png')}
      />
      <View style={styles.fieldInfo}>
        <View style={styles.fieldHeader}>
          <View style={styles.fieldTitleContainer}>
            <ModernText variant="caption" color="secondary" style={styles.fieldName}>
              {field.name}
            </ModernText>
            <ModernText variant="body" style={styles.cropName}>
              {field.crop}
            </ModernText>
            <ModernText variant="caption" color="secondary">
              {field.area}
            </ModernText>
          </View>
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="ellipsis-vertical" size={20} color={newTheme.colors.textMuted} />
          </TouchableOpacity>
        </View>
        <ModernText variant="caption" color="secondary" style={styles.lastUpdated}>
          {field.lastUpdated}
        </ModernText>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        <ModernText variant="h3" style={styles.title}>My Fields</ModernText>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => navigation?.navigate('Profile')}
          >
            <Ionicons name="person-outline" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {fieldsData.map((field) => (
          <FieldCard key={field.id} field={field} />
        ))}
      </ScrollView>

      {/* Add Field Button */}
      <TouchableOpacity style={styles.addFieldFab}>
        <Ionicons name="add" size={24} color={newTheme.colors.surface} />
        <ModernText variant="body" style={styles.addFieldText}>Add Field</ModernText>
      </TouchableOpacity>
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
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  menuButton: {
    padding: newTheme.spacing[2],
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    gap: newTheme.spacing[2],
  },
  notificationButton: {
    padding: newTheme.spacing[2],
  },
  profileButton: {
    padding: newTheme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
    paddingBottom: 120,
  },
  fieldCard: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    marginBottom: newTheme.spacing[4],
    overflow: 'hidden',
    ...newTheme.shadows.md,
  },
  fieldImage: {
    width: '100%',
    height: 120,
    backgroundColor: newTheme.colors.border,
  },
  fieldInfo: {
    padding: newTheme.spacing[4],
  },
  fieldHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[2],
  },
  fieldTitleContainer: {
    flex: 1,
  },
  fieldName: {
    fontSize: 14,
    marginBottom: newTheme.spacing[1],
  },
  cropName: {
    fontSize: 18,
    fontWeight: '600',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[1],
  },
  lastUpdated: {
    fontSize: 12,
  },
  addFieldFab: {
    position: 'absolute',
    bottom: 30,
    right: newTheme.spacing[6],
    backgroundColor: newTheme.colors.success,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    borderRadius: newTheme.borderRadius.full,
    gap: newTheme.spacing[2],
    ...newTheme.shadows.lg,
  },
  addFieldText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
  },
});