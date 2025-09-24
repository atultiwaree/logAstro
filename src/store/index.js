import { configureStore } from '@reduxjs/toolkit';
import { combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import horoscopeReducer from './slices/horoscopeSlice';
import journalReducer from './slices/journalSlice';


const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['journal', 'horoscope'],


};

const rootReducer = combineReducers({
  horoscope: horoscopeReducer,
  journal: journalReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);