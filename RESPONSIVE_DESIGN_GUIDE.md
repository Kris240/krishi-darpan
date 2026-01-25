# Responsive Design System Documentation

## Overview
This project now includes a comprehensive responsive design system that ensures the app looks perfect on all device sizes - from small phones to large tablets.

## Core Utilities

### 1. Responsive Utilities (`src/utils/responsive.ts`)

#### Available Functions

**Percentage-based sizing:**
- `wp(percentage)` - Width percentage (0-100) → converts to dp
- `hp(percentage)` - Height percentage (0-100) → converts to dp

**Scaling functions:**
- `normalize(size)` - Normalizes font sizes for different screens
- `scale(size)` - Scales based on screen width
- `verticalScale(size)` - Scales based on screen height
- `moderateScale(size, factor)` - Moderate scaling with custom factor (default: 0.5)

**Predefined scales:**
```typescript
// Spacing
spacing.xs      // ~4dp
spacing.sm      // ~8dp
spacing.md      // ~12dp
spacing.lg      // ~16dp
spacing.xl      // ~20dp
spacing.xxl     // ~24dp
spacing.xxxl    // ~32dp

// Border Radius
borderRadius.xs   // ~4dp
borderRadius.sm   // ~8dp
borderRadius.md   // ~12dp
borderRadius.lg   // ~16dp
borderRadius.xl   // ~20dp
borderRadius.full // 9999 (pill shape)

// Font Sizes
fontSize.xs       // ~10sp
fontSize.sm       // ~12sp
fontSize.base     // ~14sp
fontSize.md       // ~16sp
fontSize.lg       // ~18sp
fontSize.xl       // ~20sp
fontSize.xxl      // ~24sp
fontSize.xxxl     // ~32sp
fontSize.huge     // ~40sp

// Icon Sizes
iconSize.xs       // ~12dp
iconSize.sm       // ~16dp
iconSize.md       // ~20dp
iconSize.lg       // ~24dp
iconSize.xl       // ~32dp
iconSize.xxl      // ~40dp
```

**Device detection:**
```typescript
isSmallDevice    // width < 375
isMediumDevice   // width >= 375 && < 414
isLargeDevice    // width >= 414
isTablet         // width >= 768
```

### 2. Custom Hooks (`src/hooks/useResponsive.ts`)

#### useResponsive Hook
Provides real-time responsive values that update on orientation change:

```typescript
const {
  width,
  height,
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  isTablet,
  isPortrait,
  isLandscape,
  wp, hp, normalize, scale,
  spacing, borderRadius, fontSize, iconSize
} = useResponsive();
```

#### useResponsiveValue Hook
Returns different values based on device size:

```typescript
const padding = useResponsiveValue({
  small: 12,
  medium: 16,
  large: 20,
  tablet: 24,
  default: 16
});
```

### 3. Common Styles (`src/styles/commonStyles.ts`)

Reusable responsive styles:

```typescript
import { commonStyles } from '../src/styles/commonStyles';

// Container styles
commonStyles.container
commonStyles.safeArea
commonStyles.contentContainer
commonStyles.scrollContent

// Card styles
commonStyles.card
commonStyles.cardCompact

// Text styles
commonStyles.heading1
commonStyles.heading2
commonStyles.heading3
commonStyles.heading4
commonStyles.body
commonStyles.bodyLarge
commonStyles.bodySmall
commonStyles.caption

// Button styles
commonStyles.button
commonStyles.buttonText
commonStyles.buttonSecondary
commonStyles.buttonCompact

// Input styles
commonStyles.input
commonStyles.inputMultiline

// Layout helpers
commonStyles.row
commonStyles.rowBetween
commonStyles.rowCenter
commonStyles.column
commonStyles.center

// Spacing utilities
commonStyles.mt, mb, mx, my
commonStyles.pt, pb, px, py

// Image styles
commonStyles.image
commonStyles.avatar
commonStyles.avatarLarge

// List styles
commonStyles.listItem
commonStyles.listItemLast

// Badge styles
commonStyles.badge
commonStyles.badgeText

// Shadow variants
commonStyles.shadow
commonStyles.shadowLight
commonStyles.shadowStrong
```

## Usage Examples

### Example 1: Basic Screen Layout

```typescript
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import responsive from '../src/utils/responsive';

const { spacing, borderRadius, fontSize } = responsive;

export default function MyScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>My Card</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: '600',
  },
});
```

### Example 2: Responsive Grid

```typescript
import responsive from '../src/utils/responsive';

const { wp, spacing } = responsive;

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  gridItem: {
    width: wp(45), // Takes ~45% of screen width
    aspectRatio: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
});
```

### Example 3: Using Hooks

```typescript
import React from 'react';
import { View, Text } from 'react-native';
import { useResponsive, useResponsiveValue } from '../src/hooks/useResponsive';

export default function ResponsiveComponent() {
  const { isTablet, spacing } = useResponsive();
  
  const columns = useResponsiveValue({
    small: 2,
    medium: 3,
    large: 3,
    tablet: 4,
    default: 2
  });

  return (
    <View style={{ padding: spacing.lg }}>
      <Text>Columns: {columns}</Text>
      <Text>Device: {isTablet ? 'Tablet' : 'Phone'}</Text>
    </View>
  );
}
```

### Example 4: Icon Sizes

```typescript
import { Ionicons } from '@expo/vector-icons';
import responsive from '../src/utils/responsive';

const { iconSize } = responsive;

// In component render
<Ionicons name="home" size={iconSize.lg} color="#000" />
```

### Example 5: Dynamic Positioning

```typescript
import responsive from '../src/utils/responsive';

const { wp, hp, spacing } = responsive;

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: hp(10),  // 10% from bottom
    right: wp(5),    // 5% from right
    width: wp(15),   // 15% of screen width
    aspectRatio: 1,
  },
  modal: {
    width: wp(90),   // 90% of screen width
    maxHeight: hp(80), // 80% of screen height
    padding: spacing.xl,
  },
});
```

## Migration Guide

### Before (Hardcoded values):
```typescript
const styles = StyleSheet.create({
  container: {
    padding: 16,
    marginBottom: 20,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    width: 120,
    height: 40,
    borderRadius: 8,
  },
});
```

### After (Responsive):
```typescript
import responsive from '../src/utils/responsive';

const { spacing, fontSize, wp, moderateScale } = responsive;

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    marginBottom: spacing.xl,
  },
  text: {
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.4,
  },
  button: {
    width: wp(30),
    height: moderateScale(40),
    borderRadius: borderRadius.sm,
  },
});
```

## Best Practices

### ✅ DO:
- Use `spacing.*` for all padding/margin values
- Use `fontSize.*` for all text sizes
- Use `borderRadius.*` for all border radius
- Use `iconSize.*` for all icon dimensions
- Use `wp()` and `hp()` for layout percentages
- Use `moderateScale()` for touch targets (buttons, inputs)
- Use `normalize()` for font sizes if not using fontSize.*

### ❌ DON'T:
- Don't use hardcoded pixel values (e.g., `16`, `20px`)
- Don't use `Dimensions.get()` directly in styles
- Don't use fixed widths that don't scale
- Don't forget to test on different screen sizes
- Don't mix responsive and non-responsive approaches

## Testing Responsive Design

### Test on Multiple Devices:
1. **Small phones** (< 375px): iPhone SE, small Android phones
2. **Medium phones** (375-414px): iPhone 11/12/13, most Android phones
3. **Large phones** (> 414px): iPhone 14 Plus, large Android phones
4. **Tablets** (> 768px): iPad, Android tablets

### Test Orientations:
- Portrait mode (default)
- Landscape mode

### Using Expo Go:
```bash
# Start dev server
npx expo start

# Test on physical device via Expo Go
# Test on iOS Simulator
# Test on Android Emulator
```

## Common Patterns

### Pattern 1: Responsive Cards in Grid
```typescript
const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: spacing.lg,
    gap: spacing.md,
  },
  card: {
    width: isTablet ? wp(30) : wp(45),
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
});
```

### Pattern 2: Responsive Typography Scale
```typescript
const styles = StyleSheet.create({
  hero: {
    fontSize: fontSize.huge,
    lineHeight: fontSize.huge * 1.2,
  },
  title: {
    fontSize: fontSize.xxl,
    lineHeight: fontSize.xxl * 1.3,
  },
  subtitle: {
    fontSize: fontSize.lg,
    lineHeight: fontSize.lg * 1.4,
  },
  body: {
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
  },
  caption: {
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.4,
  },
});
```

### Pattern 3: Responsive Touch Targets
```typescript
const styles = StyleSheet.create({
  button: {
    minHeight: moderateScale(44), // iOS minimum
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  iconButton: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(22),
  },
});
```

## Updated Components

The following components have been updated to use responsive utilities:
- ✅ `NewHomeScreen.tsx` - Fully responsive
- ✅ `AdvisoryScreen.tsx` - Fully responsive
- ✅ `NewFieldsScreen.tsx` - Fully responsive
- ✅ `ModernComponents.tsx` - Fully responsive (Button, Card, Text)
- ⏳ Other screens - To be migrated

## Need Help?

If you encounter any issues or need to add responsive support to a new component:

1. Import responsive utilities:
   ```typescript
   import responsive from '../src/utils/responsive';
   const { spacing, fontSize, wp, hp } = responsive;
   ```

2. Replace hardcoded values with responsive equivalents

3. Test on multiple device sizes

4. Use `useResponsive()` hook for dynamic values

## Performance Tips

- Responsive calculations are done once during component initialization
- Use `React.memo()` for components with heavy responsive calculations
- Avoid recalculating dimensions in render methods
- Cache style objects outside render when possible

---

**Last Updated:** November 20, 2025
**Version:** 1.0.0
