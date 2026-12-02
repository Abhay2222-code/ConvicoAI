export interface StoryCharacter {
  id: string;
  name: string;
  role: string;
  initials: string;
  accentColor: string;
  trait: string;
  storyId?: string;
}

export interface Story {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  genre: string;
  genres: string[];
  tags: string[];
  rating: string;
  viewCount: string;
  readersCount: string;
  chaptersCount: number;
  episodesCount: number;
  estimatedMinutes: number;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  isNewArrival?: boolean;
  isRecommended?: boolean;
  badge?: string;
  coverGradient: string[];
  accentColor: string;
  iconName: string;
  synopsis: string;
  hookQuote: string;
  leadCharacter: StoryCharacter;
  supportingCharacters: StoryCharacter[];
  lastChapterPlayed: number;
  currentEpisodeLabel: string;
  lastSavedLabel: string;
  progressPercent: number;
  unlockCostCoins: number;
}

export const HOME_CATEGORIES = [
  'For You',
  'New',
  'By Fans',
  'Top 50',
  'Romance',
  'Mystery',
  'Fantasy',
] as const;

export const STORY_CATEGORIES = [
  'All',
  'Romance',
  'Mystery',
  'Fantasy',
  'Billionaire',
  'Thriller',
] as const;

export const RECENT_SEARCHES = [
  { id: 'rs-1', label: 'Mystery', subtitle: 'Genre • 14 interactive stories' },
  { id: 'rs-2', label: 'Elias Vale', subtitle: 'Character • The Last Promise' },
] as const;

export const STORIES: Story[] = [
  {
    id: 'the-last-promise',
    title: 'The Last Promise',
    subtitle: 'Some promises survive even after the world forgets.',
    author: 'Mira Vale',
    genre: 'Romance',
    genres: ['Romance', 'Drama'],
    tags: ['Romance', 'Drama', 'Second Chance'],
    rating: '4.9',
    viewCount: '48.2K',
    readersCount: '48.2K',
    chaptersCount: 8,
    episodesCount: 8,
    estimatedMinutes: 18,
    isFeatured: true,
    isTrending: false,
    isNew: false,
    badge: 'CONVICO ORIGINAL',
    coverGradient: ['#5B21B6', '#2E1065', '#0D0B16'],
    accentColor: '#A855F7',
    iconName: 'heart-outline',
    synopsis:
      'Seven winters after an abrupt goodbye in Vienna, an unsigned letter arrives at your studio door at midnight. Elias promised he would only return when the truth could finally be spoken. Step back into his world of unspoken vows, hidden sacrifices, and fragile second chances—where every reply you choose reshapes what survives the dawn.',
    hookQuote: '"You kept the key, didn’t you? Even after everything I broke."',
    leadCharacter: {
      id: 'char-elias',
      name: 'Elias Vale',
      role: 'Estranged Cellist',
      initials: 'EV',
      accentColor: '#A855F7',
      trait: 'Guarded • Devoted',
      storyId: 'the-last-promise',
    },
    supportingCharacters: [
      {
        id: 'char-claire',
        name: 'Claire Bennett',
        role: 'Gallery Curator',
        initials: 'CB',
        accentColor: '#F5C451',
        trait: 'Observant • Candid',
      },
    ],
    lastChapterPlayed: 4,
    currentEpisodeLabel: 'Episode 4 - Scene 6',
    lastSavedLabel: 'Last saved today at 9:42 PM',
    progressPercent: 54,
    unlockCostCoins: 0,
  },
  {
    id: 'moonlight-betrayal',
    title: 'Moonlight Betrayal',
    subtitle: 'Under the silver tide, every ally wears a mask.',
    author: 'Arden Rowe',
    genre: 'Mystery',
    genres: ['Mystery', 'Romance'],
    tags: ['Dark Romance', 'Royal Court', 'Secret Identity'],
    rating: '4.8',
    viewCount: '37.8K',
    readersCount: '37.8K',
    chaptersCount: 12,
    episodesCount: 12,
    estimatedMinutes: 15,
    isTrending: true,
    isNew: false,
    badge: 'HOT',
    coverGradient: ['#6B0F2B', '#2A0826', '#101018'],
    accentColor: '#F43F5E',
    iconName: 'moon-outline',
    synopsis:
      'Summoned to Ravenwood Manor after the midnight disappearance of Lady Evelyn’s heirloom, you uncover a pact written in silver ink. Captain Damien Thorne claims he is protecting you—yet his alibi vanishes with the tide.',
    hookQuote: '"Trust no confession spoken before dawn, little detective."',
    leadCharacter: {
      id: 'char-damien',
      name: 'Damien Thorne',
      role: 'Nightwatch Captain',
      initials: 'DT',
      accentColor: '#F43F5E',
      trait: 'Calculating • Magnetic',
      storyId: 'moonlight-betrayal',
    },
    supportingCharacters: [
      {
        id: 'char-evelyn',
        name: 'Lady Evelyn',
        role: 'Manor Heiress',
        initials: 'LE',
        accentColor: '#C084FC',
        trait: 'Poised • Cryptic',
      },
    ],
    lastChapterPlayed: 2,
    currentEpisodeLabel: 'Episode 2 - Scene 4',
    lastSavedLabel: 'Last saved today at 8:15 PM',
    progressPercent: 25,
    unlockCostCoins: 40,
  },
  {
    id: 'the-billionaires-secret',
    title: "The Billionaire's Secret",
    subtitle: 'A penthouse contract with one unspoken clause.',
    author: 'S. Laurent',
    genre: 'Billionaire',
    genres: ['Billionaire', 'Drama'],
    tags: ['Fake Engagement', 'High Stakes', 'Drama'],
    rating: '4.9',
    viewCount: '29.4K',
    readersCount: '29.4K',
    chaptersCount: 16,
    episodesCount: 16,
    estimatedMinutes: 22,
    isTrending: true,
    isRecommended: true,
    isNew: false,
    badge: 'TOP PICK',
    coverGradient: ['#5C3408', '#2D1537', '#101018'],
    accentColor: '#F5C451',
    iconName: 'diamond-outline',
    synopsis:
      'Adrian Sterling needs a fiancée before Friday’s board takeover—and as his lead architectural designer, you know too much about the hidden wing of Sterling Tower. One week in Monaco should be purely business, until the cameras turn off.',
    hookQuote: '"Read page four again. You’ll see I never asked for your signature alone."',
    leadCharacter: {
      id: 'char-adrian',
      name: 'Adrian Sterling',
      role: 'Tech Mogul',
      initials: 'AS',
      accentColor: '#F5C451',
      trait: 'Sharp • Protective',
      storyId: 'the-billionaires-secret',
    },
    supportingCharacters: [
      {
        id: 'char-maya',
        name: 'Maya Lin',
        role: 'Chief Legal Counsel',
        initials: 'ML',
        accentColor: '#38BDF8',
        trait: 'Relentless • Loyal',
      },
    ],
    lastChapterPlayed: 6,
    currentEpisodeLabel: 'Episode 6 - Scene 3',
    lastSavedLabel: 'Last saved yesterday',
    progressPercent: 68,
    unlockCostCoins: 60,
  },
  {
    id: 'a-stranger-in-my-dreams',
    title: 'A Stranger in My Dreams',
    subtitle: 'He only exists after midnight—until the 6:15 train.',
    author: 'Cassian Grey',
    genre: 'Thriller',
    genres: ['Thriller', 'Mystery'],
    tags: ['Paranormal', 'Lucid Dreams', 'Soulmates'],
    rating: '4.7',
    viewCount: '25.7K',
    readersCount: '25.7K',
    chaptersCount: 10,
    episodesCount: 10,
    estimatedMinutes: 14,
    isTrending: true,
    isNew: true,
    isNewArrival: true,
    badge: 'NEW',
    coverGradient: ['#1E3A8A', '#1E1B4B', '#0B0D18'],
    accentColor: '#38BDF8',
    iconName: 'sparkles-outline',
    synopsis:
      'For three months, the same amber-eyed stranger has saved you from falling glass in a city of floating lanterns. Then one rainy Tuesday, he drops his umbrella across the subway platform and whispers your name.',
    hookQuote: '"Don’t wake up yet. We only have four minutes before the clock resets."',
    leadCharacter: {
      id: 'char-kael',
      name: 'Kael Mercer',
      role: 'Lucid Architect',
      initials: 'KM',
      accentColor: '#38BDF8',
      trait: 'Enigmatic • Gentle',
      storyId: 'a-stranger-in-my-dreams',
    },
    supportingCharacters: [
      {
        id: 'char-dr-nora',
        name: 'Dr. Nora Hale',
        role: 'Sleep Neurologist',
        initials: 'NH',
        accentColor: '#A855F7',
        trait: 'Analytical • Skeptical',
      },
    ],
    lastChapterPlayed: 1,
    currentEpisodeLabel: 'Episode 1 - Scene 5',
    lastSavedLabel: 'Last saved yesterday',
    progressPercent: 18,
    unlockCostCoins: 30,
  },
  {
    id: 'the-forgotten-kingdom',
    title: 'The Forgotten Kingdom',
    subtitle: 'Wake the dormant crown before the obsidian eclipse.',
    author: 'Lyra Thorne',
    genre: 'Fantasy',
    genres: ['Fantasy', 'Adventure'],
    tags: ['Epic Magic', 'Dragon Oath', 'Choices Matter'],
    rating: '4.9',
    viewCount: '42.1K',
    readersCount: '42.1K',
    chaptersCount: 14,
    episodesCount: 14,
    estimatedMinutes: 25,
    isTrending: true,
    isNew: true,
    isNewArrival: true,
    isRecommended: true,
    badge: 'NEW',
    coverGradient: ['#065F46', '#1E1B4B', '#0D0F18'],
    accentColor: '#10B981',
    iconName: 'shield-outline',
    synopsis:
      'Buried beneath the Ashfall Peaks lies Eldoria, a realm erased from every map for five centuries. Armed only with a cracked star-compass and Commander Rowan’s reluctant allegiance, your choices decide which dynasty rises.',
    hookQuote: '"The gates only open for blood—or for someone brave enough to rewrite the oath."',
    leadCharacter: {
      id: 'char-rowan',
      name: 'Rowan Ashford',
      role: 'Exiled Paladin',
      initials: 'RA',
      accentColor: '#10B981',
      trait: 'Honorable • Fierce',
      storyId: 'the-forgotten-kingdom',
    },
    supportingCharacters: [
      {
        id: 'char-lyra',
        name: 'Lyra Starweaver',
        role: 'Oracle Apprentice',
        initials: 'LS',
        accentColor: '#F5C451',
        trait: 'Witty • Fearless',
      },
    ],
    lastChapterPlayed: 5,
    currentEpisodeLabel: 'Episode 5 - Scene 2',
    lastSavedLabel: 'Last saved 2 days ago',
    progressPercent: 45,
    unlockCostCoins: 50,
  },
  {
    id: 'velvet-alibi',
    title: 'Velvet Alibi',
    subtitle: 'One midnight gala. Twelve suspects. Zero clean hands.',
    author: 'Elena Vance',
    genre: 'Mystery',
    genres: ['Mystery', 'Drama'],
    tags: ['Whodunit', 'High Society', 'Suspense'],
    rating: '4.8',
    viewCount: '19.3K',
    readersCount: '19.3K',
    chaptersCount: 9,
    episodesCount: 9,
    estimatedMinutes: 16,
    isTrending: false,
    isNew: true,
    isNewArrival: true,
    isRecommended: true,
    badge: 'NEW',
    coverGradient: ['#4A1D96', '#3B0764', '#0C0A14'],
    accentColor: '#C084FC',
    iconName: 'wine-outline',
    synopsis:
      'When the lights go out at the Aurelia Foundation charity ball, the priceless sapphire brooch vanishes—and the only witness insists you handed her the velvet case.',
    hookQuote: '"Smile for the flashbulbs, darling. Everyone here has an alibi to protect."',
    leadCharacter: {
      id: 'char-soren',
      name: 'Soren Locke',
      role: 'Art Restorer',
      initials: 'SL',
      accentColor: '#C084FC',
      trait: 'Witty • Elusive',
      storyId: 'velvet-alibi',
    },
    supportingCharacters: [],
    lastChapterPlayed: 1,
    currentEpisodeLabel: 'Episode 1 - Scene 2',
    lastSavedLabel: 'New story',
    progressPercent: 10,
    unlockCostCoins: 30,
  },
];

export const FEATURED_STORY: Story = STORIES[0];

export const CHARACTERS_TO_MEET: StoryCharacter[] = STORIES.map(
  (story) => story.leadCharacter,
);

export function getStoryById(storyId?: string): Story {
  if (!storyId) {
    return FEATURED_STORY;
  }
  return STORIES.find((story) => story.id === storyId) ?? FEATURED_STORY;
}
