import { UserProfile } from '../types/user';

const demoUser = { id: 'demo-user', email: 'player@pixelpop.demo', user_metadata: { username: 'PixelPlayer' } };
const session = { access_token: 'static-demo-session', user: demoUser };
let profile: UserProfile = {
  id: demoUser.id, email: demoUser.email, username: 'PixelPlayer', bio: 'Exploring the PixelPop arcade.',
  level: 3, xp: 2750, xpToNextLevel: 3000, gamesPlayed: 24, totalPlayTime: 360,
  favoriteGenre: 'Arcade', joinDate: new Date('2025-06-15'), lastLogin: new Date(),
  achievements: ['first_game', 'games_10'], favorites: [3, 4],
  recentlyPlayed: [{ gameId: 3, gameName: 'NeonStrike', playedAt: new Date('2026-12-22T10:00:00Z'), duration: 5 }],
  streak: 4, lastPlayDate: '2026-12-22', friends: ['nova', 'cosmo', 'frost'], friendRequests: [],
};

export const auth = {
  async signInWithGoogle() { return { user: demoUser, session }; },
  async signUp() { return { user: demoUser, session }; },
  async signIn() { return { user: demoUser, session }; },
  async signOut() {},
  async getSession() { return session; },
  async getAccessToken() { return session.access_token; },
  async getProfile(_token: string) { return structuredClone(profile); },
  async updateProfile(next: UserProfile) { profile = structuredClone(next); return structuredClone(profile); },
  async recordGamePlay() { return null; },
  onAuthStateChange(_callback: (session: any) => void) {
    return { data: { subscription: { unsubscribe() {} } } };
  },
};
