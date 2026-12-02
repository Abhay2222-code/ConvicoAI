export const COLORS = {
  // Core dark & black surfaces
  background: '#07070B',
  surface: '#101018',
  surfaceElevated: '#171724',
  surfaceCard: '#13131E',
  surfaceGlass: 'rgba(255, 255, 255, 0.06)',
  surfaceGlassStrong: 'rgba(255, 255, 255, 0.10)',
  overlayDark: 'rgba(7, 7, 11, 0.72)',

  // Borders & dividers
  border: 'rgba(255, 255, 255, 0.08)',
  borderStrong: 'rgba(157, 92, 255, 0.35)',
  borderGold: 'rgba(245, 196, 81, 0.40)',

  // Purple brand & gradients
  purplePrimary: '#8B5CF6',
  purpleBright: '#A855F7',
  purpleDeep: '#4C1D95',
  purpleDark: '#2E1065',
  purpleGlow: 'rgba(139, 92, 246, 0.25)',

  // Gold accents (coins, VIP, badges)
  gold: '#F5C451',
  goldLight: '#FDE68A',
  goldDark: '#D97706',
  goldMuted: 'rgba(245, 196, 81, 0.16)',

  // Semantic accents
  rose: '#F43F5E',
  emerald: '#10B981',
  cyan: '#38BDF8',

  // Text hierarchy
  textPrimary: '#F8FAFC',
  textSecondary: '#B4B7C9',
  textMuted: '#787C94',
  textInverse: '#09090F',
} as const;

export const GRADIENTS: Record<
  | 'primaryButton'
  | 'heroCard'
  | 'headerGlow'
  | 'goldPill'
  | 'cardShimmer'
  | 'crimsonRomance'
  | 'midnightMystery'
  | 'royalGold'
  | 'emeraldFantasy',
  string[]
> = {
  primaryButton: ['#9333EA', '#6D28D9'],
  heroCard: ['#2E1065', '#1B0E3B', '#0E0B1A'],
  headerGlow: ['#1E1138', '#0D0B14', '#07070B'],
  goldPill: ['#FDE68A', '#F5C451', '#D97706'],
  cardShimmer: ['rgba(168, 85, 247, 0.22)', 'rgba(16, 16, 24, 0.92)'],
  crimsonRomance: ['#4C0519', '#2A0826', '#101018'],
  midnightMystery: ['#1E1B4B', '#172554', '#0B0D18'],
  royalGold: ['#422006', '#2D1537', '#101018'],
  emeraldFantasy: ['#064E3B', '#1E1B4B', '#0D0F18'],
};

export const SPACING = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const RADII = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  display: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800' as const,
    letterSpacing: -0.5,
  },
  h1: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
  },
  h2: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700' as const,
    letterSpacing: -0.2,
  },
  h3: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  bodyStrong: {
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500' as const,
  },
  micro: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '600' as const,
    letterSpacing: 0.4,
  },
} as const;

export const SHADOWS = {
  purpleGlow: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
} as const;
