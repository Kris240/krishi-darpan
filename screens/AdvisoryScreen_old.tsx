import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';
import { ModernText } from '../components/modern/ModernComponents';
import newTheme from '../constants/newTheme';

export default function AdvisoryScreen({ navigation }: { navigation: any }) {
  const [selectedTab, setSelectedTab] = useState('Crop');

  const advisoryCards = [
    {
      id: 1,
      title: 'Fertilizer Plan',
      subtitle: 'Stage-wise application plan.',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', // external image
      action: () => navigation?.navigate('Fertilizer')
    },
    {
      id: 2,
      title: 'Pest Risks',
      subtitle: 'Potential risks & management.',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', // external image
      action: () => {}
    },
    {
      id: 3,
      title: 'Irrigation Advice',
      subtitle: 'Optimal schedule & techniques.',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', // external image
      action: () => {}
    },
    {
      id: 4,
      title: 'Mandi Prices',
      subtitle: 'Latest market prices nearby.',
  image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', // external image
      action: () => navigation?.navigate('Market')
    }
  ];

  const AdvisoryCard = ({ card }: { card: any }) => (
    <TouchableOpacity style={styles.advisoryCard} onPress={card.action}>
      <Image 
        source={{ uri: card.image }}
        style={styles.cardImage}
        defaultSource={require('../assets/images/icon.png')}
      />
      <View style={styles.cardOverlay}>
        <View style={styles.cardContent}>
          <ModernText variant="h4" style={styles.cardTitle}>
            {card.title}
          </ModernText>
          <ModernText variant="body" style={styles.cardSubtitle}>
            {card.subtitle}
          </ModernText>
        </View>
        <TouchableOpacity style={styles.cardAction}>
          <Ionicons name="arrow-forward-circle" size={40} color={newTheme.colors.info} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={newTheme.colors.text} />
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <ModernText variant="h3" style={styles.title}>Advisory / सलाह</ModernText>
        </View>
        
        <View style={styles.headerRight}>
          <TouchableOpacity 
            style={styles.profileButton}
            onPress={() => navigation?.navigate('Profile')}
          >
            <Ionicons name="person" size={24} color={newTheme.colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, selectedTab === 'Crop' && styles.activeTab]}
          onPress={() => setSelectedTab('Crop')}
        >
          <ModernText 
            variant="body" 
            style={[styles.tabText, selectedTab === 'Crop' && styles.activeTabText]}
          >
            Crop / फसल
          </ModernText>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.tab, selectedTab === 'Field' && styles.activeTab]}
          onPress={() => setSelectedTab('Field')}
        >
          <ModernText 
            variant="body" 
            style={[styles.tabText, selectedTab === 'Field' && styles.activeTabText]}
          >
            Field / खेत
          </ModernText>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Crop Info Header */}
        <View style={styles.cropHeader}>
          <View style={styles.cropInfo}>
            <ModernText variant="h2" style={styles.cropName}>Wheat / गेहूँ</ModernText>
            <View style={styles.sowingInfo}>
              <Ionicons name="calendar-outline" size={16} color={newTheme.colors.textMuted} />
              <ModernText variant="body" color="secondary" style={styles.sowingText}>
                Sowing: 15 Nov '23
              </ModernText>
            </View>
          </View>
          <View style={styles.stageContainer}>
            <View style={styles.stageBadge}>
              <ModernText variant="caption" style={styles.stageText}>Sowing Stage</ModernText>
            </View>
          </View>
        </View>

        {/* Advisory Cards */}
        <View style={styles.cardsContainer}>
          {advisoryCards.map((card) => (
            <AdvisoryCard key={card.id} card={card} />
          ))}
        </View>

        {/* Last Updated */}
        <View style={styles.lastUpdated}>
          <ModernText variant="caption" color="secondary" style={styles.lastUpdatedText}>
            Last updated: 20 Jan 2024, 10:00 AM
          </ModernText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: newTheme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: newTheme.spacing[4],
    paddingVertical: newTheme.spacing[3],
    backgroundColor: newTheme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: newTheme.colors.border,
  },
  backButton: {
    padding: newTheme.spacing[2],
  },
  titleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: newTheme.colors.text,
  },
  headerRight: {
    flexDirection: 'row',
    gap: newTheme.spacing[2],
  },
  profileButton: {
    padding: newTheme.spacing[2],
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: newTheme.colors.surface,
    paddingHorizontal: newTheme.spacing[6],
    paddingVertical: newTheme.spacing[2],
  },
  tab: {
    paddingVertical: newTheme.spacing[3],
    paddingHorizontal: newTheme.spacing[4],
    marginRight: newTheme.spacing[4],
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: newTheme.colors.primary,
  },
  tabText: {
    color: newTheme.colors.textMuted,
    fontWeight: '500',
  },
  activeTabText: {
    color: newTheme.colors.primary,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: newTheme.spacing[6],
  },
  cropHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: newTheme.spacing[6],
  },
  cropInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: newTheme.colors.text,
    marginBottom: newTheme.spacing[2],
  },
  sowingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: newTheme.spacing[2],
  },
  sowingText: {
    fontSize: 14,
  },
  stageContainer: {
    alignItems: 'flex-end',
  },
  stageBadge: {
    backgroundColor: newTheme.colors.success,
    paddingHorizontal: newTheme.spacing[3],
    paddingVertical: newTheme.spacing[1],
    borderRadius: newTheme.borderRadius.full,
  },
  stageText: {
    color: newTheme.colors.surface,
    fontWeight: '600',
    fontSize: 12,
  },
  cardsContainer: {
    gap: newTheme.spacing[4],
  },
  advisoryCard: {
    height: 200,
    borderRadius: newTheme.borderRadius.lg,
    overflow: 'hidden',
    ...newTheme.shadows.md,
  },
  cardImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  cardOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'space-between',
    padding: newTheme.spacing[5],
  },
  cardContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  cardTitle: {
    color: newTheme.colors.surface,
    fontWeight: 'bold',
    fontSize: 20,
    marginBottom: newTheme.spacing[1],
  },
  cardSubtitle: {
    color: newTheme.colors.surface,
    fontSize: 14,
    opacity: 0.9,
  },
  cardAction: {
    alignSelf: 'flex-end',
    marginTop: newTheme.spacing[2],
  },
  lastUpdated: {
    alignItems: 'center',
    marginTop: newTheme.spacing[6],
    paddingTop: newTheme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: newTheme.colors.border,
  },
  lastUpdatedText: {
    fontSize: 12,
  },
});