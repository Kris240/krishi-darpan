import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import CommunityScreen from '../screens/CommunityScreen';

// Import all screens
import AboutAppScreen from '../screens/AboutAppScreen';
import AddFieldDetailsScreen from '../screens/AddFieldDetailsScreen';
import AdvisoryScreen from '../screens/AdvisoryScreen';
import CropRecommendationScreen from '../screens/CropRecommendationScreen';
import FarmersMutualCommunityScreen from '../screens/FarmersMutualCommunityScreen';
import FertilizerScreen from '../screens/FertilizerScreen';
import FieldDetailsScreen from '../screens/FieldDetailsScreen';
import GovernmentSchemesCommunity from '../screens/GovernmentSchemesCommunity';
import HelpSupportScreen from '../screens/HelpSupportScreen';
import KrishiBotAssistScreen from '../screens/KrishiBotAssistScreen';
import LocalCommunityScreen from '../screens/LocalCommunityScreen';
import NewFieldsScreen from '../screens/NewFieldsScreen';
import NewLoginScreen from '../screens/NewLoginScreen';
import NewMainHomeScreen from '../screens/NewMainHomeScreen';
import NewMarketScreen from '../screens/NewMarketScreen';
import NewProfileScreen from '../screens/NewProfileScreen';
import NewRegisterScreen from '../screens/NewRegisterScreen';
import NewWelcomeScreen from '../screens/NewWelcomeScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import PestManagementScreen from '../screens/PestManagementScreen';
import PhotoDiagnosisResultScreen from '../screens/PhotoDiagnosisResultScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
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
        component={NewFieldsScreen}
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
          name="Community" 
          component={CommunityScreen}
          options={{ 
            tabBarLabel: 'Community',
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons name={focused ? 'people' : 'people-outline'} size={size} color={color} />
            ),
          }}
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
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="FieldDetails" component={FieldDetailsScreen} />
        <Stack.Screen name="AddFieldDetails" component={AddFieldDetailsScreen} />
        <Stack.Screen name="PhotoDiagnosisResult" component={PhotoDiagnosisResultScreen} />
        <Stack.Screen name="CropRecommendation" component={CropRecommendationScreen} />
        <Stack.Screen name="Fertilizer" component={FertilizerScreen} />
  <Stack.Screen name="KrishiBotAssistScreen" component={KrishiBotAssistScreen} />
  <Stack.Screen name="PlantDiseaseScreen" component={require('../screens/PlantDiseaseScreen').default} />
        <Stack.Screen name="SprayWindows" component={SprayWindowsScreen} />
        <Stack.Screen name="Market" component={NewMarketScreen} />
        <Stack.Screen name="Profile" component={NewProfileScreen} />
        <Stack.Screen name="AboutApp" component={AboutAppScreen} />
        <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
        <Stack.Screen name="PestManagement" component={PestManagementScreen} />
        <Stack.Screen name="PhotoDiagnosis" component={PesticidePhotoScreen} />
        <Stack.Screen name="Community" component={CommunityScreen} />
        <Stack.Screen
          name="FarmersMutualCommunity"
          component={FarmersMutualCommunityScreen}
          options={{ title: 'Farmers Mutual Community' }}
        />
        <Stack.Screen
          name="GovernmentSchemesCommunity"
          component={GovernmentSchemesCommunity}
          options={{ title: 'Government Schemes Community' }}
        />
          <Stack.Screen
            name="LocalCommunity"
            component={LocalCommunityScreen}
            options={{ title: 'Local Farmers Community' }}
          />
      </Stack.Navigator>
    </NavigationContainer>
  );
}