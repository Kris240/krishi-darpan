
import React, { useState } from 'react';
import { Linking, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import schemes from '../schemes_agriculture.json';


export default function GovernmentSchemesCommunity() {
  const [selectedScheme, setSelectedScheme] = useState<any>(null);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Government Schemes & Announcements</Text>
        <Text style={styles.headerSubtitle}>Official notifications and updates for farmers</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {schemes.map((scheme: any, idx: number) => (
          <TouchableOpacity
            key={idx}
            style={styles.schemeCard}
            activeOpacity={0.93}
            onPress={() => setSelectedScheme(scheme)}
          >
            <Text style={styles.schemeTitle}>{scheme.title}</Text>
            <Text style={styles.schemeDesc} numberOfLines={2} ellipsizeMode="tail">
              {scheme.objective}
            </Text>
            <Text style={styles.schemeMinistry}>{scheme.ministry}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal for scheme details */}
      <Modal
        visible={!!selectedScheme}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedScheme(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{selectedScheme?.title}</Text>
            <Text style={styles.modalObjective}>{selectedScheme?.objective}</Text>
            <Text style={styles.modalMinistry}>Ministry: {selectedScheme?.ministry}</Text>
            <TouchableOpacity
              style={styles.modalLinkBtn}
              onPress={() => handleOpenLink(selectedScheme?.link)}
            >
              <Text style={styles.modalLinkText}>Read More</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setSelectedScheme(null)}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  headerBar: {
    backgroundColor: '#4ECDC4',
    paddingHorizontal: 18,
    paddingTop: 38,
    paddingBottom: 16,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    alignItems: 'flex-start',
    marginBottom: 8,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#26A69A',
    marginBottom: 8,
  },
  schemeCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 2,
    elevation: 1,
  },
  trendingCard: {
    borderColor: '#FFD600',
    borderWidth: 2,
    backgroundColor: '#FFFDE7',
  },
  schemeTitle: {
    fontWeight: 'bold',
    color: '#E65100',
    fontSize: 16,
    marginBottom: 2,
  },
  schemeDesc: {
    color: '#444',
    fontSize: 14,
    marginBottom: 4,
  },
  schemeDate: {
    color: '#888',
    fontSize: 12,
    marginTop: 2,
  },
  schemeMinistry: {
    color: '#388E3C',
    fontSize: 13,
    marginTop: 2,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 22,
    width: '88%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 6,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#388E3C',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalObjective: {
    fontSize: 15,
    color: '#444',
    marginBottom: 10,
    textAlign: 'center',
  },
  modalMinistry: {
    fontSize: 14,
    color: '#00796B',
    marginBottom: 18,
    textAlign: 'center',
  },
  modalLinkBtn: {
    backgroundColor: '#4ECDC4',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 8,
    marginBottom: 10,
  },
  modalLinkText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  modalCloseBtn: {
    marginTop: 2,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: '#E0E0E0',
  },
  modalCloseText: {
    color: '#333',
    fontWeight: '500',
    fontSize: 14,
  },
});
