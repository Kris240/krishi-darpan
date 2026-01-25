import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { ModernButton, ModernCard, ModernText } from '../components/modern/ModernComponents';
import { useResponsive } from '../src/hooks/useResponsive';
import { commonStyles } from '../src/styles/commonStyles';
import responsive from '../src/utils/responsive';

// Destructure responsive utilities for easy access
const { 
  wp, 
  hp, 
  spacing, 
  fontSize, 
  borderRadius, 
  iconSize, 
  moderateScale 
} = responsive;

/**
 * RESPONSIVE SCREEN TEMPLATE
 * Copy this file to create new responsive screens
 * 
 * Features:
 * - Proper imports for responsive design
 * - Example of responsive layouts
 * - Common patterns demonstrated
 * - Best practices followed
 */

interface TemplateScreenProps {
  navigation: any;
  route?: any;
}

export default function ResponsiveScreenTemplate({ navigation, route }: TemplateScreenProps) {
  // Use responsive hook for dynamic values
  const { isTablet, isSmallDevice } = useResponsive();

  // Example: Different values based on device size
  const cardColumns = isTablet ? 3 : 2;
  const headerPadding = isTablet ? spacing.xxl : spacing.lg;

  return (
    <SafeAreaView style={[commonStyles.container, styles.container]}>
      {/* EXAMPLE 1: Header with responsive spacing */}
      <View style={[styles.header, { padding: headerPadding }]}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={iconSize.lg} color="#000" />
        </TouchableOpacity>
        
        <ModernText variant="h3" weight="semibold">
          Screen Title
        </ModernText>
        
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="ellipsis-vertical" size={iconSize.lg} color="#000" />
        </TouchableOpacity>
      </View>

      {/* EXAMPLE 2: Scrollable content with responsive padding */}
      <ScrollView 
        contentContainerStyle={commonStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* EXAMPLE 3: Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <ModernText variant="caption" color="secondary">
              Total Items
            </ModernText>
            <ModernText variant="h2" weight="bold" style={styles.statValue}>
              142
            </ModernText>
          </View>
          
          <View style={styles.statCard}>
            <ModernText variant="caption" color="secondary">
              This Week
            </ModernText>
            <ModernText variant="h2" weight="bold" style={styles.statValue}>
              28
            </ModernText>
          </View>
          
          <View style={styles.statCard}>
            <ModernText variant="caption" color="secondary">
              Growth
            </ModernText>
            <ModernText variant="h2" weight="bold" style={[styles.statValue, styles.growthText]}>
              +24%
            </ModernText>
          </View>
        </View>

        {/* EXAMPLE 4: Card Grid */}
        <View style={styles.section}>
          <ModernText variant="h4" weight="semibold" style={styles.sectionTitle}>
            Quick Actions
          </ModernText>
          
          <View style={styles.cardGrid}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <TouchableOpacity 
                key={item} 
                style={[
                  styles.actionCard,
                  { width: wp((100 - (cardColumns + 1) * 4) / cardColumns) }
                ]}
              >
                <View style={styles.actionIcon}>
                  <Ionicons name="flash" size={iconSize.lg} color="#007AFF" />
                </View>
                <ModernText variant="caption" weight="medium" style={styles.actionLabel}>
                  Action {item}
                </ModernText>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* EXAMPLE 5: List with Cards */}
        <View style={styles.section}>
          <ModernText variant="h4" weight="semibold" style={styles.sectionTitle}>
            Recent Items
          </ModernText>
          
          {[1, 2, 3].map((item) => (
            <ModernCard key={item} style={styles.listCard}>
              <View style={commonStyles.rowBetween}>
                <View style={commonStyles.row}>
                  <View style={styles.itemIcon}>
                    <Ionicons name="document-text" size={iconSize.md} color="#34C759" />
                  </View>
                  <View style={styles.itemContent}>
                    <ModernText variant="body" weight="semibold">
                      Item Title {item}
                    </ModernText>
                    <ModernText variant="caption" color="secondary">
                      Description goes here
                    </ModernText>
                  </View>
                </View>
                
                <TouchableOpacity style={styles.itemAction}>
                  <Ionicons name="chevron-forward" size={iconSize.md} color="#8E8E93" />
                </TouchableOpacity>
              </View>
            </ModernCard>
          ))}
        </View>

        {/* EXAMPLE 6: Input Form */}
        <View style={styles.section}>
          <ModernText variant="h4" weight="semibold" style={styles.sectionTitle}>
            Form Example
          </ModernText>
          
          <ModernCard>
            <View style={styles.inputContainer}>
              <ModernText variant="caption" color="secondary" style={styles.inputLabel}>
                Field Name
              </ModernText>
              <View style={[commonStyles.input, styles.input]}>
                <ModernText>Enter value here</ModernText>
              </View>
            </View>
            
            <View style={styles.inputContainer}>
              <ModernText variant="caption" color="secondary" style={styles.inputLabel}>
                Description
              </ModernText>
              <View style={[commonStyles.inputMultiline, styles.input]}>
                <ModernText>Multiline text input</ModernText>
              </View>
            </View>
            
            <ModernButton
              title="Submit"
              onPress={() => console.log('Submit')}
              variant="primary"
              fullWidth
              icon="checkmark-circle"
            />
          </ModernCard>
        </View>

        {/* EXAMPLE 7: Floating Action Button */}
        <TouchableOpacity style={styles.fab}>
          <Ionicons name="add" size={iconSize.xl} color="#fff" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // CONTAINER STYLES
  container: {
    backgroundColor: '#F8FAFC',
  },

  // HEADER STYLES - Responsive spacing
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: '#fff',
    borderBottomWidth: moderateScale(1),
    borderBottomColor: '#E2E8F0',
  },

  backButton: {
    width: moderateScale(44),
    height: moderateScale(44),
    justifyContent: 'center',
    alignItems: 'center',
  },

  actionButton: {
    width: moderateScale(44),
    height: moderateScale(44),
    justifyContent: 'center',
    alignItems: 'center',
  },

  // STATS STYLES - Responsive with percentage widths
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },

  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    ...commonStyles.shadow,
  },

  statValue: {
    marginTop: spacing.xs,
  },

  growthText: {
    color: '#34C759',
  },

  // SECTION STYLES
  section: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },

  sectionTitle: {
    marginBottom: spacing.md,
  },

  // CARD GRID STYLES - Responsive grid
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },

  actionCard: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    minHeight: moderateScale(100),
    justifyContent: 'center',
    ...commonStyles.shadow,
  },

  actionIcon: {
    width: iconSize.xxl,
    height: iconSize.xxl,
    borderRadius: iconSize.xxl / 2,
    backgroundColor: '#007AFF20',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  actionLabel: {
    textAlign: 'center',
  },

  // LIST CARD STYLES
  listCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },

  itemIcon: {
    width: iconSize.xl,
    height: iconSize.xl,
    borderRadius: iconSize.xl / 2,
    backgroundColor: '#34C75920',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },

  itemContent: {
    flex: 1,
  },

  itemAction: {
    width: moderateScale(44),
    height: moderateScale(44),
    justifyContent: 'center',
    alignItems: 'center',
  },

  // INPUT STYLES
  inputContainer: {
    marginBottom: spacing.lg,
  },

  inputLabel: {
    marginBottom: spacing.xs,
  },

  input: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
  },

  // FLOATING ACTION BUTTON - Responsive positioning
  fab: {
    position: 'absolute',
    bottom: hp(3),
    right: wp(5),
    width: moderateScale(56),
    height: moderateScale(56),
    borderRadius: moderateScale(28),
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...commonStyles.shadowStrong,
  },
});

/**
 * KEY RESPONSIVE FEATURES IN THIS TEMPLATE:
 * 
 * 1. ✅ Uses spacing.* for all padding/margins
 * 2. ✅ Uses fontSize.* (via ModernText) for text
 * 3. ✅ Uses borderRadius.* for rounded corners
 * 4. ✅ Uses iconSize.* for icon dimensions
 * 5. ✅ Uses wp() and hp() for percentage-based sizing
 * 6. ✅ Uses moderateScale() for touch targets (44dp minimum)
 * 7. ✅ Uses commonStyles for reusable patterns
 * 8. ✅ Uses useResponsive() hook for dynamic values
 * 9. ✅ Responsive grid with proper calculations
 * 10. ✅ Floating button positioned responsively
 * 
 * COPY THIS TEMPLATE AND MODIFY FOR YOUR SCREEN!
 */
