
// ============================================
// src/services/storageService.js
// ============================================

import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@rxverify_history';
const MAX_HISTORY = 50;

export const saveToHistory = async (scanData) => {
  try {
    const history = await getHistory();
    const newEntry = {
      id: Date.now(),
      date: new Date().toISOString(),
      ...scanData
    };
    
    const newHistory = [newEntry, ...history].slice(0, MAX_HISTORY);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return true;
  } catch (error) {
    console.error('Error saving to history:', error);
    return false;
  }
};

export const getHistory = async () => {
  try {
    const data = await AsyncStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
};

export const deleteHistoryItem = async (id) => {
  try {
    const history = await getHistory();
    const newHistory = history.filter(item => item.id !== id);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    return true;
  } catch (error) {
    console.error('Error deleting history item:', error);
    return false;
  }
};