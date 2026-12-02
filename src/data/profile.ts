export interface ProfileMenuItem {
  id: string;
  title: string;
  iconName: string;
  valueText?: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  initials: string;
  tier: string;
  memberSince: string;
  summaryStats: string;
  coinBalance: number;
  coinBalanceFormatted: string;
  continuityTitle: string;
  continuitySubtitle: string;
  settingsItems: ProfileMenuItem[];
}

export const USER_PROFILE: UserProfile = {
  name: 'Alex Morgan',
  handle: '@alex.morgan',
  initials: 'AM',
  tier: 'CONVICO PLUS',
  memberSince: 'Explorer since 2024',
  summaryStats: '7 stories • 24 chats',
  coinBalance: 1240,
  coinBalanceFormatted: '1,240',
  continuityTitle: 'Your stories',
  continuitySubtitle: 'Story continuity active • 4 saved scenes synced',
  settingsItems: [
    {
      id: 'set-profile',
      title: 'Profile details',
      iconName: 'person-outline',
    },
    {
      id: 'set-messages',
      title: 'Message history',
      iconName: 'chatbox-ellipses-outline',
    },
    {
      id: 'set-purchases',
      title: 'Purchase history',
      iconName: 'receipt-outline',
    },
    {
      id: 'set-account',
      title: 'Account settings',
      iconName: 'settings-outline',
    },
    {
      id: 'set-support',
      title: 'Support & FAQ',
      iconName: 'help-circle-outline',
    },
    {
      id: 'set-privacy',
      title: 'Privacy & terms',
      iconName: 'shield-checkmark-outline',
    },
    {
      id: 'set-onboarding',
      title: 'Preview onboarding',
      iconName: 'sparkles-outline',
    },
  ],
};
