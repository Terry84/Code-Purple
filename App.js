import React, { useEffect, useState } from 'react';
import { LogBox, Platform } from 'react-native';
import { Provider, useDispatch } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';

import AppNavigator from './src/navigation/AppNavigator';
import store from './src/store';
import { setUser, clearUser } from './src/store/slices/userSlice';
import { requestLocationPermission } from './src/utils/location';
import { initializePushNotifications } from './src/utils/notifications';

// Ignore irrelevant warnings
LogBox.ignoreLogs([
  'Setting a timer',
  'Require cycle:',
]);

const FirebaseAuthListener = () => {
  const dispatch = useDispatch();
  const [initializing, setInitializing] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(user => {
      if (user) {
        dispatch(setUser({
          userId: user.uid,
          email: user.email,
          displayName: user.displayName || '',
        }));
      } else {
        dispatch(clearUser());
      }
      if (initializing) setInitializing(false);
    });
    return unsubscribe;
  }, [dispatch, initializing]);

  if (initializing) {
    // Optionally a splash screen can be shown here
    return null;
  }

  return <AppNavigator />;
};

const App = () => {
  useEffect(() => {
    requestLocationPermission().catch(console.error);
    initializePushNotifications().catch(console.error);
  }, []);

  return (
    <Provider store={store}>
      <NavigationContainer>
        <FirebaseAuthListener />
      </NavigationContainer>
    </Provider>
  );
};

export default App;
