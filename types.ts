
export type Rating = 'A' | 'B' | 'C' | null;

export interface Assessment {
  smoke: Rating;
  drink: Rating;
  lust: Rating;
  game: Rating;
  sport: Rating;
  study: Rating;
}

export interface User {
  id: string;
  name: string;
}

export interface UserData {
  selfAssessment: Assessment;
  peerAssessments: Record<string, Assessment>; // Key is the target user's ID
  isCompleted: boolean;
}

export enum Page {
  LOGIN = 'LOGIN',
  PEER_ASSESSMENT = 'PEER_ASSESSMENT',
  SELF_ASSESSMENT = 'SELF_ASSESSMENT',
  COMPLETION_STATUS = 'COMPLETION_STATUS',
  SUMMARY = 'SUMMARY'
}

export const CATEGORIES = [
  { id: 'smoke', name: '烟' },
  { id: 'drink', name: '酒' },
  { id: 'lust', name: '色' },
  { id: 'game', name: '游戏' },
  { id: 'sport', name: '运动' },
  { id: 'study', name: '学习' }
] as const;

export type CategoryId = typeof CATEGORIES[number]['id'];
