import React from 'react';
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
import { StoryArtwork } from '../components/StoryArtwork';
import { ROUTES } from '../constants/routes';
import {
  COLORS,
  GRADIENTS,
  RADII,
  SHADOWS,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import { getStoryById } from '../data/stories';
import type { RootStackScreenProps } from '../navigation/types';

type Props = RootStackScreenProps<typeof ROUTES.STORY_DETAILS>;

export function StoryDetailsScreen({ navigation, route }: Props) {
  const story = getStoryById(route.params?.storyId);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Rich Dark/Purple Gradient Cover Header */}
        <StoryArtwork
          colors={story.coverGradient}
          accentColor={story.accentColor}
          iconName={story.iconName}
          iconSize={64}
          style={styles.heroHeader}>
          <LinearGradient
            colors={[
              'rgba(7, 7, 11, 0.25)',
              'rgba(16, 12, 30, 0.72)',
              'rgba(7, 7, 11, 0.98)',
            ]}
            style={styles.heroOverlay}>
            {/* Top Navigation Bar */}
            <View style={styles.topNavRow}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.backButton}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Go back">
                <Icon
                  name="arrow-back"
                  size={20}
                  color={COLORS.textPrimary}
                />
              </TouchableOpacity>
            </View>

            {/* Title & Author Block */}
            <View style={styles.heroBottomBlock}>
              <View style={styles.originalBadge}>
                <Icon name="sparkles" size={11} color={COLORS.gold} />
                <Text style={styles.originalLabel}>CONVICO ORIGINAL</Text>
              </View>

              <Text style={styles.storyTitle}>{story.title}</Text>
              <Text style={styles.authorText}>by {story.author}</Text>
            </View>
          </LinearGradient>
        </StoryArtwork>

        <View style={styles.body}>
          {/* Stats Strip */}
          <View style={styles.statsStrip}>
            <View style={styles.statColumn}>
              <Text style={styles.statValue}>{story.episodesCount}</Text>
              <Text style={styles.statLabel}>Episodes</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statColumn}>
              <Text style={styles.statValue}>{story.viewCount}</Text>
              <Text style={styles.statLabel}>Conversations</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statColumn}>
              <View style={styles.ratingValueRow}>
                <Icon name="star" size={15} color={COLORS.gold} />
                <Text style={styles.statValue}>{story.rating}</Text>
              </View>
              <Text style={styles.statLabel}>Reader rating</Text>
            </View>
          </View>

          {/* Genre Chips */}
          <View style={styles.genresRow}>
            {story.genres.map((genre) => (
              <View key={genre} style={styles.genreChip}>
                <Text style={styles.genreChipText}>{genre}</Text>
              </View>
            ))}
          </View>

          {/* About This Story */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionTitle}>About this story</Text>
            <Text style={styles.synopsisText}>{story.synopsis}</Text>
          </View>

          {/* YOUR PROGRESS Card */}
          <View style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressEyebrow}>YOUR PROGRESS</Text>
              <View style={styles.progressPercentPill}>
                <Text style={styles.progressPercentText}>
                  {story.progressPercent}%
                </Text>
              </View>
            </View>

            <Text style={styles.progressEpisode}>
              {story.currentEpisodeLabel}
            </Text>
            <Text style={styles.progressSaved}>{story.lastSavedLabel}</Text>

            <View style={styles.progressTrack}>
              <LinearGradient
                colors={GRADIENTS.primaryButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[
                  styles.progressFill,
                  { width: `${story.progressPercent}%` },
                ]}
              />
            </View>
          </View>

          {/* Continue Story CTA */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() =>
              navigation.navigate(ROUTES.STORY_CHAT, { storyId: story.id })
            }
            style={[styles.continueTouchable, SHADOWS.purpleGlow]}
            accessibilityRole="button"
            accessibilityLabel="Continue story">
            <LinearGradient
              colors={GRADIENTS.primaryButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.continueGradient}>
              <Icon
                name="chatbubble-ellipses"
                size={18}
                color={COLORS.textPrimary}
              />
              <Text style={styles.continueText}>Continue story</Text>
              <Icon
                name="arrow-forward"
                size={18}
                color={COLORS.textPrimary}
              />
            </LinearGradient>
          </TouchableOpacity>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  heroHeader: {
    minHeight: 300,
    width: '100%',
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.lg,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.overlayDark,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroBottomBlock: {
    marginTop: SPACING.xl,
  },
  originalBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.goldMuted,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
    marginBottom: SPACING.sm,
  },
  originalLabel: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.goldLight,
    letterSpacing: 1.1,
  },
  storyTitle: {
    ...TYPOGRAPHY.display,
    fontSize: 32,
    lineHeight: 38,
    color: COLORS.textPrimary,
  },
  authorText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  body: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
  },
  statsStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    paddingVertical: SPACING.md,
    marginBottom: SPACING.md,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
  },
  statLabel: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    marginTop: 3,
  },
  ratingValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },
  genresRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  genreChip: {
    backgroundColor: COLORS.purpleGlow,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  genreChipText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  sectionBlock: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  synopsisText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    lineHeight: 23,
  },
  progressCard: {
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  progressEyebrow: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    letterSpacing: 1.1,
  },
  progressPercentPill: {
    backgroundColor: COLORS.surfaceGlassStrong,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  progressPercentText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textPrimary,
  },
  progressEpisode: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  progressSaved: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginTop: 2,
    marginBottom: SPACING.sm,
  },
  progressTrack: {
    height: 6,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceGlassStrong,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: RADII.pill,
  },
  continueTouchable: {
    borderRadius: RADII.pill,
  },
  continueGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: 15,
    borderRadius: RADII.pill,
  },
  continueText: {
    ...TYPOGRAPHY.bodyStrong,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
});

