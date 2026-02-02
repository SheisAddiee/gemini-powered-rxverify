import { initializeApp } from 'firebase/app';
import { getAnalytics, logEvent } from 'firebase/analytics';
import { FIREBASE_API_KEY, FIREBASE_PROJECT_ID, FIREBASE_APP_ID } from '@env';

const firebaseConfig = {
  apiKey: FIREBASE_API_KEY,
  projectId: FIREBASE_PROJECT_ID,
  appId: FIREBASE_APP_ID
};

let analytics = null;

export const initializeAnalytics = () => {
  try {
    const app = initializeApp(firebaseConfig);
    analytics = getAnalytics(app);
  } catch (error) {
    console.error('Analytics initialization error:', error);
  }
};

export const logScanEvent = (drugName, isRegistered) => {
  if (analytics) {
    logEvent(analytics, 'drug_scan', {
      drug_name: drugName,
      registered: isRegistered,
      timestamp: new Date().toISOString()
    });
  }
};

export const logSearchEvent = (searchTerm) => {
  if (analytics) {
    logEvent(analytics, 'drug_search', {
      search_term: searchTerm,
      timestamp: new Date().toISOString()
    });
  }
};

export const logInteractionCheck = (drugCount, interactionsFound) => {
  if (analytics) {
    logEvent(analytics, 'interaction_check', {
      drug_count: drugCount,
      interactions_found: interactionsFound,
      timestamp: new Date().toISOString()
    });
  }
};