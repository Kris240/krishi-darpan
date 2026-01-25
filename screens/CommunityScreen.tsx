import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CommunityScreen() {
  const navigation = useNavigation<any>();
  const user = { location: 'Greater Noida', localCommunityMembers: 6 }; // Replace with real user/location logic
  const [locationName, setLocationName] = useState('Local Farmers Community');

  useEffect(() => {
    setLocationName(
      user.location ? `${user.location} Farmers Community` : 'Local Farmers Community'
    );
  }, [user.location]);

  // Card component
  const CommunityCard = ({
    icon,
    title,
    description,
    members,
    lastActivity,
    onPress,
    readOnly,
    children,
  }: {
    icon: string;
    title: string;
    description: string;
    members?: number;
    lastActivity?: string;
    onPress?: () => void;
    readOnly?: boolean;
    children?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.95}
      onPress={onPress}
      disabled={readOnly && !children}
    >
      <View style={styles.cardHeader}>
        <View style={styles.iconCircle}>
          <Ionicons name={icon as any} size={28} color={readOnly ? '#FF9800' : '#4CAF50'} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardSubtitle}>{readOnly ? 'Info Hub' : 'Open Community'}</Text>
        </View>
        {!readOnly && (
          <View style={styles.openChatBtn}>
            <Text style={styles.openChatText}>Open Chat</Text>
          </View>
        )}
      </View>
      <Text style={styles.cardDesc}>{description}</Text>
      <View style={styles.cardFooter}>
        {typeof members === 'number' && (
          <View style={styles.footerItem}>
            <Ionicons name="people-outline" size={16} color="#888" />
            <Text style={styles.footerText}>{members} members</Text>
          </View>
        )}
        {lastActivity && (
          <View style={styles.footerItem}>
            <Ionicons name="time-outline" size={14} color="#888" />
            <Text style={styles.footerText}>Last Activity: {lastActivity}</Text>
          </View>
        )}
      </View>
      {children}
    </TouchableOpacity>
  );

  // Navigation handlers
  const openFarmersMutual = () => {
    // Navigate to the chat screen for Farmers Mutual Community
    navigation.navigate('FarmersMutualCommunity', { allowMessaging: true });
  };
  const openLocalCommunity = () =>
    navigation.navigate('LocalCommunity', { location: locationName });
  const openSchemes = () => navigation.navigate('GovernmentSchemesCommunity');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{
          padding: 16,
          alignItems: 'center', // Center cards horizontally
        }}
      >
      {/* Farmers Mutual Community */}
      <CommunityCard
        icon="people"
        title="Farmers Mutual Community"
        description="Modern agricultural techniques, organic farming discussion, organic fertilizers, and more."
        members={6}
        lastActivity="2 minutes ago"
        onPress={openFarmersMutual}
        readOnly={false}
      />

      {/* Local Community */}
      <CommunityCard
        icon="location"
        title={locationName}
        description="Connect with farmers in your area, share local updates, and get region-specific advice."
        members={user.localCommunityMembers}
        lastActivity="5 minutes ago"
        onPress={openLocalCommunity}
        readOnly={false}
      />

      {/* Government Schemes Community */}
      <CommunityCard
        icon="document-text-outline"
        title="Government Schemes Community"
        description="Latest government schemes and support for farmers. Read-only information hub."
        readOnly={false}
        onPress={openSchemes}
      >
        <View style={{ marginTop: 10 }}>
          <Text style={{ fontWeight: 'bold', color: '#E65100', fontSize: 14, marginBottom: 4 }}>
            Trending Schemes:
          </Text>
          <Text style={{ color: '#444', fontSize: 13, marginBottom: 2 }}>
            • PM-KISAN Samman Nidhi
          </Text>
          <Text style={{ color: '#444', fontSize: 13, marginBottom: 2 }}>
            • Pradhan Mantri Fasal Bima Yojana
          </Text>
          <Text style={{ color: '#444', fontSize: 13, marginBottom: 2 }}>
            • eNAM (National Agriculture Market)
          </Text>
        </View>
      </CommunityCard>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    backgroundColor: '#FFF3E0',
    borderRadius: 24,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#888',
  },
  openChatBtn: {
    backgroundColor: '#E0F2F1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginLeft: 8,
  },
  openChatText: {
    color: '#26A69A',
    fontWeight: 'bold',
    fontSize: 13,
  },
  cardDesc: {
    fontSize: 14,
    color: '#444',
    marginBottom: 10,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 18,
  },
  footerText: {
    fontSize: 13,
    color: '#888',
    marginLeft: 4,
  },
});
