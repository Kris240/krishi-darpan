import { ImageStyle, TextStyle, ViewStyle } from 'react-native';
import responsive from '../utils/responsive';

const { spacing, borderRadius, fontSize, iconSize, moderateScale } = responsive;

/**
 * Common responsive styles that can be reused across the app
 */
export const commonStyles = {
  // Container styles
  container: {
    flex: 1,
    backgroundColor: '#fff',
  } as ViewStyle,

  safeArea: {
    flex: 1,
    paddingTop: responsive.safeAreaInsets.top,
    paddingBottom: responsive.safeAreaInsets.bottom,
  } as ViewStyle,

  contentContainer: {
    padding: spacing.lg,
  } as ViewStyle,

  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.xl,
  } as ViewStyle,

  // Card styles
  card: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 3,
  } as ViewStyle,

  cardCompact: {
    backgroundColor: '#fff',
    borderRadius: borderRadius.sm,
    padding: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(1) },
    shadowOpacity: 0.08,
    shadowRadius: moderateScale(2),
    elevation: 2,
  } as ViewStyle,

  // Text styles
  heading1: {
    fontSize: fontSize.xxxl,
    fontWeight: '700',
    marginBottom: spacing.md,
  } as TextStyle,

  heading2: {
    fontSize: fontSize.xxl,
    fontWeight: '600',
    marginBottom: spacing.sm,
  } as TextStyle,

  heading3: {
    fontSize: fontSize.xl,
    fontWeight: '600',
    marginBottom: spacing.sm,
  } as TextStyle,

  heading4: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  } as TextStyle,

  body: {
    fontSize: fontSize.base,
    lineHeight: fontSize.base * 1.5,
  } as TextStyle,

  bodyLarge: {
    fontSize: fontSize.md,
    lineHeight: fontSize.md * 1.5,
  } as TextStyle,

  bodySmall: {
    fontSize: fontSize.sm,
    lineHeight: fontSize.sm * 1.5,
  } as TextStyle,

  caption: {
    fontSize: fontSize.xs,
    lineHeight: fontSize.xs * 1.4,
  } as TextStyle,

  // Button styles
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: moderateScale(48),
  } as ViewStyle,

  buttonText: {
    fontSize: fontSize.md,
    fontWeight: '600',
  } as TextStyle,

  buttonSecondary: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: moderateScale(2),
    minHeight: moderateScale(48),
  } as ViewStyle,

  buttonCompact: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    minHeight: moderateScale(36),
  } as ViewStyle,

  // Input styles
  input: {
    borderWidth: moderateScale(1),
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.base,
    minHeight: moderateScale(48),
  } as ViewStyle,

  inputMultiline: {
    borderWidth: moderateScale(1),
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: fontSize.base,
    minHeight: moderateScale(100),
    textAlignVertical: 'top',
  } as ViewStyle,

  // Layout helpers
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  column: {
    flexDirection: 'column',
  } as ViewStyle,

  center: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  // Spacing utilities
  mt: {
    marginTop: spacing.md,
  } as ViewStyle,

  mb: {
    marginBottom: spacing.md,
  } as ViewStyle,

  mx: {
    marginHorizontal: spacing.md,
  } as ViewStyle,

  my: {
    marginVertical: spacing.md,
  } as ViewStyle,

  pt: {
    paddingTop: spacing.md,
  } as ViewStyle,

  pb: {
    paddingBottom: spacing.md,
  } as ViewStyle,

  px: {
    paddingHorizontal: spacing.md,
  } as ViewStyle,

  py: {
    paddingVertical: spacing.md,
  } as ViewStyle,

  // Image styles
  image: {
    width: '100%',
    borderRadius: borderRadius.md,
  } as ImageStyle,

  avatar: {
    width: iconSize.xl,
    height: iconSize.xl,
    borderRadius: iconSize.xl / 2,
  } as ImageStyle,

  avatarLarge: {
    width: iconSize.xxl * 2,
    height: iconSize.xxl * 2,
    borderRadius: iconSize.xxl,
  } as ImageStyle,

  // List styles
  listItem: {
    paddingVertical: spacing.md,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: '#f0f0f0',
  } as ViewStyle,

  listItemLast: {
    paddingVertical: spacing.md,
    borderBottomWidth: 0,
  } as ViewStyle,

  // Badge styles
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    minWidth: moderateScale(20),
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  badgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  } as TextStyle,

  // Divider
  divider: {
    height: moderateScale(1),
    backgroundColor: '#e0e0e0',
    marginVertical: spacing.md,
  } as ViewStyle,

  // Shadow variants
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(2) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    elevation: 3,
  } as ViewStyle,

  shadowLight: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(1) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(2),
    elevation: 1,
  } as ViewStyle,

  shadowStrong: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(4) },
    shadowOpacity: 0.15,
    shadowRadius: moderateScale(8),
    elevation: 5,
  } as ViewStyle,
};

export default commonStyles;
