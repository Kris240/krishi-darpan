import { Asset } from 'expo-asset';
import * as FileSystem from 'expo-file-system/legacy';

export interface CropData {
  crop: string;
  msp: number | string;
  region: string;
}

/**
 * Loads the dataset from assets/data/dataset.txt
 * 
 * In development, reads directly from bundle directory.
 * In production, uses expo-asset to resolve the bundled file.
 * 
 * The dataset is in JSON Lines format (one JSON object per line).
 */
export async function loadDataset(): Promise<CropData[]> {
  try {
    let datasetContent: string;
    
    // For production builds, use expo-asset to resolve the bundled file
    try {
      // Use Asset to resolve the bundled file path
      const asset = Asset.fromModule(require('../../assets/data/dataset.txt'));
      await asset.downloadAsync();
      
      if (!asset.localUri) {
        throw new Error('Failed to download dataset asset');
      }
      
      datasetContent = await FileSystem.readAsStringAsync(asset.localUri);
    } catch (assetError) {
      console.error('Failed to load dataset via Asset:', assetError);
      throw new Error('Dataset file not found in bundle');
    }
    
    // Parse JSON Lines format (one JSON object per line)
    const lines = datasetContent.trim().split('\n');
    const dataset: CropData[] = [];
    
    for (const line of lines) {
      if (line.trim()) {
        try {
          const cropData = JSON.parse(line.trim()) as CropData;
          dataset.push(cropData);
        } catch (parseError) {
          console.warn('Failed to parse dataset line:', line, parseError);
        }
      }
    }
    
    return dataset;
  } catch (error) {
    console.error('Error loading dataset:', error);
    
    // Return fallback data if file loading fails
    return [
      { crop: 'Wheat', msp: 2125, region: 'Punjab' },
      { crop: 'Rice', msp: 2183, region: 'Punjab' },
      { crop: 'Cotton', msp: '6500-6200', region: 'Punjab' },
    ];
  }
}

/**
 * Get crops by region
 */
export async function getCropsByRegion(region: string): Promise<CropData[]> {
  const dataset = await loadDataset();
  return dataset.filter(crop => 
    crop.region.toLowerCase().includes(region.toLowerCase())
  );
}

/**
 * Search crops by name
 */
export async function searchCrops(query: string): Promise<CropData[]> {
  const dataset = await loadDataset();
  return dataset.filter(crop => 
    crop.crop.toLowerCase().includes(query.toLowerCase())
  );
}