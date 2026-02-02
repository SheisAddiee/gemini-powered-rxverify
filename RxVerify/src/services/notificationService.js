 import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export const setupNotifications = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#4F46E5',
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    console.log('Notification permissions not granted');
    return false;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowAlert: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });

  return true;
};

export const scheduleDrugRecallNotification = async (drugName) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⚠️ Drug Recall Alert",
        body: `${drugName} has been recalled. Please consult your doctor immediately.`,
        data: { drugName, type: 'recall' },
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: null,
    });
  } catch (error) {
    console.error('Notification error:', error);
  }
};

export const scheduleReminderNotification = async (drugName, time) => {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "💊 Medication Reminder",
        body: `Time to take your ${drugName}`,
        data: { drugName, type: 'reminder' },
        sound: true,
      },
      trigger: {
        hour: time.hour,
        minute: time.minute,
        repeats: true,
      },
    });
  } catch (error) {
    console.error('Reminder notification error:', error);
  }
};