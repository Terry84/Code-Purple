import PushNotification from 'react-native-push-notification';

export const initializePushNotifications = async () => {
  PushNotification.configure({
    onRegister: function (token) {
      // Optional: send token to backend if needed
    },
    onNotification: function (notification) {
      // Handle notification opened or received
      notification.finish(PushNotification.FetchResult.NoData);
    },
    permissions: {
      alert: true,
      badge: true,
      sound: true,
    },
    popInitialNotification: true,
    requestPermissions: true,
  });
};

export const scheduleLocalNotification = ({ title, message, date }) => {
  PushNotification.localNotificationSchedule({
    title,
    message,
    date,
    allowWhileIdle: true,
  });
};

export const cancelAllNotifications = () => {
  PushNotification.cancelAllLocalNotifications();
};
