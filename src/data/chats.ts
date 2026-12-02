export interface ChatMessage {
  id: string;
  sender: 'character' | 'user' | 'narrator';
  senderName?: string;
  shortName?: string;
  statusLabel?: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  storyId: string;
  storyTitle: string;
  episodeLabel: string;
  episodeSubtitle: string;
  sceneCode: string;
  sceneTitle: string;
  sceneNarrative: string;
  restoredBannerText: string;
  characterName: string;
  characterShortName: string;
  characterRole: string;
  characterInitials: string;
  accentColor: string;
  coverGradient: string[];
  iconName: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  showDeleteAction?: boolean;
  chapterLabel: string;
  isOnline: boolean;
  quickReplies: string[];
  messages: ChatMessage[];
}

export const CHAT_THREADS: ChatThread[] = [
  {
    id: 'chat-last-promise',
    storyId: 'the-last-promise',
    storyTitle: 'The Last Promise',
    episodeLabel: 'EPISODE 4',
    episodeSubtitle: 'Episode 4',
    sceneCode: 'SCENE 6',
    sceneTitle: 'Rooftop • 11:48 PM',
    sceneNarrative:
      'Rain traces silver lines across the skyline. Elias waits beneath the old clock.',
    restoredBannerText: 'Story restored from your last saved scene',
    characterName: 'Elias Vale',
    characterShortName: 'Elias',
    characterRole: 'Estranged Cellist',
    characterInitials: 'EV',
    accentColor: '#A855F7',
    coverGradient: ['#5B21B6', '#2E1065', '#0D0B16'],
    iconName: 'heart-outline',
    lastMessage: 'Elias: Then tell me the truth...',
    timestamp: '9:42 PM',
    unreadCount: 0,
    chapterLabel: 'Episode 4 • Scene 6',
    isOnline: true,
    quickReplies: ['"I came back for you."', 'Ask for the truth'],
    messages: [
      {
        id: 'm-1',
        sender: 'character',
        senderName: 'Elias Vale',
        shortName: 'Elias',
        text: 'You actually kept the brass key after all this time. I didn’t think you would climb up here tonight.',
        timestamp: '9:40 PM',
      },
      {
        id: 'm-2',
        sender: 'user',
        text: 'I came back for you.',
        statusLabel: 'Delivered',
        timestamp: '9:41 PM',
      },
      {
        id: 'm-3',
        sender: 'character',
        senderName: 'Elias Vale',
        shortName: 'Elias',
        text: 'Then tell me the truth... if I hand you the second envelope right now, will you stay until midnight?',
        timestamp: '9:42 PM',
      },
    ],
  },
  {
    id: 'chat-moonlight-betrayal',
    storyId: 'moonlight-betrayal',
    storyTitle: 'Moonlight Betrayal',
    episodeLabel: 'EPISODE 2',
    episodeSubtitle: 'Episode 2',
    sceneCode: 'SCENE 4',
    sceneTitle: 'East Gate • 10:15 PM',
    sceneNarrative:
      'Harbor fog coils around the iron lanterns while footsteps echo near the boathouse.',
    restoredBannerText: 'Story restored from your last saved scene',
    characterName: 'Damien Thorne',
    characterShortName: 'Damien',
    characterRole: 'Nightwatch Captain',
    characterInitials: 'DT',
    accentColor: '#F43F5E',
    coverGradient: ['#6B0F2B', '#2A0826', '#101018'],
    iconName: 'moon-outline',
    lastMessage: 'Damien: Meet me by the east gate before midnight.',
    timestamp: '8:15 PM',
    unreadCount: 2,
    chapterLabel: 'Episode 2 • Silver Tide',
    isOnline: true,
    quickReplies: [
      'Prove your alibi first.',
      'Bring the lantern and follow quietly.',
    ],
    messages: [
      {
        id: 'm-30',
        sender: 'character',
        senderName: 'Damien Thorne',
        shortName: 'Damien',
        text: 'Meet me by the east gate before midnight. Lady Evelyn cannot find out we opened the vault.',
        timestamp: '8:15 PM',
      },
    ],
  },
  {
    id: 'chat-billionaire-secret',
    storyId: 'the-billionaires-secret',
    storyTitle: "The Billionaire's Secret",
    episodeLabel: 'EPISODE 6',
    episodeSubtitle: 'Episode 6',
    sceneCode: 'SCENE 3',
    sceneTitle: 'Skyline Penthouse • 9:05 PM',
    sceneNarrative:
      'City lights shimmer across the glass terrace as Adrian slides a black keycard across the marble counter.',
    restoredBannerText: 'Story restored from your last saved scene',
    characterName: 'Adrian Sterling',
    characterShortName: 'Adrian',
    characterRole: 'Tech Mogul',
    characterInitials: 'AS',
    accentColor: '#F5C451',
    coverGradient: ['#5C3408', '#2D1537', '#101018'],
    iconName: 'diamond-outline',
    lastMessage: 'You: I need more time to decide.',
    timestamp: 'Yesterday',
    unreadCount: 0,
    chapterLabel: 'Episode 6 • Penthouse Clause',
    isOnline: true,
    quickReplies: [
      'What’s waiting in the hidden wing?',
      'Only if the contract stays strictly business.',
    ],
    messages: [
      {
        id: 'm-11',
        sender: 'character',
        senderName: 'Adrian Sterling',
        shortName: 'Adrian',
        text: 'The jet leaves for Monaco in an hour. Tell me you will sign the clause.',
        timestamp: 'Yesterday',
      },
      {
        id: 'm-12',
        sender: 'user',
        text: 'I need more time to decide.',
        statusLabel: 'Delivered',
        timestamp: 'Yesterday',
      },
    ],
  },
  {
    id: 'chat-stranger-dreams',
    storyId: 'a-stranger-in-my-dreams',
    storyTitle: 'A Stranger in My Dreams',
    episodeLabel: 'EPISODE 1',
    episodeSubtitle: 'Episode 1',
    sceneCode: 'SCENE 5',
    sceneTitle: 'Platform 4 • 6:15 AM',
    sceneNarrative:
      'Morning mist rolls through the subway tunnel as the 6:15 express pulls beside the yellow line.',
    restoredBannerText: 'Story restored from your last saved scene',
    characterName: 'Kael Mercer',
    characterShortName: 'Kael',
    characterRole: 'Lucid Architect',
    characterInitials: 'KM',
    accentColor: '#38BDF8',
    coverGradient: ['#1E3A8A', '#1E1B4B', '#0B0D18'],
    iconName: 'sparkles-outline',
    lastMessage: 'Kael: You remembered the lantern bridge.',
    timestamp: 'Yesterday',
    unreadCount: 0,
    showDeleteAction: true,
    chapterLabel: 'Episode 1 • 6:15 Express',
    isOnline: false,
    quickReplies: [
      'How do you know my name?',
      'Stay until the station bell rings.',
    ],
    messages: [
      {
        id: 'm-40',
        sender: 'character',
        senderName: 'Kael Mercer',
        shortName: 'Kael',
        text: 'You remembered the lantern bridge. That means the boundary is thinning.',
        timestamp: 'Yesterday',
      },
    ],
  },
];

export function getChatByStoryId(storyId?: string, chatId?: string): ChatThread {
  if (chatId) {
    const byId = CHAT_THREADS.find((chat) => chat.id === chatId);
    if (byId) {
      return byId;
    }
  }
  if (storyId) {
    const byStory = CHAT_THREADS.find((chat) => chat.storyId === storyId);
    if (byStory) {
      return byStory;
    }
  }
  return CHAT_THREADS[0];
}
