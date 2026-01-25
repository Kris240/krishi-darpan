import { theme } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useLanguage } from '../../context/LanguageContext';
import { t } from '../../utils/translations';

interface ProfileScreenProps {
  navigation: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const { language, setLanguage } = useLanguage();
  const languageOptions = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ' },
    { code: 'ml', label: 'മലയാളം' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.darkText} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{t('profile', 'profileTitle', language)}</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Language Picker */}
      <View style={styles.languagePickerContainer}>
        <Text style={styles.languagePickerLabel}>{t('profile', 'selectLanguage', language) || 'Select Language'}:</Text>
        <View style={styles.languagePickerRow}>
          {languageOptions.map(opt => (
            <TouchableOpacity
              key={opt.code}
              style={[styles.languageButton, language === opt.code && styles.languageButtonActive]}
              onPress={() => setLanguage(opt.code as any)}
            >
              <Text style={[styles.languageButtonText, language === opt.code && styles.languageButtonTextActive]}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.profileCard}>
          <Text style={styles.avatar}></Text>
          <Text style={styles.name}>John Anderson</Text>
          <Text style={styles.email}>john.anderson@farm.com</Text>
        </View>

        <View style={styles.achievementsCard}>
          <Text style={styles.sectionTitle}>{t('profile', 'achievementsTitle', language)}</Text>
          <View style={styles.achievementItem}>
            <Ionicons name="star" size={22} color="#f59e42" style={{marginRight: 10}} />
            <View>
              <Text style={styles.achievementTitle}>{t('achievements', 'earlyAdopter', language)}</Text>
              <Text style={styles.achievementDesc}>{t('profile', 'earlyAdopterDesc', language)}</Text>
            </View>
          </View>
          <View style={styles.achievementItem}>
            <Ionicons name="cloud-upload-outline" size={22} color="#38bdf8" style={{marginRight: 10}} />
            <View>
              <Text style={styles.achievementTitle}>{t('profile', 'uploadSHC', language)}</Text>
              <Text style={styles.achievementDesc}>{t('profile', 'uploadSHCDesc', language)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.settingsCard}>
          <Text style={styles.sectionTitle}>{t('profile', 'settingsTitle', language)}</Text>
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.settingText}>{t('profile', 'notifications', language)}</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#E0E0E0', true: theme.colors.primary + '40' }}
              thumbColor={notifications ? theme.colors.primary : '#FFFFFF'}
            />
          </View>
          <TouchableOpacity style={styles.settingItem} onPress={() => Alert.alert(t('profile', 'helpTitle', language), t('profile', 'helpDesc', language))}>
            <View style={styles.settingLeft}>
              <Ionicons name="help-circle-outline" size={20} color={theme.colors.primary} />
              <Text style={styles.settingText}>{t('profile', 'helpSupport', language)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={theme.colors.mediumGray} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={() => Alert.alert(t('profile', 'logoutTitle', language), t('profile', 'logoutDesc', language))}>
          <Ionicons name="log-out-outline" size={20} color="#F44336" />
          <Text style={styles.logoutText}>{t('profile', 'signOut', language)}</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.darkText,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  languagePickerContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  languagePickerLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: theme.colors.darkText,
  },
  languagePickerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  languageButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  languageButtonActive: {
    backgroundColor: theme.colors.primary,
  },
  languageButtonText: {
    fontSize: 15,
    color: theme.colors.darkText,
  },
  languageButtonTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    fontSize: 48,
    marginBottom: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: theme.colors.mediumGray,
  },
  achievementsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.darkText,
  },
  achievementDesc: {
    fontSize: 13,
    color: theme.colors.mediumGray,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.darkText,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    fontSize: 16,
    color: theme.colors.darkText,
    marginLeft: 12,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#F44336',
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F44336',
  },
});
