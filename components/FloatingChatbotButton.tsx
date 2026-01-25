import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

const FloatingChatbotButton = () => {
  const navigation = useNavigation();
  const route = useRoute();
  // Adjust position based on screen
  const isHome = route.name === 'Home' || route.name === 'NewMainHomeScreen';
  const fabStyle = [
    styles.fab,
    { bottom: isHome ? -8 : 16 }, // Overlap menu bar for Home, slightly above for others
  ];
  return (
    <TouchableOpacity
      style={fabStyle}
      onPress={() => (navigation as any).navigate('KrishiBotAssistScreen')}
      activeOpacity={0.8}
    >
      <Ionicons name="chatbubble-ellipses" size={28} color="#fff" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: 24,
    zIndex: 100,
    backgroundColor: '#3b82f6',
    borderRadius: 28,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 6,
  },
});

export default FloatingChatbotButton;
