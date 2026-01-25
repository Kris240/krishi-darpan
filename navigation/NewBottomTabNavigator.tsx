import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import { lightTheme } from '../constants/newTheme';

// Import screens (we'll create these)
import NewFieldsScreen from '../screens/NewFieldsScreen';
import NewHomeScreen from '../screens/NewHomeScreen';
import NewMarketScreen from '../screens/NewMarketScreen';
import NewProfileScreen from '../screens/NewProfileScreen';
import NewWeatherScreen from '../screens/NewWeatherScreen';

const Tab = createBottomTabNavigator();

interface TabBarIconProps {
  focused: boolean;
  color: string;
  size: number;
}

const getTabBarIcon = (routeName: string) => {
  return ({ focused, color, size }: TabBarIconProps) => {
    let iconName: keyof typeof Ionicons.glyphMap;
    
    switch (routeName) {
      case 'Home':
        iconName = focused ? 'home' : 'home-outline';
        break;
      case 'Fields':
        iconName = focused ? 'leaf' : 'leaf-outline';
        break;
      case 'Weather':
        iconName = focused ? 'partly-sunny' : 'partly-sunny-outline';
        break;
      case 'Market':
        iconName = focused ? 'trending-up' : 'trending-up-outline';
        break;
      case 'Profile':
        iconName = focused ? 'person' : 'person-outline';
        break;
      default:
        iconName = 'help-outline';
    }
    
    return (
      <View style={styles.tabIconContainer}>
        <Ionicons name={iconName} size={size} color={color} />
        {focused && <View style={[styles.activeDot, { backgroundColor: color }]} />}
      </View>
    );
  };
};

export default function NewBottomTabNavigator() {
  const theme = lightTheme;
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: getTabBarIcon(route.name),
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          paddingTop: theme.spacing[2],
          paddingBottom: theme.spacing[2], // reduce bottom padding
          height: 58, // reduce height to move bar up
          marginBottom: 20, // move the bar further up from the bottom edge
          ...theme.shadows.lg,
        },
        tabBarLabelStyle: {
          fontSize: theme.typography.xs,
          fontWeight: theme.typography.medium,
          marginTop: theme.spacing[1],
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={NewHomeScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ModernText 
              variant="caption" 
              style={{ color, fontWeight: focused ? theme.typography.semibold : theme.typography.normal }}
            >
              Home
            </ModernText>
          ),
        }}
      />
      <Tab.Screen 
        name="Fields" 
        component={NewFieldsScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ModernText 
              variant="caption" 
              style={{ color, fontWeight: focused ? theme.typography.semibold : theme.typography.normal }}
            >
              Fields
            </ModernText>
          ),
        }}
      />
      <Tab.Screen 
        name="Weather" 
        component={NewWeatherScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ModernText 
              variant="caption" 
              style={{ color, fontWeight: focused ? theme.typography.semibold : theme.typography.normal }}
            >
              Weather
            </ModernText>
          ),
        }}
      />
      <Tab.Screen 
        name="Market" 
        component={NewMarketScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ModernText 
              variant="caption" 
              style={{ color, fontWeight: focused ? theme.typography.semibold : theme.typography.normal }}
            >
              Market
            </ModernText>
          ),
        }}
      />
      <Tab.Screen 
        name="Profile" 
        component={NewProfileScreen}
        options={{
          tabBarLabel: ({ focused, color }) => (
            <ModernText 
              variant="caption" 
              style={{ color, fontWeight: focused ? theme.typography.semibold : theme.typography.normal }}
            >
              Profile
            </ModernText>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    marginTop: 2,
  },
});