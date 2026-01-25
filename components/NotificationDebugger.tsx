// Simple debug component to test notifications
import React from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import { notificationService } from '../src/services/notificationService';

export const NotificationDebugger = ({ navigation }: { navigation: any }) => {
  const testNotification = () => {
    try {
      notificationService.addNotification({
        title: 'Test Notification',
        message: 'This is a test notification to check if everything works!',
        type: 'info'
      });
      Alert.alert('Success', 'Test notification sent!');
    } catch (error) {
      Alert.alert('Error', `Failed to send notification: ${error}`);
    }
  };

  const testNavigation = () => {
    try {
      navigation?.navigate('Notifications');
      Alert.alert('Success', 'Navigation to Notifications worked!');
    } catch (error) {
      Alert.alert('Error', `Navigation failed: ${error}`);
    }
  };

  const testAddField = () => {
    try {
      navigation?.navigate('AddFieldDetails');
      Alert.alert('Success', 'Navigation to AddFieldDetails worked!');
    } catch (error) {
      Alert.alert('Error', `Navigation failed: ${error}`);
    }
  };

  return (
    <View style={{ padding: 20, backgroundColor: 'white' }}>
      <TouchableOpacity
        onPress={testNotification}
        style={{ backgroundColor: 'blue', padding: 10, margin: 5, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Test Notification</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        onPress={testNavigation}
        style={{ backgroundColor: 'green', padding: 10, margin: 5, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Test Notifications Navigation</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        onPress={testAddField}
        style={{ backgroundColor: 'orange', padding: 10, margin: 5, borderRadius: 5 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>Test Add Field Navigation</Text>
      </TouchableOpacity>
    </View>
  );
};