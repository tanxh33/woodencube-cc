import { describe, expect, it } from 'vitest';
import type { Sheet } from '../types/sheets';
import { gameSheets } from './sheets-game';
import { japaneseSheets } from './sheets-japanese';

const sheets = [...gameSheets, ...japaneseSheets];

describe('sheet data', () => {
  it('has unique IDs', () => {
    const ids = sheets.map((sheet) => sheet.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has required text fields', () => {
    for (const sheet of sheets) {
      expect(sheet.id).not.toBe('');
      expect(sheet.title).not.toBe('');
      expect(sheet.artist).not.toBe('');
      expect(sheet.titleOther).toBeTypeOf('string');
      expect(sheet.artistOther).toBeTypeOf('string');
    }
  });

  it('matches each sheet category to its source collection', () => {
    for (const sheet of gameSheets) {
      expect(sheet.category).toBe('game');
    }
    for (const sheet of japaneseSheets) {
      expect(sheet.category).toBe('japanese');
    }
  });

  it('has at least one valid arrangement', () => {
    for (const sheet of sheets) {
      expect(sheet.arrangements.length).toBeGreaterThan(0);
      for (const arrangement of sheet.arrangements) {
        expect(arrangement.id).not.toBe('');
        expect(arrangement.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(() => new URL(arrangement.pdfUrl)).not.toThrow();
      }
    }
  });

  it('does not mark more than one arrangement as latest', () => {
    for (const sheet of sheets) {
      const latest = sheet.arrangements.filter(
        (arrangement) => arrangement.isLatest,
      );
      expect(latest.length).toBeLessThanOrEqual(1);
    }
  });

  it('uses the type contract for every sheet', () => {
    const typedSheets: Sheet[] = sheets;
    expect(typedSheets).toHaveLength(sheets.length);
  });
});
