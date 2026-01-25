import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Badge, Button, Card } from '../../components';
import { fertilizerPlan } from '../../mock';
import { theme } from '@/constants/theme';

interface FertilizerUnlockedScreenProps {
  navigation: any;
}

export const FertilizerUnlockedScreen: React.FC<FertilizerUnlockedScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.title}>Fertilizer Plan</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* SHC Info */}
        <Card style={styles.shcInfoCard}>
          <View style={styles.shcHeader}>
            <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
            <Text style={styles.shcTitle}>SHC-based Recommendations</Text>
          </View>
          <Text style={styles.shcDescription}>
            Based on SHC added on {fertilizerPlan.shcDate}
          </Text>
        </Card>

        {/* Stage-wise Plan */}
        {fertilizerPlan.stages.map((stage, index) => (
          <Card key={index} style={styles.stageCard}>
            <View style={styles.stageHeader}>
              <View style={styles.stageNumber}>
                <Text style={styles.stageNumberText}>{index + 1}</Text>
              </View>
              <View style={styles.stageInfo}>
                <Text style={styles.stageName}>{stage.stage}</Text>
                <Text style={styles.stageTiming}>{stage.timing}</Text>
              </View>
            </View>

            {/* Nutrients */}
            <View style={styles.nutrientsContainer}>
              <Text style={styles.nutrientsTitle}>Nutrients Required</Text>
              <View style={styles.nutrientsRow}>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientLabel}>N</Text>
                  <Text style={styles.nutrientValue}>{stage.nutrients.N} kg</Text>
                </View>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientLabel}>P</Text>
                  <Text style={styles.nutrientValue}>{stage.nutrients.P} kg</Text>
                </View>
                <View style={styles.nutrientItem}>
                  <Text style={styles.nutrientLabel}>K</Text>
                  <Text style={styles.nutrientValue}>{stage.nutrients.K} kg</Text>
                </View>
              </View>
            </View>

            {/* Products */}
            <View style={styles.productsContainer}>
              <Text style={styles.productsTitle}>Recommended Products</Text>
              <View style={styles.productsList}>
                {stage.products.map((product, productIndex) => (
                  <Badge key={productIndex} text={product} variant="primary" size="small" />
                ))}
              </View>
            </View>

            {/* Actions */}
            <View style={styles.stageActions}>
              <Button
                title="View Products"
                variant="outline"
                size="medium"
                onPress={() => {}}
                style={styles.viewProductsButton}
              />
              <Button
                title="Mark Applied"
                variant="primary"
                size="medium"
                onPress={() => {}}
                style={styles.markAppliedButton}
              />
            </View>

            {/* Warnings */}
            {stage.warnings.length > 0 && (
              <View style={styles.warningsContainer}>
                <View style={styles.warningHeader}>
                  <Ionicons name="warning-outline" size={16} color={theme.colors.warningText} />
                  <Text style={styles.warningTitle}>Important Notes</Text>
                </View>
                {stage.warnings.map((warning, warningIndex) => (
                  <Text key={warningIndex} style={styles.warningText}>
                    • {warning}
                  </Text>
                ))}
              </View>
            )}
          </Card>
        ))}

        {/* Summary Card */}
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Plan Summary</Text>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total Stages:</Text>
            <Text style={styles.summaryValue}>{fertilizerPlan.stages.length}</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Duration:</Text>
            <Text style={styles.summaryValue}>~50 days</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total N:</Text>
            <Text style={styles.summaryValue}>
              {fertilizerPlan.stages.reduce((sum, stage) => sum + stage.nutrients.N, 0)} kg
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total P:</Text>
            <Text style={styles.summaryValue}>
              {fertilizerPlan.stages.reduce((sum, stage) => sum + stage.nutrients.P, 0)} kg
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Total K:</Text>
            <Text style={styles.summaryValue}>
              {fertilizerPlan.stages.reduce((sum, stage) => sum + stage.nutrients.K, 0)} kg
            </Text>
          </View>
        </Card>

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
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.lg,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.divider,
  },
  backButton: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.md,
  },
  title: {
    ...theme.typography.cardTitle,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  shcInfoCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  shcHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  shcTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginLeft: theme.spacing.md,
  },
  shcDescription: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  stageCard: {
    marginBottom: theme.spacing.lg,
  },
  stageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  stageNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.md,
  },
  stageNumberText: {
    ...theme.typography.cardTitle,
    color: theme.colors.white,
  },
  stageInfo: {
    flex: 1,
  },
  stageName: {
    ...theme.typography.cardTitle,
    marginBottom: theme.spacing.xs,
  },
  stageTiming: {
    ...theme.typography.body,
    color: theme.colors.bodyText,
  },
  nutrientsContainer: {
    marginBottom: theme.spacing.lg,
  },
  nutrientsTitle: {
    ...theme.typography.bodyMedium,
    marginBottom: theme.spacing.md,
  },
  nutrientsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  nutrientItem: {
    alignItems: 'center',
    backgroundColor: theme.colors.lightGray,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radii.md,
    minWidth: 80,
  },
  nutrientLabel: {
    ...theme.typography.caption,
    color: theme.colors.mediumGray,
    marginBottom: theme.spacing.xs,
  },
  nutrientValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '700',
  },
  productsContainer: {
    marginBottom: theme.spacing.lg,
  },
  productsTitle: {
    ...theme.typography.bodyMedium,
    marginBottom: theme.spacing.md,
  },
  productsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  stageActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  viewProductsButton: {
    flex: 1,
  },
  markAppliedButton: {
    flex: 1,
  },
  warningsContainer: {
    backgroundColor: theme.colors.warningBg,
    padding: theme.spacing.md,
    borderRadius: theme.radii.md,
    borderWidth: 1,
    borderColor: theme.colors.warningBorder,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  warningTitle: {
    ...theme.typography.bodyMedium,
    color: theme.colors.warningText,
    marginLeft: theme.spacing.sm,
  },
  warningText: {
    ...theme.typography.caption,
    color: theme.colors.warningText,
    marginBottom: theme.spacing.xs,
  },
  summaryCard: {
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.accentBg,
  },
  summaryTitle: {
    ...theme.typography.cardTitle,
    color: theme.colors.primary,
    marginBottom: theme.spacing.lg,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  summaryLabel: {
    ...theme.typography.bodyMedium,
    color: theme.colors.bodyText,
  },
  summaryValue: {
    ...theme.typography.bodyMedium,
    color: theme.colors.darkText,
    fontWeight: '700',
  },
  bottomSpace: {
    height: theme.spacing.xl,
  },
});
