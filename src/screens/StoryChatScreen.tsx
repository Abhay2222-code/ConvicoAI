import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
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
import { getChatByStoryId } from '../data/chats';
import { getStoryById } from '../data/stories';
import type { RootStackScreenProps } from '../navigation/types';

type Props = RootStackScreenProps<typeof ROUTES.STORY_CHAT>;

export function StoryChatScreen({ navigation, route }: Props) {
  const story = getStoryById(route.params?.storyId);
  const thread = getChatByStoryId(story.id, route.params?.chatId);
  const [draftText, setDraftText] = useState('');
  const [feedbackNote, setFeedbackNote] = useState<string | null>(null);

  const handleChipPress = (reply: string) => {
    const cleaned = reply.replace(/^"|"$/g, '');
    setDraftText(cleaned);
    setFeedbackNote(null);
  };

  const handleVisualAction = (note: string) => {
    setFeedbackNote(note);
  };

  const handleSendPress = () => {
    if (draftText.trim().length > 0) {
      setDraftText('');
    }
    setFeedbackNote('Static preview mode — replies are not persisted');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Go back">
            <Icon name="arrow-back" size={20} color={COLORS.textPrimary} />
          </TouchableOpacity>

          <StoryArtwork
            colors={thread.coverGradient}
            accentColor={thread.accentColor}
            iconName={thread.iconName}
            iconSize={18}
            style={styles.storyThumb}
          />

          <View style={styles.headerTextBlock}>
            <Text style={styles.storyTitle} numberOfLines={1}>
              {story.title}
            </Text>
            <Text style={styles.episodeSubtitle} numberOfLines={1}>
              {thread.episodeSubtitle}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              handleVisualAction('Story options are preview-only in this build')
            }
            style={styles.menuButton}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel="More options">
            <Icon
              name="ellipsis-vertical"
              size={18}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* Scrollable Conversation Area */}
        <View style={styles.chatBodyWrapper}>
          <LinearGradient
            colors={[
              'rgba(139, 92, 246, 0.22)',
              'rgba(46, 16, 101, 0.12)',
              'rgba(7, 7, 11, 0)',
            ]}
            style={styles.ambientGlow}
            pointerEvents="none"
          />

          <ScrollView
            style={styles.messagesScroll}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}>
            {/* Scene Header */}
            <View style={styles.sceneHeader}>
              <Text style={styles.sceneCode}>{thread.sceneCode}</Text>
              <Text style={styles.sceneTitle}>{thread.sceneTitle}</Text>
              <Text style={styles.sceneNarrative}>{thread.sceneNarrative}</Text>
            </View>

            {/* Dark-Green Restored Banner */}
            <View style={styles.restoredBanner}>
              <Icon
                name="checkmark-circle"
                size={16}
                color={COLORS.emerald}
              />
              <Text style={styles.restoredText}>
                {thread.restoredBannerText}
              </Text>
            </View>

            {/* Message Bubbles */}
            {thread.messages.map((message) => {
              if (message.sender === 'user') {
                return (
                  <View key={message.id} style={styles.userGroup}>
                    <LinearGradient
                      colors={GRADIENTS.primaryButton}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.userBubble}>
                      <Text style={styles.userText}>{message.text}</Text>
                    </LinearGradient>
                    {message.statusLabel ? (
                      <Text style={styles.deliveredLabel}>
                        {message.statusLabel}
                      </Text>
                    ) : null}
                  </View>
                );
              }

              return (
                <View key={message.id} style={styles.incomingRow}>
                  <View
                    style={[
                      styles.charAvatar,
                      { borderColor: thread.accentColor },
                    ]}>
                    <Text
                      style={[
                        styles.charInitials,
                        { color: thread.accentColor },
                      ]}>
                      {thread.characterInitials}
                    </Text>
                  </View>

                  <View style={styles.incomingBubbleGroup}>
                    <Text style={styles.characterLabel}>
                      {message.shortName ?? thread.characterShortName}
                    </Text>
                    <View style={styles.characterBubble}>
                      <Text style={styles.characterText}>{message.text}</Text>
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* Bottom Suggested Replies & Composer */}
        <View style={styles.bottomArea}>
          {feedbackNote ? (
            <Text style={styles.feedbackText}>{feedbackNote}</Text>
          ) : null}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRepliesRow}>
            {thread.quickReplies.map((reply) => (
              <TouchableOpacity
                key={reply}
                activeOpacity={0.85}
                onPress={() => handleChipPress(reply)}
                style={styles.quickReplyChip}
                accessibilityRole="button">
                <Text style={styles.quickReplyText}>{reply}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.composerRow}>
            <TouchableOpacity
              onPress={() =>
                handleVisualAction('Voice input is disabled in mock preview')
              }
              style={styles.micButton}
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Voice input">
              <Icon
                name="mic-outline"
                size={20}
                color={COLORS.textSecondary}
              />
            </TouchableOpacity>

            <TextInput
              value={draftText}
              onChangeText={setDraftText}
              placeholder="What do you say?"
              placeholderTextColor={COLORS.textMuted}
              style={styles.textInput}
            />

            <TouchableOpacity
              onPress={handleSendPress}
              activeOpacity={0.88}
              accessibilityRole="button"
              accessibilityLabel="Send message">
              <LinearGradient
                colors={GRADIENTS.primaryButton}
                style={styles.sendButton}>
                <Icon name="send" size={16} color={COLORS.textPrimary} />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <Text style={styles.progressSavedCaption}>Progress saved</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storyThumb: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
  },
  headerTextBlock: {
    flex: 1,
  },
  storyTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.textPrimary,
  },
  episodeSubtitle: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    marginTop: 1,
  },
  menuButton: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chatBodyWrapper: {
    flex: 1,
    position: 'relative',
  },
  ambientGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 220,
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: SPACING.md,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    gap: SPACING.md,
  },
  sceneHeader: {
    alignItems: 'center',
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  sceneCode: {
    ...TYPOGRAPHY.micro,
    color: COLORS.purpleBright,
    letterSpacing: 1.4,
    marginBottom: 4,
  },
  sceneTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  sceneNarrative: {
    ...TYPOGRAPHY.body,
    fontStyle: 'italic',
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  restoredBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(6, 78, 59, 0.30)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.30)',
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 10,
  },
  restoredText: {
    ...TYPOGRAPHY.caption,
    color: '#A7F3D0',
    fontWeight: '600',
  },
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.xs,
    maxWidth: '88%',
  },
  charAvatar: {
    width: 30,
    height: 30,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  charInitials: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    fontWeight: '700',
  },
  incomingBubbleGroup: {
    flex: 1,
  },
  characterLabel: {
    ...TYPOGRAPHY.micro,
    color: COLORS.textSecondary,
    marginBottom: 4,
    marginLeft: 4,
  },
  characterBubble: {
    backgroundColor: '#1B1C27',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.lg,
    borderBottomLeftRadius: RADII.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: 11,
  },
  characterText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  userGroup: {
    alignItems: 'flex-end',
  },
  userBubble: {
    maxWidth: '80%',
    borderRadius: RADII.lg,
    borderBottomRightRadius: RADII.xs,
    paddingHorizontal: SPACING.md,
    paddingVertical: 11,
  },
  userText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  deliveredLabel: {
    ...TYPOGRAPHY.micro,
    fontSize: 10,
    color: COLORS.textMuted,
    marginTop: 4,
    marginRight: 4,
  },
  bottomArea: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.xs,
  },
  feedbackText: {
    ...TYPOGRAPHY.micro,
    color: COLORS.goldLight,
    textAlign: 'center',
    marginBottom: 6,
  },
  quickRepliesRow: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.xs,
    paddingBottom: SPACING.sm,
  },
  quickReplyChip: {
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: RADII.pill,
  },
  quickReplyText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  composerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
    marginHorizontal: SPACING.md,
    backgroundColor: COLORS.surfaceElevated,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  micButton: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    flex: 1,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    paddingVertical: 4,
    paddingHorizontal: 4,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressSavedCaption: {
    ...TYPOGRAPHY.micro,
    fontSize: 11,
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 2,
  },
});
