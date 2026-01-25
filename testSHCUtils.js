/**
 * Utility functions for testing SHC upload functionality
 * Add these functions temporarily to test the SHC upload status features
 */

import { SHCStorage } from '../src/storage/shcStorage';

// Helper functions for testing - you can add these to any screen temporarily

export const testSHCFunctions = {
  // Mark SHC as uploaded for testing
  async markSHCUploaded() {
    await SHCStorage.markSHCUploaded('test-shc-id');
    console.log('✅ Test: SHC marked as uploaded');
  },

  // Reset SHC status for testing
  async resetSHCStatus() {
    await SHCStorage.resetSHCStatus();
    console.log('🔄 Test: SHC status reset');
  },

  // Check current SHC status
  async checkSHCStatus() {
    const hasUploaded = await SHCStorage.hasUploadedSHC();
    const statusDetails = await SHCStorage.getSHCStatus();
    console.log('📊 Test: SHC Status:', { hasUploaded, statusDetails });
    return { hasUploaded, statusDetails };
  }
};

// You can add these buttons to any screen for testing:
/*
<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'green', margin: 5 }}
  onPress={testSHCFunctions.markSHCUploaded}
>
  <Text style={{ color: 'white' }}>Test: Mark SHC Uploaded</Text>
</TouchableOpacity>

<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'red', margin: 5 }}
  onPress={testSHCFunctions.resetSHCStatus}
>
  <Text style={{ color: 'white' }}>Test: Reset SHC Status</Text>
</TouchableOpacity>

<TouchableOpacity 
  style={{ padding: 10, backgroundColor: 'blue', margin: 5 }}
  onPress={testSHCFunctions.checkSHCStatus}
>
  <Text style={{ color: 'white' }}>Test: Check SHC Status</Text>
</TouchableOpacity>
*/