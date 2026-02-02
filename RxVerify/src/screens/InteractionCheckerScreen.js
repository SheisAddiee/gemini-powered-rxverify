import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DRUGS_DB } from '../data/drugs';

export default function InteractionCheckerScreen() {
  const [selectedDrugs, setSelectedDrugs] = useState([]);
  const [interactions, setInteractions] = useState([]);

  const drugsList = Object.values(DRUGS_DB);

  const toggleDrug = (drug) => {
    if (selectedDrugs.find(d => d.name === drug.name)) {
      setSelectedDrugs(selectedDrugs.filter(d => d.name !== drug.name));
    } else {
      if (selectedDrugs.length >= 5) {
        Alert.alert('Limit Reached', 'You can select up to 5 drugs at a time');
        return;
      }
      setSelectedDrugs([...selectedDrugs, drug]);
    }
  };

  const checkInteractions = () => {
    if (selectedDrugs.length < 2) {
      Alert.alert('Select Drugs', 'Please select at least 2 drugs to check interactions');
      return;
    }

    const found = [];
    
    for (let i = 0; i < selectedDrugs.length; i++) {
      for (let j = i + 1; j < selectedDrugs.length; j++) {
        const drug1 = selectedDrugs[i];
        const drug2 = selectedDrugs[j];
        
        if (drug1.interactions.some(int => 
          drug2.name.toLowerCase().includes(int.toLowerCase()) ||
          drug2.genericName.toLowerCase().includes(int.toLowerCase())
        )) {
          found.push({
            drug1: drug1.name,
            drug2: drug2.name,
            severity: 'High',
          });
        }
      }
    }

    setInteractions(found);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Interaction Checker</Text>
        <Text style={styles.subtitle}>Select drugs to check interactions</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.selectionContainer}>
          <Text style={styles.sectionTitle}>
            Select Drugs ({selectedDrugs.length}/5)
          </Text>
          
          {drugsList.map((drug, index) => {
            const isSelected = selectedDrugs.find(d => d.name === drug.name);
            return (
              <TouchableOpacity
                key={index}
                style={[styles.drugOption, isSelected && styles.drugOptionSelected]}
                onPress={() => toggleDrug(drug)}
              >
                <Ionicons
                  name={isSelected ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={isSelected ? '#4F46E5' : '#9CA3AF'}
                />
                <Text style={[styles.drugOptionText, isSelected && styles.drugOptionTextSelected]}>
                  {drug.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          style={[styles.checkButton, selectedDrugs.length < 2 && styles.checkButtonDisabled]}
          onPress={checkInteractions}
          disabled={selectedDrugs.length < 2}
        >
          <Text style={styles.checkButtonText}>Check Interactions</Text>
        </TouchableOpacity>

        {interactions.length > 0 && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>
              ⚠️ {interactions.length} Interaction{interactions.length > 1 ? 's' : ''} Found
            </Text>
            
            {interactions.map((interaction, index) => (
              <View key={index} style={styles.interactionCard}>
                <Ionicons name="warning" size={24} color="#DC2626" />
                <View style={styles.interactionInfo}>
                  <Text style={styles.interactionText}>
                    <Text style={styles.interactionDrug}>{interaction.drug1}</Text>
                    {' may interact with '}
                    <Text style={styles.interactionDrug}>{interaction.drug2}</Text>
                  </Text>
                  <View style={styles.severityBadge}>
                    <Text style={styles.severityText}>{interaction.severity} Risk</Text>
                  </View>
                </View>
              </View>
            ))}

            <View style={styles.disclaimer}>
              <Ionicons name="information-circle" size={20} color="#6B7280" />
              <Text style={styles.disclaimerText}>
                Always consult your doctor before taking multiple medications
              </Text>
            </View>
          </View>
        )}

        {interactions.length === 0 && selectedDrugs.length >= 2 && (
          <View style={styles.noInteractions}>
            <Ionicons name="checkmark-circle" size={60} color="#10B981" />
            <Text style={styles.noInteractionsText}>
              No known interactions found
            </Text>
          </View>
        )}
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
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 5,
  },
  selectionContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 15,
  },
  drugOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  drugOptionSelected: {
    borderColor: '#4F46E5',
    backgroundColor: '#EEF2FF',
  },
  drugOptionText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 12,
  },
  drugOptionTextSelected: {
    color: '#4F46E5',
    fontWeight: '600',
  },
  checkButton: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  checkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultsContainer: {
    padding: 20,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 15,
  },
  interactionCard: {
    flexDirection: 'row',
    backgroundColor: '#FEF2F2',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
  },
  interactionInfo: {
    flex: 1,
    marginLeft: 12,
  },
  interactionText: {
    fontSize: 14,
    color: '#7F1D1D',
    lineHeight: 20,
  },
  interactionDrug: {
    fontWeight: 'bold',
    color: '#991B1B',
  },
  severityBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DC2626',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 8,
  },
  severityText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },
  disclaimerText: {
    flex: 1,
    fontSize: 13,
    color: '#4B5563',
    marginLeft: 10,
  },
  noInteractions: {
    alignItems: 'center',
    padding: 40,
  },
  noInteractionsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#10B981',
    marginTop: 15,
  },
});