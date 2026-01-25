import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge, Button, Card } from '../../components';
import { fieldsData } from '../../mock';
import { theme } from '@/constants/theme';

interface FieldsListScreenProps {
  navigation: any;
}

export const FieldsListScreen: React.FC<FieldsListScreenProps> = ({ navigation }) => {
  const handleFieldPress = (fieldId: string) => {
    navigation.navigate('FieldDetail', { fieldId });
  };

  const handleAddField = () => {
    navigation.navigate('AddField');
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'excellent':
        return theme.colors.success;
      case 'healthy':
        return theme.colors.primary;
      case 'good':
        return '#FF9800';
      default:
        return theme.colors.mediumGray;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Fields</Text>
        <TouchableOpacity onPress={handleAddField} style={styles.addButton}>
          <Ionicons name="add" size={24} color={theme.colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {fieldsData.map((field) => (
          <TouchableOpacity key={field.id} onPress={() => handleFieldPress(field.id)}>
            <Card style={styles.fieldCard}>
              <View style={styles.fieldHeader}>
                <View style={styles.fieldInfo}>
                  <Text style={styles.fieldName}>{field.name}</Text>
                  <Text style={styles.fieldCrop}>{field.crop}</Text>
                  <Text style={styles.fieldSize}>{field.size}</Text>
                </View>
                <View style={styles.fieldThumbnail}>
                  <View style={[styles.thumbnailPlaceholder, { backgroundColor: theme.colors.accentBg }]}>
                    <Ionicons name="leaf" size={32} color={theme.colors.primary} />
                  </View>
                </View>
              </View>

              <View style={styles.fieldMeta}>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>NDVI</Text>
                  <Text style={styles.metaValue}>{field.ndvi}</Text>
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Status</Text>
                  <Badge 
                    text={field.status} 
                    variant="success" 
                    style={{ backgroundColor: getStatusColor(field.status) + '20' }}
                    textStyle={{ color: getStatusColor(field.status) }}
                  />
                </View>
                <View style={styles.metaItem}>
                  <Text style={styles.metaLabel}>Updated</Text>
                  <Text style={styles.metaValue}>{field.lastUpdate}</Text>
                </View>
              </View>

              <View style={styles.chevron}>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}

        <Button
          title="Add New Field"
          onPress={handleAddField}
          variant="outline"
          size="large"
          style={styles.addFieldButton}
        />

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.appBg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
    backgroundColor: theme.colors.white,
  },
  title: {
    ...theme.typography.section,
    color: theme.colors.darkText,
  },
  addButton: {
    padding: theme.spacing.sm,
    borderRadius: theme.radii.round,
    backgroundColor: theme.colors.accentBg,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  fieldCard: {
    marginBottom: theme.spacing.lg,
    position: 'relative',
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.md,
  },
  fieldInfo: {
    flex: 1,
  },
  fieldName: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.xs,
  },
  fieldCrop: {
    ...theme.typography.bodyMedium,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
  },
  fieldSize: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  fieldThumbnail: {
    marginLeft: theme.spacing.md,
  },
  thumbnailPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: theme.radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaItem: {
    flex: 1,
    alignItems: 'center',
  },
  metaLabel: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
    marginBottom: theme.spacing.xs,
  },
  metaValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
  },
  chevron: {
    position: 'absolute',
    right: theme.spacing.lg,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  addFieldButton: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
