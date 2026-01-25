import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import { useAppStore, useFields } from '../src/store/useAppStore';

export default function FieldsListScreen({ navigation }: { navigation: any }) {
  const rootNavigation = useNavigation();
  const fields = useFields();
  const { removeField } = useAppStore();
  const [menuVisible, setMenuVisible] = useState<number | null>(null);

  const handleRemoveField = (fieldId: number) => {
    Alert.alert(
      'Remove Field',
      'Are you sure you want to remove this field?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            removeField(fieldId);
            setMenuVisible(null);
          }
        }
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#4CAF50'; // Green
      case 'warning': return '#FF9800'; // Orange
      case 'inactive': return '#9E9E9E'; // Gray
      default: return '#4CAF50';
    }
  };

  const FieldCard = ({ field, onMenuPress, onRemove }: { 
    field: any; 
    onMenuPress: () => void;
    onRemove: () => void;
  }) => (
    <TouchableOpacity 
      style={styles.fieldCard}
      onPress={() => {
        // Use root navigation to navigate to screens outside the tab navigator
        try {
          (rootNavigation as any).navigate('FieldDetails', { field });
        } catch (error) {
          console.log('Navigation error:', error);
        }
      }}
    >
      <View style={styles.cardContent}>
        <View style={styles.leftContent}>
          <Image 
            source={require('../assets/images/icon.png')}
            style={styles.fieldImage}
          />
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(field.status) }]} />
        </View>
        
        <View style={styles.fieldInfo}>
          <ModernText variant="h4" weight="bold" style={styles.fieldName}>
            {field.name}
          </ModernText>
          <ModernText variant="body" style={styles.fieldCrop}>
            {field.crop}
          </ModernText>
          <ModernText variant="caption" style={styles.fieldArea}>
            {field.area}
          </ModernText>
          <ModernText variant="caption" style={styles.lastUpdated}>
            {field.lastUpdated}
          </ModernText>
        </View>
        
        <TouchableOpacity style={styles.moreButton} onPress={onMenuPress}>
          <Ionicons name="ellipsis-vertical" size={20} color={newTheme.colors.textSecondary} />
        </TouchableOpacity>
      </View>
      
      {menuVisible === field.id && (
        <Modal
          transparent
          visible={true}
          onRequestClose={() => setMenuVisible(null)}
        >
          <TouchableOpacity 
            style={styles.modalOverlay}
            onPress={() => setMenuVisible(null)}
          >
            <View style={styles.menuContainer}>
              <TouchableOpacity 
                style={styles.menuItem}
                onPress={onRemove}
              >
                <Ionicons name="trash-outline" size={20} color={newTheme.colors.danger} />
                <ModernText style={{ ...styles.menuText, color: newTheme.colors.danger }}>
                  Remove Field
                </ModernText>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back-outline" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
          <ModernText variant="h3" weight="bold" style={styles.headerTitle}>
            My Fields
          </ModernText>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation?.navigate('AddFieldDetails')}
        >
          <Ionicons name="add" size={24} color={newTheme.colors.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.fieldsContainer}>
          {fields.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="leaf-outline" size={64} color={newTheme.colors.textMuted} />
              <ModernText style={styles.emptyTitle}>No fields added yet</ModernText>
              <ModernText style={styles.emptySubtitle}>
                Tap the + button to add your first field
              </ModernText>
            </View>
          ) : (
            fields.map((field) => (
              <FieldCard 
                key={field.id} 
                field={field} 
                onMenuPress={() => setMenuVisible(field.id)}
                onRemove={() => handleRemoveField(field.id)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5E6D3', // Beige/cream background like in the image
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F5E6D3',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 12,
  },
  headerTitle: {
    color: newTheme.colors.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: newTheme.colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    ...newTheme.shadows.sm,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  fieldsContainer: {
    gap: 16,
  },
  fieldCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 16,
    ...newTheme.shadows.sm,
    elevation: 2,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  leftContent: {
    marginRight: 16,
    position: 'relative',
  },
  fieldImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    resizeMode: 'cover',
  },
  statusDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: 'white',
  },
  fieldInfo: {
    flex: 1,
    paddingTop: 4,
  },
  fieldName: {
    color: newTheme.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  fieldCrop: {
    color: '#2E7D32', // Green color for crop name
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  fieldArea: {
    color: newTheme.colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  lastUpdated: {
    color: newTheme.colors.textMuted,
    fontSize: 12,
  },
  moreButton: {
    padding: 8,
    marginLeft: 8,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: newTheme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    backgroundColor: newTheme.colors.surface,
    borderRadius: 8,
    minWidth: 150,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  menuText: {
    fontSize: 16,
    marginLeft: 12,
    fontWeight: '500',
  },
});