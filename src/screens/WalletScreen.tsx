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
import { WALLET_DATA } from '../data/wallet';
import type {
  MainTabScreenProps,
  RootStackScreenProps,
} from '../navigation/types';

type Props =
  | RootStackScreenProps<typeof ROUTES.WALLET>
  | MainTabScreenProps<typeof ROUTES.STORE_TAB>;

export function WalletScreen({ navigation, route }: Props) {
  const isStackRoute = route.name === ROUTES.WALLET;
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const segments = Array.from(
    { length: WALLET_DATA.earnCoins.totalSegments },
    (_, idx) => idx < WALLET_DATA.earnCoins.completedSegments,
  );

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={isStackRoute ? ['top', 'bottom'] : ['top']}>
      <LinearGradient
        colors={GRADIENTS.headerGlow}
        style={styles.topGlow}
        pointerEvents="none"
      />

      {/* Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerLeftGroup}>
          {isStackRoute ? (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.backButton}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Go back">
              <Icon name="arrow-back" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
          ) : null}

          <View>
            <Text style={styles.eyebrow}>CONVICO STORE</Text>
            <Text style={styles.headerTitle}>Wallet</Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={() =>
            setFeedbackMessage('Transaction history is static in preview mode')
          }
          style={styles.historyButton}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Wallet history">
          <Icon name="time-outline" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Available Balance Gradient Card */}
        <LinearGradient
          colors={GRADIENTS.heroCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.balanceCard, SHADOWS.purpleGlow]}>
          <View style={styles.balanceHeaderRow}>
            <View style={styles.balanceTitleGroup}>
              <View style={styles.goldCoinEmblem}>
                <Icon
                  name="logo-bitcoin"
                  size={20}
                  color={COLORS.textInverse}
                />
              </View>
              <Text style={styles.balanceLabel}>Available balance</Text>
            </View>

            <TouchableOpacity
              onPress={() =>
                setFeedbackMessage('Balance refreshed (mock value: 1,240)')
              }
              style={styles.refreshButton}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Refresh balance">
              <Icon
                name="refresh-outline"
                size={18}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.balanceAmount}>
            {WALLET_DATA.balanceFormatted}
          </Text>
          <Text style={styles.balanceUnit}>{WALLET_DATA.unitLabel}</Text>
        </LinearGradient>

        {feedbackMessage ? (
          <View style={styles.feedbackBanner}>
            <Icon
              name="information-circle-outline"
              size={15}
              color={COLORS.goldLight}
            />
            <Text style={styles.feedbackText}>{feedbackMessage}</Text>
          </View>
        ) : null}

        {/* Limited-Time Offer Card */}
        <LinearGradient
          colors={['#2E1A47', '#1C1330', '#12101D']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.offerCard}>
          <View style={styles.offerTopRow}>
            <View style={styles.readersChoiceBadge}>
              <Icon name="sparkles" size={11} color={COLORS.textInverse} />
              <Text style={styles.readersChoiceText}>
                {WALLET_DATA.limitedOffer.badge}
              </Text>
            </View>
            <Text style={styles.offerEyebrow}>
              {WALLET_DATA.limitedOffer.title}
            </Text>
          </View>

          <View style={styles.offerBodyRow}>
            <View style={styles.offerTextBlock}>
              <Text style={styles.offerCoins}>
                {WALLET_DATA.limitedOffer.coinsLabel}
              </Text>
              <Text style={styles.offerBreakdown}>
                {WALLET_DATA.limitedOffer.breakdownLabel}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() =>
                setFeedbackMessage(
                  'Mock purchase preview — no real payment processed',
                )
              }
              accessibilityRole="button"
              accessibilityLabel="Buy 2,500 coins for $12.99">
              <LinearGradient
                colors={GRADIENTS.goldPill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.goldPricePill}>
                <Text style={styles.goldPriceText}>
                  {WALLET_DATA.limitedOffer.priceLabel}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Earn Coins Card */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Earn coins</Text>
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() =>
              setFeedbackMessage('Video rewards are disabled in mock mode')
            }
            style={styles.earnCard}
            accessibilityRole="button"
            accessibilityLabel="Watch and earn coins">
            <View style={styles.earnTopRow}>
              <View style={styles.earnLeft}>
                <View style={styles.playIconCircle}>
                  <Icon name="play" size={18} color={COLORS.purpleBright} />
                </View>
                <View>
                  <Text style={styles.earnTitle}>
                    {WALLET_DATA.earnCoins.title}
                  </Text>
                  <Text style={styles.earnSubtitle}>
                    {WALLET_DATA.earnCoins.progressLabel}
                  </Text>
                </View>
              </View>

              <View style={styles.rewardBadge}>
                <Icon name="logo-bitcoin" size={12} color={COLORS.gold} />
                <Text style={styles.rewardBadgeText}>
                  {WALLET_DATA.earnCoins.rewardBadge}
                </Text>
              </View>
            </View>

            <View style={styles.segmentRow}>
              {segments.map((filled, idx) => (
                <View
                  key={`seg-${idx}`}
                  style={[
                    styles.segmentBar,
                    filled ? styles.segmentFilled : styles.segmentEmpty,
                  ]}
                />
              ))}
            </View>

            <Text style={styles.earnHelper}>
              {WALLET_DATA.earnCoins.helperText}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Coin Packages Section */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Coin packages</Text>
          <View style={styles.packagesList}>
            {WALLET_DATA.packages.map((pack) => (
              <View key={pack.id} style={styles.packageRow}>
                <View style={styles.packageLeft}>
                  <View style={styles.packageCoinIcon}>
                    <Icon name="logo-bitcoin" size={16} color={COLORS.gold} />
                  </View>
                  <View>
                    <Text style={styles.packageCoins}>{pack.coins}</Text>
                    <Text style={styles.packageBonus}>{pack.bonusLabel}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() =>
                    setFeedbackMessage(
                      `Selected ${pack.coins} coin pack (preview-only)`,
                    )
                  }
                  style={styles.darkPricePill}
                  accessibilityRole="button"
                  accessibilityLabel={`Select ${pack.coins} coins for ${pack.priceLabel}`}>
                  <Text style={styles.darkPriceText}>{pack.priceLabel}</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  headerLeftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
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
  eyebrow: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    letterSpacing: 1.4,
    marginBottom: 2,
  },
  headerTitle: {
    ...TYPOGRAPHY.display,
    color: COLORS.textPrimary,
  },
  historyButton: {
    width: 42,
    height: 42,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.xxl,
  },
  balanceCard: {
    borderRadius: RADII.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    marginBottom: SPACING.md,
  },
  balanceHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  balanceTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  goldCoinEmblem: {
    width: 32,
    height: 32,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  refreshButton: {
    width: 34,
    height: 34,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceGlassStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceAmount: {
    fontSize: 40,
    lineHeight: 46,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: -0.6,
  },
  balanceUnit: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldLight,
    marginTop: 2,
  },
  feedbackBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 9,
    marginBottom: SPACING.md,
  },
  feedbackText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldLight,
    flex: 1,
  },
  offerCard: {
    borderRadius: RADII.xl,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    marginBottom: SPACING.lg,
  },
  offerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  readersChoiceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.gold,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  readersChoiceText: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textInverse,
    fontWeight: '800',
  },
  offerEyebrow: {
    ...TYPOGRAPHY.micro,
    color: COLORS.goldLight,
  },
  offerBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  offerTextBlock: {
    flex: 1,
  },
  offerCoins: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  offerBreakdown: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  goldPricePill: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderRadius: RADII.pill,
  },
  goldPriceText: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textInverse,
    fontWeight: '800',
  },
  sectionBlock: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  earnCard: {
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  earnTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  earnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  playIconCircle: {
    width: 40,
    height: 40,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purpleGlow,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  earnTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
  earnSubtitle: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rewardBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.goldMuted,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  rewardBadgeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.goldLight,
    fontWeight: '700',
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: SPACING.sm,
  },
  segmentBar: {
    flex: 1,
    height: 6,
    borderRadius: RADII.pill,
  },
  segmentFilled: {
    backgroundColor: COLORS.purpleBright,
  },
  segmentEmpty: {
    backgroundColor: COLORS.surfaceGlassStrong,
  },
  earnHelper: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  packagesList: {
    gap: SPACING.sm,
  },
  packageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  packageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  packageCoinIcon: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.goldMuted,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  packageCoins: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  packageBonus: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    marginTop: 1,
  },
  darkPricePill: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: SPACING.md,
    paddingVertical: 9,
    borderRadius: RADII.pill,
  },
  darkPriceText: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
});
