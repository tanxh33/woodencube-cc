import { gameSheets } from '../data/sheets-game.ts';
import { japaneseSheets } from '../data/sheets-japanese.ts';
import { otherSheets } from '../data/sheets-others.ts';
import { vocaloidSheets } from '../data/sheets-vocaloid.ts';
import type { Sheet, SheetCategory } from '../types/sheets.ts';

export function getSheets(category?: SheetCategory): Sheet[] {
  switch (category) {
    case 'game':
      return gameSheets;
    case 'japanese':
      return japaneseSheets;
    case 'vocaloid':
      return vocaloidSheets;
    case 'other':
      return otherSheets;
    default:
      return [...gameSheets, ...japaneseSheets, ...vocaloidSheets, ...otherSheets];
  }
}
