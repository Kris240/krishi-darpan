/**
 * RESPONSIVE DESIGN MIGRATION CHECKLIST
 * Use this checklist when refactoring screens to be responsive
 */

// ============================================================================
// STEP 1: Add Responsive Imports
// ============================================================================

// Replace this:
// import { Dimensions, StyleSheet } from 'react-native';
// const { width, height } = Dimensions.get('window');

// With this:
import responsive from '../src/utils/responsive';
const { wp, hp, spacing, fontSize, borderRadius, iconSize, moderateScale } = responsive;

// Optional: Add hook for dynamic responsiveness
import { useResponsive } from '../src/hooks/useResponsive';

// ============================================================================
// STEP 2: Common Value Replacements
// ============================================================================

// PADDING & MARGINS
// Before: padding: 16        → After: padding: spacing.lg
// Before: margin: 8          → After: margin: spacing.sm
// Before: paddingVertical: 12 → After: paddingVertical: spacing.md

// FONT SIZES
// Before: fontSize: 14       → After: fontSize: fontSize.base
// Before: fontSize: 16       → After: fontSize: fontSize.md
// Before: fontSize: 12       → After: fontSize: fontSize.sm
// Before: fontSize: 20       → After: fontSize: fontSize.xl

// BORDER RADIUS
// Before: borderRadius: 8    → After: borderRadius: borderRadius.sm
// Before: borderRadius: 12   → After: borderRadius: borderRadius.md
// Before: borderRadius: 20   → After: borderRadius: borderRadius.xl

// ICON SIZES
// Before: size={24}          → After: size={iconSize.lg}
// Before: size={20}          → After: size={iconSize.md}
// Before: size={16}          → After: size={iconSize.sm}

// PERCENTAGE-BASED WIDTHS
// Before: width: '100%'      → Keep as is OR use: width: wp(100)
// Before: width: '50%'       → After: width: wp(50)
// Before: width: 200         → After: width: wp(50) // if needs scaling

// FIXED DIMENSIONS THAT SHOULD SCALE
// Before: width: 40, height: 40  → After: width: moderateScale(40), height: moderateScale(40)
// Before: width: 120            → After: width: wp(30) // for layout-based
// Before: minHeight: 44         → After: minHeight: moderateScale(44)

// SHADOW OFFSETS
// Before: shadowOffset: { width: 0, height: 2 }
// After: shadowOffset: { width: 0, height: moderateScale(2) }

// ============================================================================
// STEP 3: Pattern Replacements
// ============================================================================

/**
 * PATTERN 1: Grid Items
 * Before:
 * width: (screenWidth - 40) / 2
 * 
 * After:
 * width: wp(45) // Takes 45% of screen width
 */

/**
 * PATTERN 2: Floating Buttons
 * Before:
 * position: 'absolute',
 * bottom: 20,
 * right: 20,
 * 
 * After:
 * position: 'absolute',
 * bottom: hp(3),
 * right: wp(5),
 */

/**
 * PATTERN 3: Modal/Dialog Sizing
 * Before:
 * width: screenWidth * 0.9,
 * height: screenHeight * 0.7,
 * 
 * After:
 * width: wp(90),
 * maxHeight: hp(70),
 */

/**
 * PATTERN 4: Line Heights
 * Before:
 * lineHeight: 20 // hardcoded
 * 
 * After:
 * lineHeight: fontSize.base * 1.5 // proportional
 */

/**
 * PATTERN 5: Gap/Space Between Items
 * Before:
 * gap: 12
 * 
 * After:
 * gap: spacing.md
 */

// ============================================================================
// STEP 4: Use Common Styles Where Possible
// ============================================================================

import { commonStyles } from '../src/styles/commonStyles';

// Instead of creating custom card style:
const myCard = {
  backgroundColor: '#fff',
  borderRadius: 12,
  padding: 16,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
};

// Use:
<View style={[commonStyles.card, myCustomOverrides]} />

// ============================================================================
// STEP 5: Device-Specific Adjustments
// ============================================================================

// Use useResponsive hook for conditional values:
const { isTablet, isSmallDevice } = useResponsive();

// Apply different styles based on device:
const gridColumns = isTablet ? 4 : isSmallDevice ? 2 : 3;
const padding = isTablet ? spacing.xxl : spacing.lg;

// Or use useResponsiveValue:
import { useResponsiveValue } from '../src/hooks/useResponsive';

const columns = useResponsiveValue({
  small: 2,
  medium: 3,
  large: 3,
  tablet: 4,
  default: 2,
});

// ============================================================================
// STEP 6: Testing Checklist
// ============================================================================

/*
 * Test your responsive changes on:
 * 
 * Small Phones (< 375px):
 * - [ ] iPhone SE
 * - [ ] Small Android devices
 * 
 * Medium Phones (375-414px):
 * - [ ] iPhone 11/12/13
 * - [ ] Standard Android phones
 * 
 * Large Phones (> 414px):
 * - [ ] iPhone 14 Plus/Pro Max
 * - [ ] Large Android phones
 * 
 * Tablets (> 768px):
 * - [ ] iPad
 * - [ ] Android tablets
 * 
 * Orientations:
 * - [ ] Portrait mode
 * - [ ] Landscape mode
 * 
 * Check for:
 * - [ ] Text is readable (not too small/large)
 * - [ ] Touch targets are at least 44x44dp
 * - [ ] Content doesn't overflow
 * - [ ] Spacing looks balanced
 * - [ ] Images scale properly
 * - [ ] Cards/buttons scale appropriately
 */

// ============================================================================
// STEP 7: Common Issues & Solutions
// ============================================================================

/**
 * ISSUE: Text too large on small devices
 * SOLUTION: Use fontSize.* instead of normalize() directly,
 * or reduce the base size in responsive.ts
 */

/**
 * ISSUE: Button too small to tap on small devices
 * SOLUTION: Use moderateScale() for button dimensions
 * and ensure minHeight: moderateScale(44)
 */

/**
 * ISSUE: Grid items overflow on small screens
 * SOLUTION: Use wp() for widths and add proper gaps:
 * width: wp(45), // leaves room for gap
 * gap: spacing.md,
 */

/**
 * ISSUE: Modal too large on landscape
 * SOLUTION: Use maxHeight: hp(80) instead of height
 */

/**
 * ISSUE: Icons look weird on tablets
 * SOLUTION: Use iconSize.* values or create tablet-specific sizes:
 * size={isTablet ? iconSize.xl : iconSize.lg}
 */

// ============================================================================
// EXAMPLE: Complete Before/After
// ============================================================================

// BEFORE ❌
const oldStyles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    width: (width - 40) / 2,
    height: 150,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    lineHeight: 24,
    marginBottom: 8,
  },
  button: {
    width: 120,
    height: 40,
    borderRadius: 20,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

// AFTER ✅
import responsive from '../src/utils/responsive';
const { wp, spacing, fontSize, borderRadius, iconSize, moderateScale } = responsive;

const newStyles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  card: {
    width: wp(45),
    height: moderateScale(150),
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.lg,
    lineHeight: fontSize.lg * 1.33,
    marginBottom: spacing.sm,
  },
  button: {
    width: wp(30),
    height: moderateScale(40),
    borderRadius: borderRadius.full,
  },
  icon: {
    width: iconSize.lg,
    height: iconSize.lg,
  },
});

// ============================================================================
// QUICK REFERENCE TABLE
// ============================================================================

/*
HARDCODED → RESPONSIVE

Spacing:
4   → spacing.xs
8   → spacing.sm
12  → spacing.md
16  → spacing.lg
20  → spacing.xl
24  → spacing.xxl
32  → spacing.xxxl

Font Sizes:
10  → fontSize.xs
12  → fontSize.sm
14  → fontSize.base
16  → fontSize.md
18  → fontSize.lg
20  → fontSize.xl
24  → fontSize.xxl
32  → fontSize.xxxl
40  → fontSize.huge

Border Radius:
4   → borderRadius.xs
8   → borderRadius.sm
12  → borderRadius.md
16  → borderRadius.lg
20  → borderRadius.xl
999 → borderRadius.full

Icon Sizes:
12  → iconSize.xs
16  → iconSize.sm
20  → iconSize.md
24  → iconSize.lg
32  → iconSize.xl
40  → iconSize.xxl
*/

// ============================================================================
// Happy Coding! 🎨📱
// ============================================================================
