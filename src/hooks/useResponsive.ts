import { useEffect, useState } from 'react';
import { Dimensions, ScaledSize } from 'react-native';
import responsive from '../utils/responsive';

/**
 * Custom hook for responsive design
 * Automatically updates when screen dimensions change (rotation, etc.)
 */
export const useResponsive = () => {
  const [dimensions, setDimensions] = useState(() => Dimensions.get('window'));

  useEffect(() => {
    const onChange = ({ window }: { window: ScaledSize }) => {
      setDimensions(window);
    };

    const subscription = Dimensions.addEventListener('change', onChange);

    return () => {
      if (subscription?.remove) {
        subscription.remove();
      }
    };
  }, []);

  const { width, height } = dimensions;

  return {
    width,
    height,
    isSmallDevice: width < 375,
    isMediumDevice: width >= 375 && width < 414,
    isLargeDevice: width >= 414,
    isTablet: width >= 768,
    isPortrait: height > width,
    isLandscape: width > height,
    ...responsive,
  };
};

/**
 * Hook to get responsive value based on device size
 */
export const useResponsiveValue = <T,>(values: {
  small?: T;
  medium?: T;
  large?: T;
  tablet?: T;
  default: T;
}): T => {
  const { isSmallDevice, isMediumDevice, isLargeDevice, isTablet } = useResponsive();

  if (isTablet && values.tablet !== undefined) return values.tablet;
  if (isLargeDevice && values.large !== undefined) return values.large;
  if (isMediumDevice && values.medium !== undefined) return values.medium;
  if (isSmallDevice && values.small !== undefined) return values.small;
  
  return values.default;
};

export default useResponsive;
