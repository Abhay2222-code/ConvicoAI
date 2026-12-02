import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, SPACING, TYPOGRAPHY } from '../constants/theme';

interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  eyebrow?: string;
}

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
  eyebrow,
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.titleBlock}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title}>{title}</Text>
      </View>

      {actionLabel ? (
        <TouchableOpacity
          style={styles.actionRow}
          activeOpacity={onActionPress ? 0.75 : 1}
          disabled={!onActionPress}
          onPress={onActionPress}
          accessibilityRole={onActionPress ? 'button' : 'text'}>
          <Text style={styles.actionText}>{actionLabel}</Text>
          <Icon
            name="chevron-forward"
            size={14}
            color={COLORS.purpleBright}
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  titleBlock: {
    flex: 1,
  },
  eyebrow: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingVertical: 2,
  },
  actionText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.purpleBright,
    fontWeight: '600',
  },
});
