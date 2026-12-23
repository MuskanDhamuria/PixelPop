
export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  requirement: number;
  type: 'play_games' | 'win_games' | 'add_friend' | 'write_review';
  icon: string;
}

const dailyChallenges: DailyChallenge[] = [
  { id: 'daily-play', title: 'Jump In', description: 'Play 2 games today', xpReward: 100, requirement: 2, type: 'play_games', icon: 'PLAY' },
  { id: 'daily-review', title: 'Share Your Take', description: 'Write a game review', xpReward: 75, requirement: 1, type: 'write_review', icon: 'STAR' },
  { id: 'daily-friend', title: 'Party Up', description: 'Add a friend', xpReward: 50, requirement: 1, type: 'add_friend', icon: 'PAL' },
];

export const fetchDailyChallenges = async () => structuredClone(dailyChallenges);
