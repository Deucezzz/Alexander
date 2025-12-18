
import { User, Assessment } from './types';

export const USERS: User[] = [
  { id: '1', name: '周研' },
  { id: '2', name: '罗登虎' },
  { id: '3', name: '孟凡翔' },
  { id: '4', name: '蒋正洋' },
  { id: '5', name: '刘恩康' },
  { id: '6', name: '邹富富' },
  { id: '7', name: '朱昊' },
  { id: '8', name: '刘智国' },
  { id: '9', name: '李旭东' },
  { id: '10', name: '鲁晨辉' },
  { id: '11', name: '刘俊杰' },
];

export const EMPTY_ASSESSMENT: Assessment = {
  smoke: null,
  drink: null,
  lust: null,
  game: null,
  sport: null,
  study: null,
};
