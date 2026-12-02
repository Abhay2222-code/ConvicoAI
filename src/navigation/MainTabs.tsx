import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { ROUTES } from '../constants/routes';
import { COLORS, RADII, TYPOGRAPHY } from '../constants/theme';
import type { MainTabParamList } from './types';
import { ChatsScreen } from '../screens/ChatsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { WalletScreen } from '../screens/WalletScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconProps = {
  routeName: keyof MainTabParamList;
  focused: boolean;
  color: string;
  size: number;
};

const TAB_ICONS: Record<
  keyof MainTabParamList,
  { active: string; inactive: string }
> = {
  [ROUTES.HOME_TAB]: { active: 'home', inactive: 'home-outline' },
  [ROUTES.SEARCH_TAB]: { active: 'search', inactive: 'search-outline' },
  [ROUTES.CHATS_TAB]: {
    active: 'chatbubbles',
    inactive: 'chatbubbles-outline',
  },
  [ROUTES.STORE_TAB]: { active: 'storefront', inactive: 'storefront-outline' },
};

function TabBarIcon({ routeName, focused, color, size }: TabIconProps) {
  const iconSet = TAB_ICONS[routeName];
  return (
    <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
      <Icon
        name={focused ? iconSet.active : iconSet.inactive}
        size={size}
        color={color}
      />
    </View>
  );
}

function renderTabBarIcon(routeName: keyof MainTabParamList) {
  return ({
    focused,
    color,
    size,
  }: {
    focused: boolean;
    color: string;
    size: number;
  }) => (
    <TabBarIcon
      routeName={routeName}
      focused={focused}
      color={color}
      size={size}
    />
  );
}

export function MainTabs() {
  const insets = useSafeAreaInsets();

  const tabBarStyle = useMemo(() => {
    const bottomPadding = Math.max(insets.bottom, 8);
    return [
      styles.tabBar,
      {
        height: 60 + bottomPadding,
        paddingBottom: bottomPadding,
      },
    ];
  }, [insets.bottom]);

  return (
    <Tab.Navigator
      initialRouteName={ROUTES.HOME_TAB}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.purpleBright,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
        tabBarIcon: renderTabBarIcon(route.name),
      })}>
      <Tab.Screen name={ROUTES.HOME_TAB} component={HomeScreen} />
      <Tab.Screen name={ROUTES.SEARCH_TAB} component={SearchScreen} />
      <Tab.Screen name={ROUTES.CHATS_TAB} component={ChatsScreen} />
      <Tab.Screen name={ROUTES.STORE_TAB} component={WalletScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 6,
  },
  tabBarItem: {
    paddingVertical: 2,
  },
  tabBarLabel: {
    ...TYPOGRAPHY.micro,
    fontSize: 11,
    marginTop: 2,
  },
  iconWrap: {
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  iconWrapActive: {
    backgroundColor: COLORS.purpleGlow,
  },
});
