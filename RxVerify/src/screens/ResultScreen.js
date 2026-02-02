import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Share,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { generatePDF } from '../services/pdfService';

export default function ResultScreen({ route, navigation }) {
  const { drug, image } = route.params;
  const isRegistered = drug.registered;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `RxVerify Scan Result\n\nDrug: ${drug.name}\nStatus: ${isRegistered ? 'Registered' : 'Not Registered'}\n\nUses: ${drug.uses || 'N/A'}`,
      });
    } catch (error) {
      console.error('Share error:', error);
    }
  };

  const handleExportPDF = async () => {
    await generatePDF(drug);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.navigate('Home')}
          >
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Scan Result</Text>
          <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
            <Ionicons name="share-social" size={24} color="#4F46E5" />
          </TouchableOpacity>
        </View>

        {/* Scanned Image */}
        {image && (
          <Image source={{ uri: image }} style={styles.scannedImage} />
        )}

        {/* Status Card */}
        <View style={[styles.statusCard, isRegistered ? styles.statusSuccess : styles.statusDanger]}>
          <Ionicons
            name={isRegistered ? 'checkmark-circle' : 'close-circle'}
            size={60}
            color={isRegistered ? '#10B981' : '#EF4444'}
          />
          <View style={styles.// ============================================
// CONTINUATION OF ResultScreen.js
// ============================================

statusContent}>
            <Text style={styles.statusTitle}>{drug.name}</Text>
            {drug.genericName && (
              <Text style={styles.statusGeneric}>Generic: {drug.genericName}</Text>
            )}
            <View style={[styles.badge, isRegistered ? styles.badgeSuccess : styles.badgeDanger]}>
              <Text style={styles.badgeText}>
                {isRegistered ? '✓ REGISTERED' : '✗ NOT REGISTERED'}
              </Text>
            </View>
          </View>
        </View>

        {/* Warning if not registered */}
        {!isRegistered && (
          <View style={styles.warningCard}>
            <Ionicons name="warning" size={24} color="#DC2626" />
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>⚠️ WARNING</Text>
              <Text style={styles.warningText}>{drug.warning}</Text>
            </View>
          </View>
        )}

        {/* Details if registered */}
        {isRegistered && (
          <>
            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>📋 Uses</Text>
              <Text style={styles.infoText}>{drug.uses}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>💉 Recommended Dosage</Text>
              <Text style={styles.infoText}>{drug.dosage}</Text>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>⚡ Side Effects</Text>
              <View style={styles.tagContainer}>
                {drug.sideEffects.map((effect, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{effect}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.infoCard}>
              <Text style={styles.infoTitle}>🔄 Drug Interactions</Text>
              <View style={styles.tagContainer}>
                {drug.interactions.map((interaction, index) => (
                  <View key={index} style={[styles.tag, styles.tagDanger]}>
                    <Text style={[styles.tagText, styles.tagTextDanger]}>
                      {interaction}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.warningCard}>
              <Ionicons name="alert-circle" size={24} color="#DC2626" />
              <View style={styles.warningContent}>
                <Text style={styles.warningTitle}>Important Warnings</Text>
                <Text style={styles.warningText}>{drug.warnings}</Text>
              </View>
            </View>
          </>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.exportButton}
            onPress={handleExportPDF}
          >
            <Ionicons name="document-text" size={20} color="#fff" />
            <Text style={styles.exportButtonText}>Export PDF</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannedImage: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
  },
  statusCard: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 25,
    borderRadius: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 3,
  },
  statusSuccess: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  statusDanger: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
  },
  statusContent: {
    flex: 1,
    marginLeft: 15,
  },
  statusTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statusGeneric: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  badgeSuccess: {
    backgroundColor: '#10B981',
  },
  badgeDanger: {
    backgroundColor: '#EF4444',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  warningCard: {
    backgroundColor: '#FEF2F2',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
    flexDirection: 'row',
  },
  warningContent: {
    flex: 1,
    marginLeft: 15,
  },
  warningTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#991B1B',
    marginBottom: 5,
  },
  warningText: {
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
  },
  infoCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 15,
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 22,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagDanger: {
    backgroundColor: '#FED7AA',
  },
  tagText: {
    fontSize: 12,
    color: '#92400E',
    fontWeight: '500',
  },
  tagTextDanger: {
    color: '#9A3412',
  },
  actionButtons: {
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  exportButton: {
    backgroundColor: '#4F46E5',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  exportButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});