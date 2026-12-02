import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';
import type { Story } from '../data/stories';
import { StoryArtwork } from './StoryArtwork';

interface StoryCardProps {
  story: Story;
  onPress: (storyId: string) => void;
  width?: number;
}

export function StoryCard({ story, onPress, width = 158 }: StoryCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() => onPress(story.id)}
      style={[styles.card, { width }]}
      accessibilityRole="button"
      accessibilityLabel={`Open ${story.title}`}>
      <StoryArtwork
        colors={story.coverGradient}
        accentColor={story.accentColor}
        iconName={story.iconName}
        iconSize={34}
        style={styles.cover}>
        <LinearGradient
          colors={['rgba(7, 7, 11, 0.05)', 'rgba(7, 7, 11, 0.85)']}
          style={styles.coverOverlay}>
          <View style={styles.topBadges}>
            {story.isNew ? (
              <View style={styles.newBadge}>
                <Text style={styles.newBadgeText}>NEW</Text>
              </View>
            ) : (
              <View style={styles.genreBadge}>
                <Text style={styles.genreBadgeText}>
                  {story.genre.toUpperCase()}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.bottomMeta}>
            <View style={styles.viewsPill}>
              <Icon
                name="eye-outline"
                size={11}
                color={COLORS.textPrimary}
              />
              <Text style={styles.viewsText}>{story.viewCount}</Text>
            </View>
          </View>
        </LinearGradient>
      </StoryArtwork>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {story.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          by {story.author}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surfaceCard,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: 'hidden',
  },
  cover: {
    height: 176,
    width: '100%',
  },
  coverOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.xs,
  },
  topBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  newBadge: {
    backgroundColor: COLORS.purplePrimary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  newBadgeText: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textPrimary,
    fontWeight: '800',
  },
  genreBadge: {
    backgroundColor: COLORS.overlayDark,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  genreBadgeText: {
    ...TYPOGRAPHY.micro,
    fontSize: 9,
    color: COLORS.textSecondary,
  },
  bottomMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  viewsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.overlayDark,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADII.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  viewsText: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textPrimary,
  },
  content: {
    padding: SPACING.sm,
    minHeight: 74,
    justifyContent: 'space-between',
  },
  title: {
    ...TYPOGRAPHY.bodyStrong,
    fontSize: 14,
    lineHeight: 19,
    color: COLORS.textPrimary,
  },
  author: {
    ...TYPOGRAPHY.caption,
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
  },
});
