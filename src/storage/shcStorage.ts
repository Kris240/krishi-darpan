import apiService from '../services/apiService';

export interface SHCStatus {
  hasUploadedSHC: boolean;
  uploadDate?: string;
  shcId?: string;
}

export const SHCStorage = {
  // Check if user has uploaded SHC (now uses API instead of local storage)
  async hasUploadedSHC(): Promise<boolean> {
    try {
      console.log('📡 SHC Storage: Checking status via API...');
      const response = await apiService.checkSHCStatus();
      
      if (response.success) {
        const hasUploaded = response.data.hasUploadedSHC;
        console.log('✅ SHC Storage: API returned hasUploadedSHC:', hasUploaded);
        return hasUploaded;
      } else {
        console.log('⚠️ SHC Storage: API call failed, using offline mode');
        return false;
      }
    } catch (error) {
      // Less noisy error logging for network issues
      if (error instanceof Error && error.message.includes('Network request failed')) {
        console.log('📱 SHC Storage: Working offline - backend unavailable');
      } else {
        console.error('Error checking SHC status via API:', error);
      }
      return false;
    }
  },

  // Mark SHC as uploaded (now handled by API during upload, this is for compatibility)
  async markSHCUploaded(shcId?: string): Promise<void> {
    try {
      console.log('� SHC Storage: markSHCUploaded called - now handled by upload API');
      console.log('🆔 SHC ID:', shcId);
      // The upload API now automatically updates the user's uploaded_shc status
      // This method is kept for compatibility but doesn't need to do anything
      console.log('✅ SHC upload status is managed by the database via API');
    } catch (error) {
      console.error('Error in markSHCUploaded:', error);
    }
  },

  // Get SHC status details (now uses API)
  async getSHCStatus(): Promise<SHCStatus> {
    try {
      console.log('🔍 SHC Storage: Getting status details via API...');
      const response = await apiService.checkSHCStatus();
      
      if (response.success) {
        const status: SHCStatus = {
          hasUploadedSHC: response.data.hasUploadedSHC,
          uploadDate: response.data.uploadDate || undefined,
          shcId: response.data.shcId || undefined
        };
        console.log('✅ SHC Storage: API returned status:', status);
        return status;
      } else {
        console.log('⚠️ SHC Storage: API call failed, using offline mode');
        return { hasUploadedSHC: false };
      }
    } catch (error) {
      // Less noisy error logging for network issues
      if (error instanceof Error && error.message.includes('Network request failed')) {
        console.log('📱 SHC Storage: Working offline - backend unavailable');
      } else {
        console.error('Error getting SHC status via API:', error);
      }
      return { hasUploadedSHC: false };
    }
  },

  // Reset SHC status (for testing purposes - now requires database update)
  async resetSHCStatus(): Promise<void> {
    try {
      console.log('🔄 SHC Storage: Reset functionality would require backend API endpoint');
      console.log('� To reset: Update user.uploaded_shc = false in database and deactivate SHC records');
      
      // Note: In production, you'd want a proper API endpoint to reset SHC status
      // For now, this is mainly for development/testing
      console.log('⚠️ Reset not implemented - database-backed storage requires admin action');
    } catch (error) {
      console.error('Error in resetSHCStatus:', error);
    }
  }
};