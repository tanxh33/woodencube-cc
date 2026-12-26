import { describe, expect, it } from 'vitest';
import type { Sheet } from '../types/sheets';
import { dpptSheets } from './sheets-dppt';
import { gameSheets } from './sheets-game';
import { japaneseSheets } from './sheets-japanese';
import { otherSheets } from './sheets-others';
import { vocaloidSheets } from './sheets-vocaloid';

const sheets = [...gameSheets, ...dpptSheets, ...japaneseSheets, ...vocaloidSheets, ...otherSheets];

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
        expect(arrangement.dateModified).toMatch(/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/); // yyyy or yyyy-mm or yyyy-mm-dd
        expect(() => new URL(arrangement.pdfUrl)).not.toThrow();
      }
    }
  });

  it('marks at least one arrangement as latest when there is more than one', () => {
    for (const sheet of sheets) {
      if (sheet.arrangements.length <= 1) continue;

      const latest = sheet.arrangements.filter((arrangement) => arrangement.isLatest);

      expect(
        latest.length,
        `Sheet "${sheet.id}" (${sheet.title}) has multiple arrangements but no isLatest`,
      ).toBeGreaterThanOrEqual(1);
    }
  });

  it('does not mark more than one arrangement as latest', () => {
    for (const sheet of sheets) {
      const latest = sheet.arrangements.filter((arrangement) => arrangement.isLatest);
      expect(
        latest.length,
        `Sheet "${sheet.id}" (${sheet.title}) has more than one isLatest`,
      ).toBeLessThanOrEqual(1);
    }
  });

  it('uses the type contract for every sheet', () => {
    const typedSheets: Sheet[] = sheets;
    expect(typedSheets).toHaveLength(sheets.length);
  });
});
