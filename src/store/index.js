import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import userReducer from './slices/userSlice';
import sosAlertReducer from './slices/sosAlertSlice';
import trustedContactsReducer from './slices/trustedContactsSlice';
import safeRouteReducer from './slices/safeRouteSlice';
import evidenceLockerReducer from './slices/evidenceLockerSlice';
import communityWallReducer from './slices/communityWallSlice';
import aiRedFlagCheckerReducer from './slices/aiRedFlagCheckerSlice';
import uiStateReducer from './slices/uiStateSlice';

const rootReducer = combineReducers({
  user: userReducer,
  sosAlert: sosAlertReducer,
  trustedContacts: trustedContactsReducer,
  safeRoute: safeRouteReducer,
  evidenceLocker: evidenceLockerReducer,
  communityWall: communityWallReducer,
  aiRedFlagChecker: aiRedFlagCheckerReducer,
  uiState: uiStateReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['user', 'trustedContacts', 'evidenceLocker', 'uiState'], // persist necessary slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export const persistor = persistStore(store);
export default store;
