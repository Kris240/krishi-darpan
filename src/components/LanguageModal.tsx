import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Modal,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { LanguageSwitcher } from '.';
import { ModernText } from '../../components/modern/ModernComponents';
import newTheme from '../../constants/newTheme';
import { useLanguage } from '../context/LanguageContext';
import { t } from '../utils/translations';

interface LanguageModalProps {
  visible: boolean;
  onClose: () => void;
}

/**
 * A modal for selecting language
 */
const LanguageModal: React.FC<LanguageModalProps> = ({ visible, onClose }) => {
  const { language } = useLanguage();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.modalHeader}>
            <ModernText variant="h3" style={styles.modalTitle}>
              {t('common', 'selectLanguage', language) || 'Select Language'}
            </ModernText>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={newTheme.colors.text} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalContent}>
            <ModernText variant="body" style={styles.modalDescription}>
              {t('common', 'selectYourPreferredLanguage', language) || 'Select your preferred language'}
            </ModernText>
            <LanguageSwitcher />
          </View>
          
          <TouchableOpacity style={styles.doneButton} onPress={onClose}>
            <ModernText variant="body" style={styles.doneButtonText}>
              {t('common', 'done', language)}
            </ModernText>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    width: '80%',
    backgroundColor: newTheme.colors.surface,
    borderRadius: newTheme.borderRadius.lg,
    padding: newTheme.spacing[5],
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: newTheme.colors.text,
  },
  closeButton: {
    padding: newTheme.spacing[1],
  },
  modalContent: {
    alignItems: 'center',
    marginBottom: newTheme.spacing[5],
  },
  modalDescription: {
    textAlign: 'center',
    marginBottom: newTheme.spacing[4],
    color: newTheme.colors.textMuted,
  },
  doneButton: {
    backgroundColor: newTheme.colors.primary,
    borderRadius: newTheme.borderRadius.md,
    padding: newTheme.spacing[3],
    alignItems: 'center',
    marginTop: newTheme.spacing[4],
  },
  doneButtonText: {
    color: newTheme.colors.white,
    fontWeight: '600',
  },
});

export default LanguageModal;