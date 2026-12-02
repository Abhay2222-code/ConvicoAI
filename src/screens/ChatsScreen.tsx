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
  SPACING,
  TYPOGRAPHY,
} from '../constants/theme';
import { CHAT_THREADS } from '../data/chats';
import type { MainTabScreenProps } from '../navigation/types';

type Props = MainTabScreenProps<typeof ROUTES.CHATS_TAB>;

export function ChatsScreen({ navigation }: Props) {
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
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>YOUR JOURNEYS</Text>
            <Text style={styles.title}>Chats</Text>
          </View>

          <View
            style={styles.searchIconButton}
            accessibilityLabel="Search chats">
            <Icon
              name="search-outline"
              size={20}
              color={COLORS.textSecondary}
            />
          </View>
        </View>

        {/* Conversation Rows */}
        <View style={styles.threadList}>
          {CHAT_THREADS.map((thread) => (
            <View key={thread.id} style={styles.threadRowWrapper}>
              <TouchableOpacity
                activeOpacity={0.86}
                onPress={() =>
                  navigation.navigate(ROUTES.STORY_CHAT, {
                    storyId: thread.storyId,
                    chatId: thread.id,
                  })
                }
                style={styles.threadRow}
                accessibilityRole="button"
                accessibilityLabel={`Open chat for ${thread.storyTitle}`}>
                <StoryArtwork
                  colors={thread.coverGradient}
                  accentColor={thread.accentColor}
                  iconName={thread.iconName}
                  iconSize={22}
                  style={styles.thumbnail}
                />

                <View style={styles.threadContent}>
                  <View style={styles.threadTopMeta}>
                    <Text style={styles.episodeLabel}>
                      {thread.episodeLabel}
                    </Text>
                    <Text style={styles.timestamp}>{thread.timestamp}</Text>
                  </View>

                  <Text style={styles.storyTitle} numberOfLines={1}>
                    {thread.storyTitle}
                  </Text>

                  <View style={styles.previewRow}>
                    <Text style={styles.messagePreview} numberOfLines={1}>
                      {thread.lastMessage}
                    </Text>

                    {thread.unreadCount > 0 ? (
                      <View style={styles.unreadBadge}>
                        <Text style={styles.unreadText}>
                          {thread.unreadCount}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </TouchableOpacity>

              {thread.showDeleteAction ? (
                <View
                  style={styles.deleteActionBox}
                  accessibilityLabel="Delete conversation">
                  <Icon
                    name="trash-outline"
                    size={18}
                    color="#FCA5A5"
                  />
                </View>
              ) : null}
            </View>
          ))}
        </View>

        {/* Bottom Dark-Green Tinted Info Banner */}
        <View style={styles.syncBanner}>
          <View style={styles.syncIconBox}>
            <Icon
              name="checkmark-circle"
              size={22}
              color={COLORS.emerald}
            />
          </View>
          <View style={styles.syncTextBlock}>
            <Text style={styles.syncTitle}>
              Your progress travels with you
            </Text>
            <Text style={styles.syncSubtitle}>
              Scenes, choices, and episodes are securely synced to your
              account.
            </Text>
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
    height: 190,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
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
  searchIconButton: {
    width: 42,
    height: 42,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  threadList: {
    gap: SPACING.sm,
  },
  threadRowWrapper: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: SPACING.xs,
  },
  threadRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surfaceCard,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    padding: SPACING.sm,
  },
  thumbnail: {
    width: 58,
    height: 58,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  threadContent: {
    flex: 1,
  },
  threadTopMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  episodeLabel: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.purpleBright,
    letterSpacing: 0.8,
  },
  timestamp: {
    ...TYPOGRAPHY.micro,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  storyTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
    marginTop: 2,
  },
  previewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    marginTop: 3,
  },
  messagePreview: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    flex: 1,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.purplePrimary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textPrimary,
    fontWeight: '700',
  },
  deleteActionBox: {
    width: 48,
    borderRadius: RADII.lg,
    backgroundColor: 'rgba(127, 29, 29, 0.42)',
    borderWidth: 1,
    borderColor: 'rgba(248, 113, 113, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncBanner: {
    marginTop: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: 'rgba(6, 78, 59, 0.28)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.30)',
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
  syncIconBox: {
    marginTop: 1,
  },
  syncTextBlock: {
    flex: 1,
  },
  syncTitle: {
    ...TYPOGRAPHY.bodyStrong,
    fontSize: 14,
    color: '#D1FAE5',
  },
  syncSubtitle: {
    ...TYPOGRAPHY.caption,
    color: '#A7F3D0',
    opacity: 0.85,
    marginTop: 3,
  },
});

