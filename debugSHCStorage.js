/**
 * Debug SHC Storage Issues
 * This file helps debug why SHC status is shared between users
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from '../src/services/apiService';
import { SHCStorage } from '../src/storage/shcStorage';

export const debugSHCStorage = {
  // Show all AsyncStorage keys related to SHC
  async showAllSHCKeys() {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const shcKeys = allKeys.filter(key => key.includes('shc') || key.includes('SHC'));
      console.log('🔍 All SHC-related AsyncStorage keys:', shcKeys);
      
      for (const key of shcKeys) {
        const value = await AsyncStorage.getItem(key);
        console.log(`   ${key}: ${value}`);
      }
      
      return shcKeys;
    } catch (error) {
      console.error('Error showing SHC keys:', error);
    }
  },

  // Show current user info and SHC status
  async debugCurrentUser() {
    try {
      console.log('👤 Current User Debug:');
      const user = await apiService.getCurrentUser();
      console.log('   User ID:', user?._id);
      console.log('   User Name:', user?.name);
      console.log('   User Email:', user?.email);
      
      const hasUploaded = await SHCStorage.hasUploadedSHC();
      console.log('   SHC Uploaded:', hasUploaded);
      
      const status = await SHCStorage.getSHCStatus();
      console.log('   SHC Status Details:', status);
      
      return { user, hasUploaded, status };
    } catch (error) {
      console.error('Error debugging current user:', error);
    }
  },

  // Clear all SHC data for all users
  async clearAllSHCData() {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const shcKeys = allKeys.filter(key => key.includes('shc') || key.includes('SHC') || key.includes('user_shc'));
      console.log('🧹 Clearing all SHC keys:', shcKeys);
      await AsyncStorage.multiRemove(shcKeys);
      console.log('✅ All SHC data cleared');
    } catch (error) {
      console.error('Error clearing SHC data:', error);
    }
  },

  // Test user-specific storage with fake IDs
  async testUserSpecificStorage() {
    try {
      console.log('🧪 Testing user-specific storage...');
      
      // Simulate different users
      const user1Id = 'test_user_1';
      const user2Id = 'test_user_2';
      
      // Set SHC for user 1
      await AsyncStorage.setItem(`user_shc_uploaded_${user1Id}`, 'true');
      await AsyncStorage.setItem(`user_shc_data_${user1Id}`, JSON.stringify({
        hasUploadedSHC: true,
        uploadDate: new Date().toISOString(),
        shcId: 'test_shc_1'
      }));
      
      // Check user 1 status
      const user1Status = await AsyncStorage.getItem(`user_shc_uploaded_${user1Id}`);
      console.log('   User 1 SHC Status:', user1Status);
      
      // Check user 2 status (should be null)
      const user2Status = await AsyncStorage.getItem(`user_shc_uploaded_${user2Id}`);
      console.log('   User 2 SHC Status:', user2Status);
      
      console.log('✅ User-specific storage test complete');
      
      return { user1Status, user2Status };
    } catch (error) {
      console.error('Error testing user-specific storage:', error);
    }
  }
};

// Usage: Add this to a screen temporarily to debug
/*
import { debugSHCStorage } from './debugSHCStorage';

// Add these buttons to any screen:
<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'orange', margin: 5 }}
  onPress={debugSHCStorage.showAllSHCKeys}
>
  <Text style={{ color: 'white' }}>Debug: Show All SHC Keys</Text>
</TouchableOpacity>

<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'purple', margin: 5 }}
  onPress={debugSHCStorage.debugCurrentUser}
>
  <Text style={{ color: 'white' }}>Debug: Current User & SHC Status</Text>
</TouchableOpacity>

<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'red', margin: 5 }}
  onPress={debugSHCStorage.clearAllSHCData}
>
  <Text style={{ color: 'white' }}>Debug: Clear All SHC Data</Text>
</TouchableOpacity>
*/