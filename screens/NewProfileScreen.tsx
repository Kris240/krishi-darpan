import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { ModernCard, ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

interface FarmerProfile {
  name: string;
  location: string;
  farmSize: string;
  experience: string;
  primaryCrops: string[];
  joinDate: string;
  totalFields: number;
  totalEarnings: string;
}

const farmerData: FarmerProfile = {
  name: 'Harpreet Singh',
  location: 'Ludhiana, Punjab',
  farmSize: '12.5 acres',
  experience: '15 years',
  primaryCrops: ['Wheat', 'Rice', 'Cotton'],
  joinDate: 'March 2023',
  totalFields: 8,
  totalEarnings: '₹4,85,000'
};

const achievements = [
  { id: 1, title: 'Early Adopter', description: 'First 100 farmers on platform', icon: 'medal', color: newTheme.colors.warning },
  { id: 2, title: 'SHC Expert', description: 'Completed soil health analysis', icon: 'leaf', color: newTheme.colors.success },
  { id: 3, title: 'Weather Watcher', description: '30 days weather tracking', icon: 'partly-sunny', color: newTheme.colors.info },
  { id: 4, title: 'Market Master', description: 'Sold crops at optimal prices', icon: 'trending-up', color: newTheme.colors.primary }
];

export default function NewProfileScreen({ navigation }: { navigation: any }) {
  const [notifications, setNotifications] = useState(true);
  const [weatherAlerts, setWeatherAlerts] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(false);

  const ProfileHeader = () => (
    <ModernCard style={styles.profileCard}>
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <ModernText variant="h2" style={styles.avatarText}>
              {farmerData.name.split(' ').map(n => n[0]).join('')}
            </ModernText>
          </View>
          <View style={styles.statusBadge}>
            <Ionicons name="checkmark" size={12} color={newTheme.colors.surface} />
          </View>
        </View>
        
        <View style={styles.profileInfo}>
          <ModernText variant="h3" style={styles.farmerName}>{farmerData.name}</ModernText>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={newTheme.colors.textMuted} />
            <ModernText variant="body" color="secondary">{farmerData.location}</ModernText>
          </View>
          <ModernText variant="caption" color="secondary">
            Member since {farmerData.joinDate}
          </ModernText>
        </View>
        
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="pencil" size={20} color={newTheme.colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <ModernText variant="h4" style={styles.statValue}>{farmerData.farmSize}</ModernText>
          <ModernText variant="caption" color="secondary">Farm Size</ModernText>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <ModernText variant="h4" style={styles.statValue}>{farmerData.totalFields}</ModernText>
          <ModernText variant="caption" color="secondary">Fields</ModernText>
        </View>
        
        <View style={styles.statDivider} />
        
        <View style={styles.statItem}>
          <ModernText variant="h4" style={styles.statValue}>{farmerData.experience}</ModernText>
          <ModernText variant="caption" color="secondary">Experience</ModernText>
        </View>
      </View>
    </ModernCard>
  );

  const CropsCard = () => (
    <ModernCard style={styles.cropsCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Primary Crops</ModernText>
      <View style={styles.cropsList}>
        {farmerData.primaryCrops.map((crop, index) => (
          <View key={index} style={styles.cropChip}>
            <Ionicons name="leaf" size={16} color={newTheme.colors.success} />
            <ModernText variant="body" style={styles.cropText}>{crop}</ModernText>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.addCropButton}>
        <Ionicons name="add" size={16} color={newTheme.colors.primary} />
        <ModernText variant="body" style={styles.addCropText}>Add Crop</ModernText>
      </TouchableOpacity>
    </ModernCard>
  );

  const AchievementsCard = () => (
    <ModernCard style={styles.achievementsCard}>
      <View style={styles.achievementsHeader}>
        <ModernText variant="h4" style={styles.cardTitle}>Achievements</ModernText>
        <ModernText variant="caption" color="secondary">{achievements.length}/10</ModernText>
      </View>
      
      <View style={styles.achievementsList}>
        {achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementItem}>
            <View style={[styles.achievementIcon, { backgroundColor: achievement.color + '20' }]}>
              <Ionicons name={achievement.icon as any} size={20} color={achievement.color} />
            </View>
            <View style={styles.achievementInfo}>
              <ModernText variant="body" style={styles.achievementTitle}>{achievement.title}</ModernText>
              <ModernText variant="caption" color="secondary">{achievement.description}</ModernText>
            </View>
          </View>
        ))}
      </View>
    </ModernCard>
  );

  const SettingsCard = () => (
    <ModernCard style={styles.settingsCard}>
      <ModernText variant="h4" style={styles.cardTitle}>Settings</ModernText>
      
      <View style={styles.settingsList}>
        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Ionicons name="notifications" size={20} color={newTheme.colors.textMuted} />
            <View style={styles.settingTextContainer}>
              <ModernText variant="body" style={styles.settingTitle}>Push Notifications</ModernText>
              <ModernText variant="caption" color="secondary">Get updates about your farm</ModernText>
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
              <ModernText variant="body" style={styles.settingTitle}>Weather Alerts</ModernText>
              <ModernText variant="caption" color="secondary">Severe weather warnings</ModernText>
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
              <ModernText variant="body" style={styles.settingTitle}>Price Alerts</ModernText>
              <ModernText variant="caption" color="secondary">Market price changes</ModernText>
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
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuInfo}>
            <Ionicons name="help-circle" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>Help & Support</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuInfo}>
            <Ionicons name="information-circle" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>About App</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.menuItem}>
          <View style={styles.menuInfo}>
            <Ionicons name="shield-checkmark" size={20} color={newTheme.colors.textMuted} />
            <ModernText variant="body" style={styles.menuTitle}>Privacy Policy</ModernText>
          </View>
          <Ionicons name="chevron-forward" size={16} color={newTheme.colors.textMuted} />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.menuItem, styles.logoutItem]}
          onPress={() => Alert.alert('Logout', 'Are you sure you want to logout?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Logout', style: 'destructive' }
          ])}
        >
          <View style={styles.menuInfo}>
            <Ionicons name="log-out" size={20} color={newTheme.colors.danger} />
            <ModernText variant="body" style={{
              ...styles.menuTitle,
              color: newTheme.colors.danger
            }}>
              Logout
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
        <ProfileHeader />
        <CropsCard />
        <AchievementsCard />
        <SettingsCard />
        <MenuCard />
      </ScrollView>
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
    padding: newTheme.spacing[6],
  },
  profileCard: {
    padding: newTheme.spacing[6],
    marginBottom: newTheme.spacing[6],
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[6],
  },
  avatarContainer: {
    position: 'relative',
    marginRight: newTheme.spacing[4],
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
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
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: newTheme.colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: newTheme.colors.surface,
  },
  profileInfo: {
    flex: 1,
  },
  farmerName: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[1],
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[1],
    marginBottom: newTheme.spacing[1],
  },
  editButton: {
    padding: newTheme.spacing[2],
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: newTheme.spacing[6],
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: newTheme.colors.text,
    fontWeight: 'bold',
    marginBottom: newTheme.spacing[1],
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: newTheme.colors.border,
  },
  cropsCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[6],
  },
  cardTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[4],
  },
  cropsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: newTheme.spacing[2],
    marginBottom: newTheme.spacing[4],
  },
  cropChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    paddingHorizontal: newTheme.spacing[3],
    paddingVertical: newTheme.spacing[2],
    backgroundColor: newTheme.colors.success + '20',
    borderRadius: newTheme.borderRadius.full,
    borderWidth: 1,
    borderColor: newTheme.colors.success + '40',
  },
  cropText: {
    color: newTheme.colors.text,
  },
  addCropButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
    paddingVertical: newTheme.spacing[3],
  },
  addCropText: {
    color: newTheme.colors.primary,
  },
  achievementsCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[6],
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: newTheme.spacing[4],
  },
  achievementsList: {
    gap: newTheme.spacing[3],
  },
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
  },
  achievementIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    color: newTheme.colors.text,
    fontWeight: '600',
    marginBottom: newTheme.spacing[1],
  },
  settingsCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[6],
  },
  settingsList: {
    gap: newTheme.spacing[4],
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
    flex: 1,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[1],
  },
  menuCard: {
    padding: newTheme.spacing[5],
    marginBottom: newTheme.spacing[6],
  },
  menuList: {
    gap: newTheme.spacing[1],
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: newTheme.spacing[4],
    paddingHorizontal: newTheme.spacing[3],
    borderRadius: newTheme.borderRadius.md,
  },
  menuInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[3],
  },
  menuTitle: {
    color: newTheme.colors.text,
  },
  logoutItem: {
    marginTop: newTheme.spacing[2],
    backgroundColor: newTheme.colors.danger + '10',
  },
});