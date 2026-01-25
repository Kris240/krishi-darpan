import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ModernText } from '../../components/modern/ModernComponents';
import newTheme from '../../constants/newTheme';
import { useLanguage } from '../context/LanguageContext';
import LanguageModal from './LanguageModal';

interface LanguageToggleProps {
  onPress?: () => void;
}

/**
 * A compact language toggle button that shows the current language
 * Useful for headers and nav bars
 */
const LanguageToggle: React.FC<LanguageToggleProps> = ({ onPress }) => {
  const { language } = useLanguage();
  const [modalVisible, setModalVisible] = useState(false);

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      setModalVisible(true);
    }
  };

  return (
    <>
      <TouchableOpacity style={styles.container} onPress={handlePress}>
        <Ionicons name="globe-outline" size={20} color={newTheme.colors.text} />
        <ModernText variant="caption" style={styles.languageText}>
          {language.toUpperCase()}
        </ModernText>
      </TouchableOpacity>

      <LanguageModal 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: newTheme.spacing[2],
    borderRadius: newTheme.borderRadius.sm,
    backgroundColor: newTheme.colors.background,
  },
  languageText: {
    marginLeft: 4,
    color: newTheme.colors.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default LanguageToggle;