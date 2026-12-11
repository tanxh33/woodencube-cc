import { gameSheets } from '../data/sheets-game.ts';
import { japaneseSheets } from '../data/sheets-japanese.ts';
import type { Sheet, SheetCategory } from '../types/sheets.ts';

export function getSheets(category?: SheetCategory): Sheet[] {
  switch (category) {
    case 'game':
      return gameSheets;
    case 'japanese':
      return japaneseSheets;
    case 'other':
      return [];
    default:
      return [...gameSheets, ...japaneseSheets];
  }
}
