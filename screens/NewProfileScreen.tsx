import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import FloatingChatbotButton from '../components/FloatingChatbotButton';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';
import LanguageSwitcher from '../src/components/LanguageSwitcher';
import { useLanguage } from '../src/context/LanguageContext';
import { useCurrentUser } from '../src/hooks/useCurrentUser';
import apiService from '../src/services/apiService';
import { useAppStore } from '../src/store/useAppStore';
import responsive from '../src/utils/responsive';
import { t } from '../src/utils/translations';

const { wp, hp, spacing, fontSize, borderRadius, iconSize, moderateScale } = responsive;

interface FarmerProfile {
  name: string;
  location: string;
  farmSize: string;
  primaryCrops: string[];
  joinDate: string;
  totalFields: number;
  totalEarnings: string;
}



const achievements = [
  {
    id: 1,
    titleKey: 'earlyAdopter',
    description: {
      en: 'First 100 farmers on platform',
      pa: 'ਪਲੇਟਫਾਰਮ ਤੇ ਪਹਿਲੇ 100 ਕਿਸਾਨ',
      hi: 'प्लेटफ़ॉर्म पर पहले 100 किसान'
    },
    icon: 'medal',
    color: newTheme.colors.warning
  },
  {
    id: 2,
    titleKey: 'shcExpert',
    description: {
      en: 'Completed soil health analysis',
      pa: 'ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ ਪੂਰਾ ਕੀਤਾ',
      hi: 'मिट्टी स्वास्थ्य विश्लेषण पूरा किया'
    },
    icon: 'leaf',
    color: newTheme.colors.success
  }
];

export default function NewProfileScreen({ navigation }: { navigation: any }) {
  const { user, loading, refreshUser } = useCurrentUser();
  const { language } = useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(false);
  const [fields, setFields] = useState<any[]>([]);
  const [fieldsLoading, setFieldsLoading] = useState(true);

  // Function to fetch user's fields data
  const fetchFields = async () => {
    if (!user) return;
    
    try {
      setFieldsLoading(true);
      console.log('🔄 Profile: Fetching fields data...');
      const response = await apiService.getFields();
      if (response.success) {
        console.log('✅ Profile: Fields fetched successfully:', response.data?.length || 0, 'fields');
        setFields(response.data || []);
      } else {
        console.log('❌ Profile: Failed to fetch fields:', response.message);
        setFields([]);
      }
    } catch (error) {
      console.error('❌ Profile: Error fetching fields:', error);
      setFields([]);
    } finally {
      setFieldsLoading(false);
    }
  };

  // Initial fetch when user changes
  useEffect(() => {
    fetchFields();
  }, [user]);

  // Refresh fields when screen comes into focus
  // TODO: Re-enable after fixing import issue
  // useFocusEffect(
  //   React.useCallback(() => {
  //     console.log('🎯 Profile screen focused - refreshing fields data');
  //     fetchFields();
  //   }, [user])
  // );

  // Calculate total farm size from all fields
  const calculateFarmSize = () => {
    if (fields.length === 0) return '0 acres';
    
    let totalAcres = 0;
    
    fields.forEach(field => {
      if (field.area && field.area.value) {
        const { value, unit } = field.area;
        
        // Convert all units to acres for consistency
        switch (unit) {
          case 'acre':
            totalAcres += value;
            break;
          case 'hectare':
            totalAcres += value * 2.471; // 1 hectare = 2.471 acres
            break;
          case 'bigha':
            totalAcres += value * 0.625; // 1 bigha ≈ 0.625 acres (varies by region)
            break;
          case 'guntha':
            totalAcres += value * 0.025; // 1 guntha ≈ 0.025 acres
            break;
          default:
            totalAcres += value; // Default to acres
        }
      }
    });
    
    return totalAcres > 0 ? `${totalAcres.toFixed(1)} acres` : '0 acres';
  };

  // Get unique crops from fields
  const getPrimaryCrops = () => {
    const uniqueCrops = [...new Set(fields.map(field => field.crop).filter(Boolean))];
    return uniqueCrops.length > 0 ? uniqueCrops.slice(0, 3) : ['No crops added'];
  };

  // Create dynamic farmer data based on logged-in user and real field data
  const farmerData: FarmerProfile = {
    name: user?.name || 'Guest User',
    location: 'Punjab, India', // Default location, could be made dynamic later
    farmSize: calculateFarmSize(),
    primaryCrops: getPrimaryCrops(),
    joinDate: user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recently',
    totalFields: fields.length,
    totalEarnings: '₹3,50,000' // Default, could be calculated from actual data
  };

  // Show loading state while fetching user data
  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
          <ModernText variant="h3">{t('profile', 'loadingProfile', language)}</ModernText>
        </View>
      </SafeAreaView>
    );
  }

  // Show login prompt if no user is found
  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', padding: 20 }]}>
          <ModernText variant="h3" style={{ textAlign: 'center', marginBottom: 20 }}>
            {t('profile', 'pleaseLogin', language)}
          </ModernText>
          <TouchableOpacity
            style={[styles.menuItem, { backgroundColor: newTheme.colors.primary, borderRadius: 10, paddingVertical: 15 }]}
            onPress={() => {
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
            }}
          >
            <ModernText variant="body" style={{ color: 'white', textAlign: 'center' }}>
              {t('profile', 'goToLogin', language)}
            </ModernText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const ProfileHeader = () => (
    <ModernCard style={styles.profileCard}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <ModernText variant="h2" style={styles.avatarText}>
              {farmerData.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
            </ModernText>
          </View>
          <View style={styles.statusBadge}>
            <Ionicons name="checkmark" size={12} color={newTheme.colors.surface} />
          </View>
        </View>
        
        <View style={styles.profileInfo}>
          <ModernText variant="h3" style={styles.farmerName}>{farmerData.name}</ModernText>
          <View style={styles.locationRow}>
            <Ionicons name="call" size={16} color={newTheme.colors.textMuted} />
            <ModernText variant="body" color="secondary">{user?.mobile}</ModernText>
          </View>
          {user?.email && (
            <View style={styles.locationRow}>
              <Ionicons name="mail" size={16} color={newTheme.colors.textMuted} />
              <ModernText variant="body" color="secondary">{user?.email}</ModernText>
            </View>
          )}
          <ModernText variant="caption" color="secondary">
            {t('profile', 'memberSince', language)} {farmerData.joinDate}
          </ModernText>
        </View>
        
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="pencil" size={20} color={newTheme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <ModernText variant="h4" style={styles.statValue}>
            {fieldsLoading ? '...' : farmerData.farmSize}
          </ModernText>
          <ModernText variant="caption" color="secondary">{t('profile', 'farmSize', language)}</ModernText>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <ModernText variant="h4" style={styles.statValue}>
            {fieldsLoading ? '...' : farmerData.totalFields}
          </ModernText>
          <ModernText variant="caption" color="secondary">{t('profile', 'fieldsCount', language)}</ModernText>
        </View>
      </View>
    </ModernCard>
  );

  const CropsCard = () => (
    <ModernCard style={styles.cropsCard}>
      <ModernText variant="h4" style={styles.cardTitle}>{t('profile', 'primaryCrops', language)}</ModernText>
      <View style={styles.cropsList}>
        {fields.map((field, index) => (
          <View key={field.id || index} style={styles.cropChip}>
            <Ionicons name="leaf" size={16} color={newTheme.colors.success} />
            <ModernText variant="body" style={styles.cropText}>{field.crop || t('profile', 'noCropsAdded', language)}</ModernText>
            <ModernText variant="caption" color="secondary" style={{ marginLeft: 8 }}>Field Health: Good</ModernText>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.addCropButton}>
        <Ionicons name="add" size={16} color={newTheme.colors.primary} />
        <ModernText variant="body" style={styles.addCropText}>{t('profile', 'addCrop', language)}</ModernText>
      </TouchableOpacity>
    </ModernCard>
  );

  const AchievementsCard = () => (
    <ModernCard style={styles.achievementsCard}>
      <View style={styles.achievementsHeader}>
        <ModernText variant="h4" style={styles.cardTitle}>{t('profile', 'achievements', language)}</ModernText>
        <ModernText variant="caption" color="secondary">{achievements.length}/10</ModernText>
      </View>
      <View style={styles.achievementsList}>
        {achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementItem}>
            <View style={[styles.achievementIcon, { backgroundColor: achievement.color + '20' }]}> 
              <Ionicons name={achievement.icon as any} size={20} color={achievement.color} />
            </View>
            <View style={styles.achievementInfo}>
              <ModernText variant="body" style={styles.achievementTitle}>{t('achievements', achievement.titleKey, language)}</ModernText>
              <ModernText variant="caption" color="secondary">{achievement.description[language] || achievement.description['en']}</ModernText>
            </View>
          </View>
        ))}
      </View>
    </ModernCard>
  );

  const SettingsCard = () => (
    <ModernCard style={styles.settingsCard}>
      <ModernText variant="h4" style={styles.cardTitle}>{t('profile', 'settings', language)}</ModernText>
      
      <View style={styles.settingsList}>
        <View style={styles.languageSettingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="language" size={20} color={newTheme.colors.textMuted} />
            <View style={styles.settingTextContainer}>
              <ModernText variant="body" style={styles.settingTitle}>{t('profile', 'language', language)}</ModernText>
              <ModernText variant="caption" color="secondary" style={styles.captionText}>{t('profile', 'selectLanguage', language)}</ModernText>
            </View>
          </View>
          <View style={styles.languageSwitcherContainer}>
            <LanguageSwitcher />
          </View>
        </View>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="notifications" size={20} color={newTheme.colors.textMuted} />
            <View style={styles.settingTextContainer}>
              <ModernText variant="body" style={styles.settingTitle}>{t('profile', 'pushNotifications', language)}</ModernText>
              <ModernText variant="caption" color="secondary">{t('profile', 'farmUpdates', language)}</ModernText>
            </View>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: newTheme.colors.border, true: newTheme.colors.primary + '40' }}
            thumbColor={notifications ? newTheme.colors.primary : newTheme.colors.textMuted}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="partly-sunny" size={20} color={newTheme.colors.textMuted} />
            <View style={styles.settingTextContainer}>
              <ModernText variant="body" style={styles.settingTitle}>{t('profile', 'weatherAlerts', language)}</ModernText>
              <ModernText variant="caption" color="secondary">{t('profile', 'severeWeatherWarnings', language)}</ModernText>
            </View>
          </View>
          <Switch
            value={weatherAlerts}
            onValueChange={setWeatherAlerts}
            trackColor={{ false: newTheme.colors.border, true: newTheme.colors.primary + '40' }}
            thumbColor={weatherAlerts ? newTheme.colors.primary : newTheme.colors.textMuted}
          />
        </View>
        
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="trending-up" size={20} color={newTheme.colors.textMuted} />
            <View style={styles.settingTextContainer}>
              <ModernText variant="body" style={styles.settingTitle}>{t('profile', 'priceAlerts', language)}</ModernText>
              <ModernText variant="caption" color="secondary">{t('profile', 'marketPriceChanges', language)}</ModernText>
            </View>
          </View>
          <Switch
            value={priceAlerts}
            onValueChange={setPriceAlerts}
            trackColor={{ false: newTheme.colors.border, true: newTheme.colors.primary + '40' }}
            thumbColor={priceAlerts ? newTheme.colors.primary : newTheme.colors.textMuted}
          />
        </View>
      </View>
    </ModernCard>
  );

  const MenuCard = () => (
    <ModernCard style={styles.menuCard}>
      <View style={styles.menuList}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('HelpSupport')}
        >
          <View style={styles.menuInfo}>
            <Ionicons name="help-circle" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>{t('profile', 'helpSupport', language)}</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('AboutApp')}
        >
          <View style={styles.menuInfo}>
            <Ionicons name="information-circle" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>{t('profile', 'aboutApp', language)}</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation.navigate('PrivacyPolicy')}
        >
          <View style={styles.menuInfo}>
            <Ionicons name="shield-checkmark" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>{t('profile', 'privacyPolicy', language)}</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.menuItem, styles.logoutItem]}
          onPress={() => {
            Alert.alert(t('profile', 'logout', language), t('profile', 'logoutConfirm', language), [
              { text: t('common', 'cancel', language), style: 'cancel' },
              { 
                text: t('profile', 'logout', language), 
                style: 'destructive',
                onPress: async () => {
                  try {
                    await apiService.logout();
                  } catch (e) {
                    // ignore
                  }
                  useAppStore.getState().clearAll();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Login' }],
                  });
                }
              }
            ]);
          }}
        >
          <View style={styles.menuInfo}>
            <Ionicons name="log-out" size={20} color={newTheme.colors.danger} />
            <ModernText variant="body" style={{
              ...styles.menuTitle,
              color: newTheme.colors.danger
            }}>
              {t('profile', 'logout', language)}
            </ModernText>
          </View>
        </TouchableOpacity>
      </View>
    </ModernCard>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProfileHeader key={user?._id || 'no-user'} />
        <CropsCard />
        <AchievementsCard />
        <SettingsCard />
        <MenuCard />
      </ScrollView>
      <FloatingChatbotButton />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.xxl,
  },
  profileCard: {
    padding: spacing.xxl,
    marginBottom: spacing.xxl,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xxl,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: spacing.lg,
  },
  avatar: {
    width: moderateScale(64),
    height: moderateScale(64),
    borderRadius: moderateScale(32),
    backgroundColor: newTheme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: newTheme.colors.surface,
    fontWeight: 'bold',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: iconSize.md,
    height: iconSize.md,
    borderRadius: iconSize.md / 2,
    backgroundColor: newTheme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: moderateScale(2),
    borderColor: newTheme.colors.surface,
  },
  profileInfo: {
    flex: 1,
  },
  farmerName: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  editButton: {
    padding: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.xxl,
    borderTopWidth: moderateScale(1),
    borderTopColor: newTheme.colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: spacing.xs,
  },
  statDivider: {
    width: moderateScale(1),
    height: iconSize.xl,
    backgroundColor: newTheme.colors.border,
  },
  cropsCard: {
    padding: spacing.xl,
    marginBottom: spacing.xxl,
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: spacing.lg,
  },
  cropsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  cropChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: newTheme.colors.success + '20',
    borderRadius: borderRadius.full,
    borderWidth: moderateScale(1),
    borderColor: newTheme.colors.success + '40',
  },
  cropText: {
    color: newTheme.colors.text,
  },
  addCropButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
  },
  addCropText: {
    color: newTheme.colors.primary,
  },
  achievementsCard: {
    padding: spacing.xl,
    marginBottom: spacing.xxl,
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  achievementsList: {
    gap: spacing.md,
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  achievementIcon: {
    width: iconSize.xl,
    height: iconSize.xl,
    borderRadius: iconSize.xl / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  settingsCard: {
    padding: spacing.xl,
    marginBottom: spacing.xxl,
  },
  settingsList: {
    gap: spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: moderateScale(60),
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
    minWidth: 0,
  },
  settingTextContainer: {
    flex: 1,
    minWidth: 0,
  },
  settingTitle: {
    color: newTheme.colors.text,
    marginBottom: spacing.xs,
    flexShrink: 0,
    minWidth: moderateScale(80),
  },
  languageSettingItem: {
    flexDirection: 'column',
    gap: spacing.md,
    minHeight: moderateScale(80),
  },
  captionText: {
    flexWrap: 'wrap',
    lineHeight: fontSize.sm * 1.5,
  },
  languageSwitcherContainer: {
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  menuCard: {
    padding: spacing.xl,
    marginBottom: spacing.xxl,
  },
  menuList: {
    gap: spacing.xs,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  menuInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  menuTitle: {
    color: newTheme.colors.text,
  },
  logoutItem: {
    marginTop: spacing.sm,
    backgroundColor: newTheme.colors.danger + '10',
  },
});