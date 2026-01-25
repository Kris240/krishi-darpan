import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// Types
export interface User {
  name: string;
  phone: string;
  email?: string;
  location?: {
    lat: number;
    lon: number;
  };
  hasSHC: boolean;
}

export interface CurrentCrop {
  selection: string;
  otherText?: string;
  isSupported: boolean;
}

export interface SHCData {
  rawImageUri?: string;
  parsed: Record<string, string | number>;
}

export interface WeatherData {
  current?: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
  };
  daily?: Array<{
    date: string;
    maxTemp: number;
    minTemp: number;
    rainChance: number;
    condition: string;
  }>;
  lastUpdated?: number;
  locationName?: string;
}

export interface Field {
  id: number;
  name: string;
  crop: string;
  area: string;
  lastUpdated: string;
  status: 'active' | 'warning' | 'inactive';
  location?: {
    latitude: number;
    longitude: number;
  };
  soilType?: string;
  notes?: string;
}

export interface FeatureFlags {
  predictions: boolean;
  weatherEnabled: boolean;
  chatbotEnabled: boolean;
}

// Store interface
interface AppStore {
  // User state
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (updates: Partial<User>) => void;

  // Fields state
  fields: Field[];
  addField: (field: Omit<Field, 'id' | 'lastUpdated'>) => void;
  setFields: (fields: Field[]) => void;
  updateField: (id: number, updates: Partial<Field>) => void;
  removeField: (id: number) => void;

  // Current crop state
  currentCrop: CurrentCrop | null;
  setCurrentCrop: (crop: CurrentCrop | null) => void;

  // SHC state
  shc: SHCData | null;
  setSHC: (shc: SHCData | null) => void;

  // Weather state
  weather: WeatherData | null;
  setWeather: (weather: WeatherData | null) => void;

  // Feature flags
  features: FeatureFlags;
  setFeature: (feature: keyof FeatureFlags, enabled: boolean) => void;

  // Actions
  clearAll: () => void;
}

// Default values
const defaultUser: User | null = null;
const defaultFields: Field[] = [];
const defaultCrop: CurrentCrop | null = null;
const defaultSHC: SHCData | null = null;
const defaultWeather: WeatherData | null = null;
const defaultFeatures: FeatureFlags = {
  predictions: true,
  weatherEnabled: true,
  chatbotEnabled: true,
};

// Store implementation
export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: defaultUser,
      fields: defaultFields,
      currentCrop: defaultCrop,
      shc: defaultSHC,
      weather: defaultWeather,
      features: defaultFeatures,

      // User actions
      setUser: (user) => set({ user }),
      updateUser: (updates) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, ...updates } });
        }
      },

      // Field actions
      addField: (fieldData) => {
        const fields = get().fields;
        const newId = Math.max(0, ...fields.map(f => f.id)) + 1;
        const newField: Field = {
          ...fieldData,
          id: newId,
          lastUpdated: new Date().toISOString(),
        };
        set({ fields: [...fields, newField] });
      },
      setFields: (fields) => {
        set({ fields });
      },
      updateField: (id, updates) => {
        const fields = get().fields;
        const updatedFields = fields.map(field => 
          field.id === id 
            ? { ...field, ...updates, lastUpdated: new Date().toISOString() }
            : field
        );
        set({ fields: updatedFields });
      },
      removeField: (id) => {
        const fields = get().fields;
        const updatedFields = fields.filter(field => field.id !== id);
        set({ fields: updatedFields });
      },

      // Crop actions
      setCurrentCrop: (crop) => set({ currentCrop: crop }),

      // SHC actions
      setSHC: (shc) => {
        set({ shc });
        // Update user hasSHC flag when SHC is set
        const user = get().user;
        if (user) {
          set({ user: { ...user, hasSHC: !!shc } });
        }
      },

      // Weather actions
      setWeather: (weather) => set({ weather }),

      // Feature flags
      setFeature: (feature, enabled) => {
        const features = get().features;
        set({ features: { ...features, [feature]: enabled } });
      },

      // Clear all data
      clearAll: () => {
        set({
          user: defaultUser,
          fields: defaultFields,
          currentCrop: defaultCrop,
          shc: defaultSHC,
          weather: defaultWeather,
          features: defaultFeatures,
        });
      },
    }),
    {
      name: 'agri-store',
      storage: createJSONStorage(() => AsyncStorage),
      // Don't persist large image URIs
      partialize: (state) => ({
        user: state.user,
        fields: state.fields,
        currentCrop: state.currentCrop,
        shc: state.shc ? { parsed: state.shc.parsed } : null, // Skip rawImageUri
        weather: state.weather,
        features: state.features,
      }),
    }
  )
);

// Selector hooks for better performance
export const useUser = () => useAppStore((state) => state.user);
export const useFields = () => useAppStore((state) => state.fields);
export const useCurrentCrop = () => useAppStore((state) => state.currentCrop);
export const useSHC = () => useAppStore((state) => state.shc);
export const useWeather = () => useAppStore((state) => state.weather);
export const useFeatures = () => useAppStore((state) => state.features);