import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import HomeScreen from '../screens/Main/HomeScreen';
import MeditationSessionScreen from '../screens/Main/MeditationSessionScreen';
import ZenGardenScreen from '../screens/Main/ZenGardenScreen';
import StatsScreen from '../screens/Main/StatsScreen';
import ProfileScreen from '../screens/Main/ProfileScreen';
import { colors, spacing } from '../styles/theme';

const Stack = createStackNavigator();

const MainNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.backgroundLight,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.primaryDark,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
        cardStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="MeditationSession" 
        component={MeditationSessionScreen}
        options={{ 
          headerShown: false,
          gestureEnabled: false, // 세션 중 뒤로가기 방지
        }}
      />
      <Stack.Screen 
        name="ZenGarden" 
        component={ZenGardenScreen}
        options={{ title: 'Zen Garden' }}
      />
      <Stack.Screen 
        name="Stats" 
        component={StatsScreen}
        options={{ title: '통계' }}
      />
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: '프로필' }}
      />
    </Stack.Navigator>
  );
};

export default MainNavigator;

