import React from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import { SectionHeader } from '../components/SectionHeader';
import { StoryCard } from '../components/StoryCard';
import { ROUTES } from '../constants/routes';
import {
  COLORS,
  GRADIENTS,
  RADII,
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import {
  CHARACTERS_TO_MEET,
  RECENT_SEARCHES,
  STORIES,
  type Story,
  type StoryCharacter,
} from '../data/stories';
import type { MainTabScreenProps } from '../navigation/types';

type Props = MainTabScreenProps<typeof ROUTES.SEARCH_TAB>;

export function SearchScreen({ navigation }: Props) {
  const recommendedStories = STORIES.filter((story) => story.isRecommended);

  const openStoryDetails = (storyId: string) => {
    navigation.navigate(ROUTES.STORY_DETAILS, { storyId });
  };

  const renderRecommendedCard = ({ item }: { item: Story }) => (
    <StoryCard story={item} onPress={openStoryDetails} width={164} />
  );

  const renderCharacterItem = ({ item }: { item: StoryCharacter }) => (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => {
        if (item.storyId) {
          openStoryDetails(item.storyId);
        }
      }}
      style={styles.characterCard}
      accessibilityRole="button"
      accessibilityLabel={`Explore ${item.name}`}>
      <View
        style={[
          styles.characterAvatarRing,
          { borderColor: item.accentColor },
        ]}>
        <View style={styles.characterAvatarInner}>
          <Text
            style={[
              styles.characterInitials,
              { color: item.accentColor },
            ]}>
            {item.initials}
          </Text>
        </View>
      </View>
      <Text style={styles.characterName} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.characterRole} numberOfLines={1}>
        {item.role}
      </Text>
    </TouchableOpacity>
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
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.eyebrow}>EXPLORE CONVICO</Text>
          <Text style={styles.title}>Search</Text>
        </View>

        {/* Styled Non-Functional Visual Search Input Box */}
        <View style={styles.searchBox}>
          <Icon name="search-outline" size={18} color={COLORS.textMuted} />
          <Text style={styles.searchPlaceholder}>
            Stories, characters, genres...
          </Text>
          <View style={styles.searchMicPill}>
            <Icon
              name="options-outline"
              size={15}
              color={COLORS.purpleBright}
            />
          </View>
        </View>

        {/* Recent Searches */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="Recent searches" />
          <View style={styles.recentCard}>
            {RECENT_SEARCHES.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.recentRow,
                  index < RECENT_SEARCHES.length - 1 && styles.recentRowDivider,
                ]}>
                <View style={styles.recentIconBox}>
                  <Icon
                    name="time-outline"
                    size={16}
                    color={COLORS.purpleBright}
                  />
                </View>
                <View style={styles.recentTextBlock}>
                  <Text style={styles.recentLabel}>{item.label}</Text>
                  <Text style={styles.recentSubtitle}>{item.subtitle}</Text>
                </View>
                <Icon
                  name="chevron-forward"
                  size={16}
                  color={COLORS.textMuted}
                />
              </View>
            ))}
          </View>
        </View>

        {/* Recommended For You Horizontal Story Cards */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="Recommended for you" actionLabel="See all" />
          <FlatList
            horizontal
            data={recommendedStories}
            keyExtractor={(item) => `recommended-${item.id}`}
            renderItem={renderRecommendedCard}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalListContent}
          />
        </View>

        {/* Characters to Meet Horizontal Circular Avatar Row */}
        <View style={styles.sectionBlock}>
          <SectionHeader title="Characters to meet" />
          <FlatList
            horizontal
            data={CHARACTERS_TO_MEET}
            keyExtractor={(item) => item.id}
            renderItem={renderCharacterItem}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.charactersListContent}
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
    height: 190,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  eyebrow: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  title: {
    ...TYPOGRAPHY.display,
    color: COLORS.textPrimary,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginHorizontal: SPACING.md,
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
  },
  searchPlaceholder: {
    ...TYPOGRAPHY.body,
    color: COLORS.textMuted,
    flex: 1,
  },
  searchMicPill: {
    width: 30,
    height: 30,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionBlock: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.lg,
  },
  recentCard: {
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    overflow: 'hidden',
  },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: 13,
  },
  recentRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  recentIconBox: {
    width: 32,
    height: 32,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purpleGlow,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentTextBlock: {
    flex: 1,
  },
  recentLabel: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
  recentSubtitle: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  horizontalListContent: {
    gap: SPACING.sm,
    paddingRight: SPACING.md,
  },
  charactersListContent: {
    gap: SPACING.md,
    paddingRight: SPACING.md,
  },
  characterCard: {
    width: 88,
    alignItems: 'center',
  },
  characterAvatarRing: {
    width: 68,
    height: 68,
    borderRadius: RADII.pill,
    borderWidth: 2,
    padding: 3,
    marginBottom: SPACING.xs,
  },
  characterAvatarInner: {
    flex: 1,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  characterInitials: {
    ...TYPOGRAPHY.h3,
    fontWeight: '700',
  },
  characterName: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  characterRole: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
});
