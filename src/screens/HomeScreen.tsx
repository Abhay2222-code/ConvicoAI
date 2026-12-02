import React, { useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { CoinBalancePill } from '../components/CoinBalancePill';
import { SectionHeader } from '../components/SectionHeader';
import { StoryArtwork } from '../components/StoryArtwork';
import { StoryCard } from '../components/StoryCard';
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
import {
  FEATURED_STORY,
  HOME_CATEGORIES,
  STORIES,
  type Story,
} from '../data/stories';
import type { MainTabScreenProps } from '../navigation/types';

type Props = MainTabScreenProps<typeof ROUTES.HOME_TAB>;

export function HomeScreen({ navigation }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    HOME_CATEGORIES[0],
  );

  const trendingStories = STORIES.filter((story) => story.isTrending);
  const newArrivals = STORIES.filter((story) => story.isNewArrival);

  const openStoryDetails = (storyId: string) => {
    navigation.navigate(ROUTES.STORY_DETAILS, { storyId });
  };

  const openStoryChat = (storyId: string) => {
    navigation.navigate(ROUTES.STORY_CHAT, { storyId });
  };

  const renderHorizontalStory = ({ item }: { item: Story }) => (
    <StoryCard story={item} onPress={openStoryDetails} />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <LinearGradient
        colors={GRADIENTS.headerGlow}
        style={styles.topGlow}
        pointerEvents="none"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Top Header Row */}
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            <View style={styles.brandBadge}>
              <Icon name="sparkles" size={14} color={COLORS.purpleBright} />
            </View>
            <View>
              <Text style={styles.brandTitle}>Convico AI</Text>
              <Text style={styles.brandSubtitle}>Interactive Worlds</Text>
            </View>
          </View>

          <View style={styles.headerActions}>
            <CoinBalancePill
              onPress={() => navigation.navigate(ROUTES.WALLET)}
            />

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => navigation.navigate(ROUTES.PROFILE)}
              accessibilityRole="button"
              accessibilityLabel="Open profile">
              <LinearGradient
                colors={GRADIENTS.primaryButton}
                style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>
                  {USER_PROFILE.initials}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Horizontal Category Strip */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryStrip}>
          {HOME_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <Pressable
                key={category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryItem,
                  isActive && styles.categoryItemActive,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}>
                <Text
                  style={[
                    styles.categoryLabel,
                    isActive && styles.categoryLabelActive,
                  ]}>
                  {category}
                </Text>
                {isActive ? <View style={styles.categoryUnderline} /> : null}
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Featured Story Hero Card */}
        <TouchableOpacity
          activeOpacity={0.92}
          onPress={() => openStoryDetails(FEATURED_STORY.id)}
          style={[styles.heroOuter, SHADOWS.purpleGlow]}
          accessibilityRole="button"
          accessibilityLabel={`Open ${FEATURED_STORY.title} details`}>
          <StoryArtwork
            colors={FEATURED_STORY.coverGradient}
            accentColor={FEATURED_STORY.accentColor}
            iconName={FEATURED_STORY.iconName}
            iconSize={58}
            style={styles.heroArtwork}>
            <LinearGradient
              colors={[
                'rgba(14, 10, 26, 0.20)',
                'rgba(24, 14, 52, 0.72)',
                'rgba(10, 8, 18, 0.96)',
              ]}
              style={styles.heroOverlay}>
              {/* Top Meta Row */}
              <View style={styles.heroTopRow}>
                <View style={styles.originalPill}>
                  <Icon name="sparkles" size={11} color={COLORS.gold} />
                  <Text style={styles.originalPillText}>
                    {FEATURED_STORY.badge}
                  </Text>
                </View>

                <View style={styles.heroGenresRow}>
                  {FEATURED_STORY.genres.map((genre) => (
                    <View key={genre} style={styles.heroGenreChip}>
                      <Text style={styles.heroGenreText}>{genre}</Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Center/Bottom Copy & CTA */}
              <View style={styles.heroContentBottom}>
                <Text style={styles.heroTitle}>
                  {FEATURED_STORY.title.toUpperCase()}
                </Text>
                <Text style={styles.heroSubtitle}>
                  {FEATURED_STORY.subtitle}
                </Text>

                <View style={styles.heroFooterRow}>
                  <View style={styles.heroAuthorMeta}>
                    <Text style={styles.heroAuthorText}>
                      by {FEATURED_STORY.author}
                    </Text>
                    <Text style={styles.heroStatsText}>
                      {FEATURED_STORY.episodesCount} Episodes •{' '}
                      {FEATURED_STORY.viewCount} reads
                    </Text>
                  </View>

                  <TouchableOpacity
                    activeOpacity={0.88}
                    onPress={() => openStoryChat(FEATURED_STORY.id)}
                    accessibilityRole="button"
                    accessibilityLabel="Start chat for The Last Promise">
                    <LinearGradient
                      colors={GRADIENTS.primaryButton}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.startChatButton}>
                      <Icon
                        name="chatbubble-ellipses"
                        size={15}
                        color={COLORS.textPrimary}
                      />
                      <Text style={styles.startChatText}>START CHAT</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </StoryArtwork>
        </TouchableOpacity>

        {/* Resume Card */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => openStoryChat(FEATURED_STORY.id)}
          style={styles.resumeCard}
          accessibilityRole="button"
          accessibilityLabel="Continue your story">
          <View style={styles.resumeTopRow}>
            <View style={styles.resumeEyebrowRow}>
              <View style={styles.resumePulseDot} />
              <Text style={styles.resumeEyebrow}>CONTINUE YOUR STORY</Text>
            </View>
            <View style={styles.viewProgressRow}>
              <Text style={styles.viewProgressText}>View progress</Text>
              <Icon
                name="chevron-forward"
                size={13}
                color={COLORS.purpleBright}
              />
            </View>
          </View>

          <View style={styles.resumeBodyRow}>
            <StoryArtwork
              colors={FEATURED_STORY.coverGradient}
              accentColor={FEATURED_STORY.accentColor}
              iconName={FEATURED_STORY.iconName}
              iconSize={22}
              style={styles.resumeThumb}
            />

            <View style={styles.resumeDetails}>
              <Text style={styles.resumeStoryTitle} numberOfLines={1}>
                {FEATURED_STORY.title}
              </Text>
              <Text style={styles.resumeEpisodeText} numberOfLines={1}>
                {FEATURED_STORY.currentEpisodeLabel} •{' '}
                {FEATURED_STORY.leadCharacter.name}
              </Text>
              <View style={styles.progressTrack}>
                <LinearGradient
                  colors={GRADIENTS.primaryButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[
                    styles.progressFill,
                    { width: `${FEATURED_STORY.progressPercent}%` },
                  ]}
                />
              </View>
            </View>

            <View style={styles.resumePlayCircle}>
              <Icon name="play" size={16} color={COLORS.textPrimary} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Trending Stories Horizontal List */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="Trending stories" actionLabel="See all" />
          <FlatList
            horizontal
            data={trendingStories}
            keyExtractor={(item) => `trending-${item.id}`}
            renderItem={renderHorizontalStory}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
          />
        </View>

        {/* New Arrivals Horizontal List */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="New arrivals" actionLabel="See all" />
          <FlatList
            horizontal
            data={newArrivals}
            keyExtractor={(item) => `new-${item.id}`}
            renderItem={renderHorizontalStory}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
          />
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
    height: 240,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.sm,
  },
  brandBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  brandBadge: {
    width: 34,
    height: 34,
    borderRadius: RADII.md,
    backgroundColor: COLORS.purpleGlow,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    letterSpacing: -0.3,
  },
  brandSubtitle: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textMuted,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
  },
  avatarInitials: {
    ...TYPOGRAPHY.caption,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  categoryStrip: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.xs,
    paddingBottom: SPACING.md,
    gap: SPACING.xs,
  },
  categoryItem: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 7,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  categoryItemActive: {
    backgroundColor: COLORS.purpleGlow,
    borderColor: COLORS.purpleBright,
  },
  categoryLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  categoryLabelActive: {
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  categoryUnderline: {
    marginTop: 3,
    width: 18,
    height: 2,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purpleBright,
  },
  heroOuter: {
    marginHorizontal: SPACING.md,
    borderRadius: RADII.xl,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  heroArtwork: {
    minHeight: 238,
    width: '100%',
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  originalPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.overlayDark,
    borderWidth: 1,
    borderColor: COLORS.borderGold,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  originalPillText: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.goldLight,
    letterSpacing: 0.8,
  },
  heroGenresRow: {
    flexDirection: 'row',
    gap: 6,
  },
  heroGenreChip: {
    backgroundColor: COLORS.surfaceGlassStrong,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  heroGenreText: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textPrimary,
  },
  heroContentBottom: {
    marginTop: SPACING.lg,
  },
  heroTitle: {
    ...TYPOGRAPHY.display,
    fontSize: 27,
    letterSpacing: 0.6,
    color: COLORS.textPrimary,
  },
  heroSubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: SPACING.md,
  },
  heroFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  heroAuthorMeta: {
    flex: 1,
  },
  heroAuthorText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  heroStatsText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  startChatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: SPACING.md,
    paddingVertical: 10,
    borderRadius: RADII.pill,
  },
  startChatText: {
    ...TYPOGRAPHY.micro,
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.textPrimary,
    letterSpacing: 0.6,
  },
  resumeCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  resumeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  resumeEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resumePulseDot: {
    width: 7,
    height: 7,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purpleBright,
  },
  resumeEyebrow: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
  },
  viewProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewProgressText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
  },
  resumeBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  resumeThumb: {
    width: 52,
    height: 52,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  resumeDetails: {
    flex: 1,
  },
  resumeStoryTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
  resumeEpisodeText: {
    ...TYPOGRAPHY.caption,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 8,
  },
  progressTrack: {
    height: 5,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceGlassStrong,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: RADII.pill,
  },
  resumePlayCircle: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purplePrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionBlock: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  horizontalListContent: {
    gap: SPACING.sm,
    paddingRight: SPACING.md,
  },
});
