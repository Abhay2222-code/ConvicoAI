export interface CoinPackage {
  id: string;
  coins: string;
  bonusLabel: string;
  priceLabel: string;
}

export interface LimitedTimeOffer {
  badge: string;
  title: string;
  coinsLabel: string;
  breakdownLabel: string;
  priceLabel: string;
}

export interface EarnCoinsData {
  title: string;
  progressLabel: string;
  rewardBadge: string;
  completedSegments: number;
  totalSegments: number;
  helperText: string;
}

export interface WalletData {
  balance: number;
  balanceFormatted: string;
  unitLabel: string;
  limitedOffer: LimitedTimeOffer;
  earnCoins: EarnCoinsData;
  packages: CoinPackage[];
}

export const WALLET_DATA: WalletData = {
  balance: 1240,
  balanceFormatted: '1,240',
  unitLabel: 'Convico coins',
  limitedOffer: {
    badge: "READER'S CHOICE",
    title: 'Limited-time offer',
    coinsLabel: '2,500 coins',
    breakdownLabel: '2,000 + 500 bonus coins',
    priceLabel: '$12.99',
  },
  earnCoins: {
    title: 'Watch & earn',
    progressLabel: '2 of 5 videos today',
    rewardBadge: '+20',
    completedSegments: 2,
    totalSegments: 5,
    helperText: 'Watch 3 more to unlock a 50 coin bonus',
  },
  packages: [
    {
      id: 'pack-600',
      coins: '600',
      bonusLabel: '+60 bonus',
      priceLabel: '$4.99',
    },
    {
      id: 'pack-1200',
      coins: '1,200',
      bonusLabel: '+200 bonus',
      priceLabel: '$8.99',
    },
    {
      id: 'pack-3000',
      coins: '3,000',
      bonusLabel: '+600 bonus',
      priceLabel: '$19.99',
    },
  ],
};
