import { describe, expect, it } from 'vitest';
import { gameSheets } from '../data/sheets-game';
import { japaneseSheets } from '../data/sheets-japanese';
import { getSheets } from './sheets';

describe('getSheets', () => {
  it('returns game sheets for the game category', () => {
    expect(getSheets('game')).toBe(gameSheets);
  });

  it('returns Japanese sheets for the Japanese category', () => {
    expect(getSheets('japanese')).toBe(japaneseSheets);
  });

  it('returns no sheets for the other category', () => {
    expect(getSheets('other')).toEqual([]);
  });

  it('returns all game and Japanese sheets by default', () => {
    expect(getSheets()).toEqual([...gameSheets, ...japaneseSheets]);
  });

  it('returns a new array when no category is provided', () => {
    const combined = getSheets();

    expect(combined).not.toBe(gameSheets);
    expect(combined).not.toBe(japaneseSheets);
  });
});
