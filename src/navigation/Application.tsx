import React from 'react';
import type { RootStackParamList } from '@/navigation/types';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import { Paths } from '@/navigation/paths';
import { useTheme } from '@/theme';
import { store, persistor } from '@/store';

import { Example, Startup } from '@/screens';
import Horoscope from '@/screens/Main/Horoscope';
import JournalScreen from '@/screens/Main/JournalScreen';
import JournalListScreen from '@/screens/Main/JournalListScreen';

const Stack = createStackNavigator<RootStackParamList>();

function ApplicationNavigator() {
  const { navigationTheme, variant } = useTheme();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <NavigationContainer theme={navigationTheme}>
            <Stack.Navigator key={variant} screenOptions={{ headerShown: false }}>
              <Stack.Screen component={Startup} name={Paths.Startup} />
              <Stack.Screen component={Example} name={Paths.Example} />
              <Stack.Screen component={Horoscope} name={Paths.Horoscope} />
              <Stack.Screen component={JournalScreen} name={Paths.Journal} />
              <Stack.Screen component={JournalListScreen} name={Paths.JournalListScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
}

export default ApplicationNavigator;