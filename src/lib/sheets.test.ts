import { describe, expect, it } from 'vitest';
import { dpptSheets } from '../data/sheets-dppt';
import { gameSheets } from '../data/sheets-game';
import { japaneseSheets } from '../data/sheets-japanese';
import { otherSheets } from '../data/sheets-others';
import { vocaloidSheets } from '../data/sheets-vocaloid';
import { getSheets } from './sheets';

describe('getSheets', () => {
  it('returns game sheets for the game category', () => {
    expect(getSheets('game')).toBe(gameSheets);
  });

  it('returns Pokemon DPPt sheets for the dppt category', () => {
    expect(getSheets('dppt')).toBe(dpptSheets);
  });

  it('returns Japanese sheets for the Japanese category', () => {
    expect(getSheets('japanese')).toBe(japaneseSheets);
  });

  it('returns Vocaloid sheets for the Vocaloid category', () => {
    expect(getSheets('vocaloid')).toBe(vocaloidSheets);
  });

  it('returns other/uncategorised sheets for the other category', () => {
    expect(getSheets('other')).toBe(otherSheets);
  });

  it('returns all sheets by default', () => {
    expect(getSheets()).toEqual([
      ...gameSheets,
      ...dpptSheets,
      ...japaneseSheets,
      ...vocaloidSheets,
      ...otherSheets,
    ]);
  });

  it('returns a new array when no category is provided', () => {
    const combined = getSheets();

    expect(combined).not.toBe(gameSheets);
    expect(combined).not.toBe(japaneseSheets);
  });
});
