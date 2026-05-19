import React from 'react';

import { NavigationContainer }
from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import HomeScreen from './screens/home';
import PlayerScreen from './screens/player';
import profile from './screens/profile';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Player"
        component={profile}
      />
    </Stack.Navigator>
  );
}

function PlayerTab() {
  return (
    <PlayerScreen
      route={{ params: { id: 0 } }}
    />
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            backgroundColor: '#4B206E',
            height: 60,
          },

          tabBarActiveTintColor: '#00FFFF',
          tabBarInactiveTintColor: '#ccc',
        }}>
        
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            tabBarIcon: () => '🏠',
          }}
        />

        <Tab.Screen
          name="song"
          component={profile}
          options={{
            tabBarIcon: () => '🎵',
          }}
          />
        <Tab.Screen
          name="profile"
          component={profile}
          options={{
            tabBarIcon: () => '👧🏻',
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}