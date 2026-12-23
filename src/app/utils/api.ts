import { games } from '../data/games';
import { achievements } from '../data/achievements';

const clone = <T>(value: T): T => structuredClone(value);
const now = () => new Date().toISOString();
const state = {
  games: clone(games), achievements: clone(achievements),
  challenges: [
    { id: 'daily-play', title: 'Jump In', description: 'Play 2 games today', xpReward: 100, requirement: 2, type: 'play_games', icon: 'PLAY' },
    { id: 'daily-review', title: 'Share Your Take', description: 'Write a game review', xpReward: 75, requirement: 1, type: 'write_review', icon: 'STAR' },
    { id: 'daily-friend', title: 'Party Up', description: 'Add a friend', xpReward: 50, requirement: 1, type: 'add_friend', icon: 'PAL' },
  ],
  leaderboard: [
    { id: 'nova', rank: 1, username: 'NovaPixel', score: 12450, games: 186, level: 13, progress: 45 },
    { id: 'arcade', rank: 2, username: 'ArcadeAce', score: 10820, games: 151, level: 11, progress: 82 },
    { id: 'cosmo', rank: 3, username: 'CosmoCat', score: 9340, games: 128, level: 10, progress: 34 },
    { id: 'demo-user', rank: 4, username: 'PixelPlayer', score: 2750, games: 24, level: 3, progress: 75 },
    { id: 'frost', rank: 5, username: 'FrostByte', score: 2180, games: 31, level: 3, progress: 18 },
  ],
  posts: [
    { id: 'post-1', user: 'NovaPixel', timestamp: '2026-12-22T10:00:00Z', content: 'Finally beat my NeonStrike personal best! What game should I try next?', likes: 12, replies: 1, likedBy: [] as string[], comments: [{ id: 'comment-1', user: 'CosmoCat', timestamp: '2026-12-22T11:00:00Z', content: 'GlobeDash is a great change of pace.' }] },
    { id: 'post-2', user: 'ArcadeAce', timestamp: '2026-12-21T08:30:00Z', content: 'Flappy Frost is perfect for a quick break.', likes: 8, replies: 0, likedBy: [] as string[], comments: [] as any[] },
  ],
  friends: [
    { id: 'nova', username: 'NovaPixel', level: 13, status: 'playing', currentGame: 'NeonStrike', hasUnreadMessages: true },
    { id: 'cosmo', username: 'CosmoCat', level: 10, status: 'online' },
    { id: 'frost', username: 'FrostByte', level: 3, status: 'offline' },
  ] as any[],
  activity: [
    { id: 'activity-1', userId: 'nova', username: 'NovaPixel', type: 'high_score', description: 'set a new NeonStrike high score', timestamp: '2026-12-22T10:00:00Z', gameId: 3, gameName: 'NeonStrike' },
    { id: 'activity-2', userId: 'cosmo', username: 'CosmoCat', type: 'achievement', description: 'unlocked Game Explorer', timestamp: '2026-12-21T14:00:00Z' },
  ] as any[],
  messages: new Map<string, any[]>([['nova', [{ id: 'message-1', senderId: 'nova', senderUsername: 'NovaPixel', content: 'Up for a game later?', timestamp: '2026-12-22T10:30:00Z' }]]]),
};

const parts = (path: string) => path.split('?')[0].split('/').filter(Boolean);

export const apiGet = async <T>(path: string, _token?: string): Promise<T> => {
  const p = parts(path); let value: unknown;
  if (path === '/games') value = state.games;
  else if (path === '/achievements') value = state.achievements;
  else if (path === '/daily-challenges') value = state.challenges;
  else if (path === '/leaderboard') value = state.leaderboard;
  else if (path === '/community-posts') value = state.posts;
  else if (path === '/friends') value = state.friends;
  else if (path === '/activity-feed') value = state.activity;
  else if (p[0] === 'friends' && p[2] === 'messages') value = state.messages.get(p[1]) ?? [];
  else throw new Error(`Unknown static data path: ${path}`);
  return clone(value as T);
};

export const apiPut = async <T>(_path: string, body: unknown, _token?: string): Promise<T> => clone(body as T);

export const apiPost = async <T>(path: string, body: any, _token?: string): Promise<T> => {
  const p = parts(path); let value: any;
  if (path === '/games/seed') value = state.games;
  else if (path === '/achievements/seed') value = state.achievements;
  else if (p[0] === 'games' && p[2] === 'reviews') {
    const game = state.games.find((item) => item.id === Number(p[1]));
    if (!game) throw new Error('Game not found.');
    game.reviews.unshift({ id: crypto.randomUUID(), userId: 'demo-user', username: 'PixelPlayer', rating: body.rating, comment: body.comment, helpful: 0, notHelpful: 0, timestamp: now() });
    game.reviewCount++; game.rating = Number(((game.rating * (game.reviewCount - 1) + body.rating) / game.reviewCount).toFixed(1)); value = game;
  } else if (path === '/community-posts') {
    value = { id: crypto.randomUUID(), user: 'PixelPlayer', timestamp: now(), content: body.content, likes: 0, replies: 0, likedBy: [], comments: [] }; state.posts.unshift(value);
  } else if (p[0] === 'community-posts' && p[2] === 'like') {
    value = state.posts.find((post) => post.id === p[1]); if (!value) throw new Error('Post not found.');
    const liked = value.likedBy.includes('demo-user'); value.likedBy = liked ? value.likedBy.filter((id: string) => id !== 'demo-user') : [...value.likedBy, 'demo-user']; value.likes += liked ? -1 : 1;
  } else if (p[0] === 'community-posts' && p[2] === 'comments') {
    value = state.posts.find((post) => post.id === p[1]); if (!value) throw new Error('Post not found.');
    value.comments.push({ id: crypto.randomUUID(), user: 'PixelPlayer', timestamp: now(), content: body.content }); value.replies = value.comments.length;
  } else if (path === '/friends') {
    if (state.friends.some((friend) => friend.username.toLowerCase() === body.username.toLowerCase())) throw new Error('That player is already in your friends list.');
    const friend = { id: crypto.randomUUID(), username: body.username, level: 1, status: 'online' }; const activity = { id: crypto.randomUUID(), userId: 'demo-user', username: 'PixelPlayer', type: 'friend_added', description: `added ${body.username} as a friend`, timestamp: now() };
    state.friends.push(friend); state.activity.unshift(activity); value = { friend, activity };
  } else if (p[0] === 'friends' && p[2] === 'messages') {
    value = { id: crypto.randomUUID(), senderId: 'demo-user', senderUsername: 'PixelPlayer', content: body.content, timestamp: now() }; state.messages.set(p[1], [...(state.messages.get(p[1]) ?? []), value]);
  } else if (path === '/chatbot') value = { reply: 'Try a quick prompt, or ask me about an easy, fast, educational, or challenging game.' };
  else if (path === '/profile/play') value = null;
  else throw new Error(`Unknown static data path: ${path}`);
  return clone(value as T);
};
