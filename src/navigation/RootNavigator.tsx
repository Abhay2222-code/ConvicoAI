import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ROUTES } from '../constants/routes';
import { COLORS } from '../constants/theme';
import { ProfileScreen } from '../screens/ProfileScreen';
import { StoryChatScreen } from '../screens/StoryChatScreen';
import { StoryDetailsScreen } from '../screens/StoryDetailsScreen';
import { WalletScreen } from '../screens/WalletScreen';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.MAIN_TABS}
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: COLORS.background },
        animation: 'slide_from_right',
      }}>
      <Stack.Screen name={ROUTES.MAIN_TABS} component={MainTabs} />
      <Stack.Screen
        name={ROUTES.STORY_DETAILS}
        component={StoryDetailsScreen}
      />
      <Stack.Screen name={ROUTES.STORY_CHAT} component={StoryChatScreen} />
      <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
      <Stack.Screen name={ROUTES.WALLET} component={WalletScreen} />
    </Stack.Navigator>
  );
}
