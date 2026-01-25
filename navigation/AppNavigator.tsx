import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

// Import all screens
import AddFieldDetailsScreen from '../screens/AddFieldDetailsScreen';
import AdvisoryScreen from '../screens/AdvisoryScreen';
import CropRecommendationScreen from '../screens/CropRecommendationScreen';
import FertilizerScreen from '../screens/FertilizerScreen';
import FieldDetailsScreen from '../screens/FieldDetailsScreen';
import FieldsListScreen from '../screens/FieldsListScreen';
import KrishiBotAssistScreen from '../screens/KrishiBotAssistScreen';
import NewLoginScreen from '../screens/NewLoginScreen';
import NewMainHomeScreen from '../screens/NewMainHomeScreen';
import NewMarketScreen from '../screens/NewMarketScreen';
import NewRegisterScreen from '../screens/NewRegisterScreen';
import NewWelcomeScreen from '../screens/NewWelcomeScreen';
import PestManagementScreen from '../screens/PestManagementScreen';
import PhotoDiagnosisResultScreen from '../screens/PhotoDiagnosisResultScreen';
import SHCInfoScreen from '../screens/SHCInfoScreen';
import SHCUploadScreen from '../screens/SHCUploadScreen';
import SprayWindowsScreen from '../screens/SprayWindowsScreen';
import { PesticidePhotoScreen } from '../src/screens/PesticidePhotoScreen';
import { WeatherScreen } from '../src/screens/weather/WeatherScreen';

import newTheme from '../constants/newTheme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

        if (route.name === 'Home') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Fields') {
          iconName = focused ? 'leaf' : 'leaf-outline';
        } else if (route.name === 'Weather') {
          iconName = focused ? 'partly-sunny' : 'partly-sunny-outline';
        } else if (route.name === 'Advisory') {
          iconName = focused ? 'bulb' : 'bulb-outline';
        } else if (route.name === 'Chat') {
          iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
        } else {
          iconName = 'help-outline';
        }          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: newTheme.colors.primary,
        tabBarInactiveTintColor: newTheme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: newTheme.colors.surface,
          borderTopColor: newTheme.colors.border,
          paddingTop: 8,
          paddingBottom: 8,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={NewMainHomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="Fields" 
        component={FieldsListScreen}
        options={{ tabBarLabel: 'My Fields' }}
      />
      <Tab.Screen 
        name="Weather" 
        component={WeatherScreen}
        options={{ tabBarLabel: 'Weather' }}
      />
      <Tab.Screen 
        name="Advisory" 
        component={AdvisoryScreen}
        options={{ tabBarLabel: 'Advisory' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={KrishiBotAssistScreen}
        options={{ tabBarLabel: 'Chat' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
        }}
      >
        <Stack.Screen name="Welcome" component={NewWelcomeScreen} />
        <Stack.Screen name="Register" component={NewRegisterScreen} />
        <Stack.Screen name="Login" component={NewLoginScreen} />
        <Stack.Screen name="SHCUpload" component={SHCUploadScreen} />
        <Stack.Screen name="SHCInfo" component={SHCInfoScreen} />
        <Stack.Screen name="MainApp" component={MainTabs} />
        <Stack.Screen name="FieldDetails" component={FieldDetailsScreen} />
        <Stack.Screen name="AddFieldDetails" component={AddFieldDetailsScreen} />
        <Stack.Screen name="PhotoDiagnosisResult" component={PhotoDiagnosisResultScreen} />
        <Stack.Screen name="CropRecommendation" component={CropRecommendationScreen} />
        <Stack.Screen name="Fertilizer" component={FertilizerScreen} />
        <Stack.Screen name="KrishiBot" component={KrishiBotAssistScreen} />
        <Stack.Screen name="SprayWindows" component={SprayWindowsScreen} />
        <Stack.Screen name="Market" component={NewMarketScreen} />
        <Stack.Screen name="PestManagement" component={PestManagementScreen} />
        <Stack.Screen name="PhotoDiagnosis" component={PesticidePhotoScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}