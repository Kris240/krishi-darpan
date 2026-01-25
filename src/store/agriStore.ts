import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface Field {
  id: string;
  name: string;
  location: string;
  area: number;
  cropType: string;
  plantingDate: string;
  ndvi: number;
  soilMoisture: number;
}

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  fieldId?: string;
}

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  condition: string;
  forecast: {
    date: string;
    high: number;
    low: number;
    condition: string;
    precipitation: number;
  }[];
}

interface AgriState {
  // User data
  userProfile: {
    name: string;
    email: string;
    farmName: string;
    location: string;
  } | null;

  // Fields management
  fields: Field[];
  selectedFieldId: string | null;

  // Crops
  selectedCrop: string;
  availableCrops: string[];

  // Tasks
  tasks: Task[];

  // Weather
  weatherData: WeatherData | null;

  // Settings
  settings: {
    units: 'metric' | 'imperial';
    notifications: boolean;
    language: string;
  };

  // Actions
  setUserProfile: (profile: AgriState['userProfile']) => void;
  addField: (field: Field) => void;
  updateField: (id: string, updates: Partial<Field>) => void;
  deleteField: (id: string) => void;
  setSelectedField: (id: string | null) => void;
  setSelectedCrop: (crop: string) => void;
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  setWeatherData: (weather: WeatherData) => void;
  updateSettings: (settings: Partial<AgriState['settings']>) => void;
}

export const useAgriStore = create<AgriState>()(
  persist(
    (set, get) => ({
      // Initial state
      userProfile: null,
      fields: [
        {
          id: '1',
          name: 'North Field',
          location: 'Sector A',
          area: 25.5,
          cropType: 'Corn',
          plantingDate: '2024-03-15',
          ndvi: 0.75,
          soilMoisture: 65,
        },
        {
          id: '2',
          name: 'South Field',
          location: 'Sector B',
          area: 18.3,
          cropType: 'Wheat',
          plantingDate: '2024-04-01',
          ndvi: 0.68,
          soilMoisture: 58,
        },
      ],
      selectedFieldId: '1',
      selectedCrop: 'Corn',
      availableCrops: ['Corn', 'Wheat', 'Soybeans', 'Rice', 'Cotton', 'Barley'],
      tasks: [
        {
          id: '1',
          title: 'Check irrigation system',
          description: 'Inspect all irrigation lines and sprinklers',
          dueDate: '2024-12-25',
          priority: 'high',
          completed: false,
          fieldId: '1',
        },
        {
          id: '2',
          title: 'Apply fertilizer',
          description: 'Apply nitrogen fertilizer to north field',
          dueDate: '2024-12-27',
          priority: 'medium',
          completed: false,
          fieldId: '1',
        },
      ],
      weatherData: null,
      settings: {
        units: 'metric',
        notifications: true,
        language: 'en',
      },

      // Actions
      setUserProfile: (profile) => set({ userProfile: profile }),

      addField: (field) => set((state) => ({
        fields: [...state.fields, field],
      })),

      updateField: (id, updates) => set((state) => ({
        fields: state.fields.map(field =>
          field.id === id ? { ...field, ...updates } : field
        ),
      })),

      deleteField: (id) => set((state) => ({
        fields: state.fields.filter(field => field.id !== id),
        selectedFieldId: state.selectedFieldId === id ? null : state.selectedFieldId,
      })),

      setSelectedField: (id) => set({ selectedFieldId: id }),

      setSelectedCrop: (crop) => set({ selectedCrop: crop }),

      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, task],
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map(task =>
          task.id === id ? { ...task, ...updates } : task
        ),
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter(task => task.id !== id),
      })),

      setWeatherData: (weather) => set({ weatherData: weather }),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings },
      })),
    }),
    {
      name: 'agri-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        userProfile: state.userProfile,
        fields: state.fields,
        selectedFieldId: state.selectedFieldId,
        selectedCrop: state.selectedCrop,
        tasks: state.tasks,
        settings: state.settings,
      }),
    }
  )
);