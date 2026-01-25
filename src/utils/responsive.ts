import { Dimensions, PixelRatio, Platform } from 'react-native';

// Get device dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Base dimensions (iPhone 11 Pro / X / XS)
const baseWidth = 375;
const baseHeight = 812;

/**
 * Width percentage to DP
 * Converts percentage of screen width to density-independent pixels (dp)
 * @param widthPercent - Percentage of screen width (0-100)
 */
export const wp = (widthPercent: number): number => {
  return (widthPercent * SCREEN_WIDTH) / 100;
};

/**
 * Height percentage to DP
 * Converts percentage of screen height to density-independent pixels (dp)
 * @param heightPercent - Percentage of screen height (0-100)
 */
export const hp = (heightPercent: number): number => {
  return (heightPercent * SCREEN_HEIGHT) / 100;
};

/**
 * Normalize font size based on screen width
 * Scales font size proportionally to screen width
 * @param size - Base font size
 */
export const normalize = (size: number): number => {
  const scale = SCREEN_WIDTH / baseWidth;
  const newSize = size * scale;
  
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2;
  }
};

/**
 * Scale value based on screen width
 * @param size - Base size value
 */
export const scale = (size: number): number => {
  return (SCREEN_WIDTH / baseWidth) * size;
};

/**
 * Vertical scale based on screen height
 * @param size - Base size value
 */
export const verticalScale = (size: number): number => {
  return (SCREEN_HEIGHT / baseHeight) * size;
};

/**
 * Moderate scale with factor
 * Moderates scaling with a factor (less aggressive scaling)
 * @param size - Base size value
 * @param factor - Scaling factor (default 0.5)
 */
export const moderateScale = (size: number, factor: number = 0.5): number => {
  return size + (scale(size) - size) * factor;
};

/**
 * Moderate vertical scale with factor
 * @param size - Base size value
 * @param factor - Scaling factor (default 0.5)
 */
export const moderateVerticalScale = (size: number, factor: number = 0.5): number => {
  return size + (verticalScale(size) - size) * factor;
};

/**
 * Get responsive spacing based on screen size
 */
export const spacing = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(12),
  lg: moderateScale(16),
  xl: moderateScale(20),
  xxl: moderateScale(24),
  xxxl: moderateScale(32),
};

/**
 * Get responsive border radius
 */
export const borderRadius = {
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(12),
  lg: moderateScale(16),
  xl: moderateScale(20),
  full: 9999,
};

/**
 * Get responsive font sizes
 */
export const fontSize = {
  xs: normalize(10),
  sm: normalize(12),
  base: normalize(14),
  md: normalize(16),
  lg: normalize(18),
  xl: normalize(20),
  xxl: normalize(24),
  xxxl: normalize(32),
  huge: normalize(40),
};

/**
 * Get responsive icon sizes
 */
export const iconSize = {
  xs: moderateScale(12),
  sm: moderateScale(16),
  md: moderateScale(20),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(40),
};

/**
 * Device type detection
 */
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isMediumDevice = SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414;
export const isLargeDevice = SCREEN_WIDTH >= 414;
export const isTablet = SCREEN_WIDTH >= 768;

/**
 * Safe area insets for notched devices
 */
export const safeAreaInsets = {
  top: Platform.OS === 'ios' ? (SCREEN_HEIGHT >= 812 ? 44 : 20) : 0,
  bottom: Platform.OS === 'ios' ? (SCREEN_HEIGHT >= 812 ? 34 : 0) : 0,
};

/**
 * Responsive dimensions object
 */
export const responsive = {
  screen: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  wp,
  hp,
  normalize,
  scale,
  verticalScale,
  moderateScale,
  moderateVerticalScale,
  spacing,
  borderRadius,
  fontSize,
  iconSize,
  isSmallDevice,
  isMediumDevice,
  isLargeDevice,
  isTablet,
  safeAreaInsets,
};

export default responsive;
