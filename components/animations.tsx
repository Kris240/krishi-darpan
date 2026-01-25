import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleProp, ViewStyle } from 'react-native';

// FadeInView: simple fade + upward translate on mount
export const FadeInView: React.FC<{
  duration?: number;
  delay?: number;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  translate?: number;
}> = ({ duration = 400, delay = 0, style, children, translate = 12 }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(translate)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration, delay, useNativeDriver: true })
    ]).start();
  }, [duration, delay, opacity, translateY]);
  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}> {children} </Animated.View>
  );
};

// ScaleOnPress: subtle press feedback (Android friendly)
export const ScaleOnPress: React.FC<{
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
}> = ({ children, onPress, style, scaleTo = 0.96 }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const animate = (to: number) => {
    Animated.timing(scale, { toValue: to, duration: 90, useNativeDriver: true }).start();
  };
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animate(scaleTo)}
      onPressOut={() => animate(1)}
      style={({ pressed }) => [{ opacity: pressed ? 0.95 : 1 }, style]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>
    </Pressable>
  );
};

// StaggerContainer: wraps children and animates them in sequence
export const StaggerContainer: React.FC<{
  children: React.ReactNode[] | React.ReactNode;
  interval?: number;
  initialDelay?: number;
}> = ({ children, interval = 120, initialDelay = 0 }) => {
  const items = React.Children.toArray(children);
  return (
    <>
      {items.map((child, idx) => (
        <FadeInView key={idx} delay={initialDelay + idx * interval}>{child}</FadeInView>
      ))}
    </>
  );
};

export default { FadeInView, ScaleOnPress, StaggerContainer };
