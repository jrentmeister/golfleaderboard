import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { queryClient, asyncStoragePersister } from './src/lib/queryClient';

import { EventListScreen } from './src/screens/EventListScreen';
import { EventCreateScreen } from './src/screens/EventCreateScreen';
import { EventDetailScreen } from './src/screens/EventDetailScreen';
import { ScoreEntryScreen } from './src/screens/ScoreEntryScreen';
import type { RootStackParamList } from './src/types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister: asyncStoragePersister }}
    >
      <NavigationContainer>
        <StatusBar style="dark" />
        <Stack.Navigator
          initialRouteName="EventList"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#ffffff',
            },
            headerTintColor: '#111827',
            headerTitleStyle: {
              fontWeight: '600',
            },
          }}
        >
          <Stack.Screen
            name="EventList"
            component={EventListScreen}
            options={{
              title: 'Golf Events',
            }}
          />
          <Stack.Screen
            name="EventCreate"
            component={EventCreateScreen}
            options={{
              title: 'Create Event',
            }}
          />
          <Stack.Screen
            name="EventDetail"
            component={EventDetailScreen}
            options={{
              title: 'Leaderboard',
            }}
          />
          <Stack.Screen
            name="ScoreEntry"
            component={ScoreEntryScreen}
            options={{
              title: 'Score Entry',
              presentation: 'modal',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PersistQueryClientProvider>
  );
}
