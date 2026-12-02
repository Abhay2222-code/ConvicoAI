import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ROUTES } from '../constants/routes';

export type MainTabParamList = {
  [ROUTES.HOME_TAB]: undefined;
  [ROUTES.SEARCH_TAB]: undefined;
  [ROUTES.CHATS_TAB]: undefined;
  [ROUTES.STORE_TAB]: undefined;
};

export type RootStackParamList = {
  [ROUTES.MAIN_TABS]: NavigatorScreenParams<MainTabParamList> | undefined;
  [ROUTES.STORY_DETAILS]: { storyId?: string } | undefined;
  [ROUTES.STORY_CHAT]: { storyId?: string; chatId?: string } | undefined;
  [ROUTES.PROFILE]: undefined;
  [ROUTES.WALLET]: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
