import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';
import { USER_PROFILE } from '../data/profile';

interface CoinBalancePillProps {
  onPress: () => void;
  compact?: boolean;
}

export function CoinBalancePill({ onPress, compact = false }: CoinBalancePillProps) {
  return (
    <TouchableOpacity
      style={[styles.pill, compact && styles.pillCompact]}
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Open coin wallet">
      <View style={styles.coinDot}>
        <Icon name="logo-bitcoin" size={compact ? 11 : 13} color={COLORS.textInverse} />
      </View>
      <Text style={[styles.text, compact && styles.textCompact]}>
        {USER_PROFILE.coinBalanceFormatted}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.goldMuted,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  pillCompact: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  coinDot: {
    width: 18,
    height: 18,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.goldLight,
  },
  textCompact: {
    ...TYPOGRAPHY.micro,
    fontWeight: '700',
  },
});
