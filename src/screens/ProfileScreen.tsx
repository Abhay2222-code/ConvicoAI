import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { ROUTES } from '../constants/routes';
import {
  COLORS,
  GRADIENTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import { USER_PROFILE } from '../data/profile';
import type { RootStackScreenProps } from '../navigation/types';

type Props = RootStackScreenProps<typeof ROUTES.PROFILE>;

export function ProfileScreen({ navigation }: Props) {
  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <LinearGradient
        colors={GRADIENTS.headerGlow}
        style={styles.topGlow}
        pointerEvents="none"
      />

      {/* Top Navigation Header */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Go back">
          <Icon name="arrow-back" size={20} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.topBarTitle}>Profile</Text>
        <View style={styles.topBarSpacer} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* User Summary Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={GRADIENTS.primaryButton}
              style={[styles.avatarCircle, SHADOWS.purpleGlow]}>
              <Text style={styles.avatarText}>{USER_PROFILE.initials}</Text>
            </LinearGradient>
            <View style={styles.tierTag}>
              <Icon name="sparkles" size={10} color={COLORS.gold} />
              <Text style={styles.tierTagText}>{USER_PROFILE.tier}</Text>
            </View>
          </View>

          <View style={styles.userInfoBlock}>
            <Text style={styles.userName}>{USER_PROFILE.name}</Text>
            <Text style={styles.memberSince}>{USER_PROFILE.memberSince}</Text>
            <View style={styles.statsPill}>
              <Icon
                name="book-outline"
                size={13}
                color={COLORS.purpleBright}
              />
              <Text style={styles.statsText}>{USER_PROFILE.summaryStats}</Text>
            </View>
          </View>
        </View>

        {/* COIN BALANCE Card -> Wallet */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => navigation.navigate(ROUTES.WALLET)}
          style={styles.coinCardWrapper}
          accessibilityRole="button"
          accessibilityLabel="Open coin wallet">
          <LinearGradient
            colors={GRADIENTS.heroCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.coinCard}>
            <View style={styles.coinLeft}>
              <View style={styles.coinBadgeCircle}>
                <Icon name="logo-bitcoin" size={22} color={COLORS.textInverse} />
              </View>
              <View>
                <Text style={styles.coinEyebrow}>COIN BALANCE</Text>
                <Text style={styles.coinAmount}>
                  {USER_PROFILE.coinBalanceFormatted}
                </Text>
              </View>
            </View>

            <View style={styles.topUpPill}>
              <Text style={styles.topUpText}>Wallet</Text>
              <Icon
                name="chevron-forward"
                size={15}
                color={COLORS.goldLight}
              />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Your Stories / Story Continuity Card */}
        <TouchableOpacity
          activeOpacity={0.86}
          onPress={() =>
            setSelectedNotice(
              'Story continuity is synced locally across your active episodes.',
            )
          }
          style={styles.continuityCard}
          accessibilityRole="button"
          accessibilityLabel="Your stories and story continuity">
          <View style={styles.continuityIconBox}>
            <Icon name="layers-outline" size={20} color={COLORS.emerald} />
          </View>
          <View style={styles.continuityTextBlock}>
            <Text style={styles.continuityTitle}>
              {USER_PROFILE.continuityTitle}
            </Text>
            <Text style={styles.continuitySubtitle}>
              {USER_PROFILE.continuitySubtitle}
            </Text>
          </View>
          <Icon name="chevron-forward" size={16} color={COLORS.textMuted} />
        </TouchableOpacity>

        {selectedNotice ? (
          <View style={styles.noticePill}>
            <Icon
              name="information-circle-outline"
              size={15}
              color={COLORS.purpleBright}
            />
            <Text style={styles.noticeText}>{selectedNotice}</Text>
          </View>
        ) : null}

        {/* Settings List */}
        <Text style={styles.sectionTitle}>Settings</Text>
        <View style={styles.settingsCard}>
          {USER_PROFILE.settingsItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.8}
              onPress={() =>
                setSelectedNotice(`${item.title} — static preview item`)
              }
              style={[
                styles.settingsRow,
                index < USER_PROFILE.settingsItems.length - 1 &&
                  styles.settingsRowDivider,
              ]}
              accessibilityRole="button"
              accessibilityLabel={item.title}>
              <View style={styles.settingsIconBox}>
                <Icon
                  name={item.iconName}
                  size={18}
                  color={COLORS.purpleBright}
                />
              </View>
              <Text style={styles.settingsLabel}>{item.title}</Text>
              <Icon
                name="chevron-forward"
                size={16}
                color={COLORS.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  topBarSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.xl,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  avatarContainer: {
    alignItems: 'center',
  },
  avatarCircle: {
    width: 68,
    height: 68,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.borderStrong,
  },
  avatarText: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  tierTag: {
    marginTop: -10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  tierTagText: {
    ...TYPOGRAPHY.micro,
    fontSize: 8,
    color: COLORS.goldLight,
    letterSpacing: 0.6,
  },
  userInfoBlock: {
    flex: 1,
  },
  userName: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },
  memberSince: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statsPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.purpleGlow,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    marginTop: SPACING.xs,
  },
  statsText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textPrimary,
  },
  coinCardWrapper: {
    marginBottom: SPACING.md,
  },
  coinCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: RADII.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
  },
  coinLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  coinBadgeCircle: {
    width: 44,
    height: 44,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinEyebrow: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.goldLight,
    letterSpacing: 1.1,
  },
  coinAmount: {
    ...TYPOGRAPHY.display,
    fontSize: 26,
    color: COLORS.textPrimary,
    marginTop: 1,
  },
  topUpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.goldMuted,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 7,
    borderRadius: RADII.pill,
  },
  topUpText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldLight,
    fontWeight: '700',
  },
  continuityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  continuityIconBox: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  continuityTextBlock: {
    flex: 1,
  },
  continuityTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
  continuitySubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  noticePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 10,
    marginBottom: SPACING.md,
  },
  noticeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  settingsCard: {
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 14,
  },
  settingsRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingsIconBox: {
    width: 34,
    height: 34,
    borderRadius: RADII.md,
    backgroundColor: COLORS.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: '500',
    flex: 1,
  },
});
