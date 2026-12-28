import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SheetTable from './SheetTable.astro';
import type { Sheet } from '../types/sheets';

describe('SheetTable', () => {
  it('renders a sheet title and arrangement link', async () => {
    const sheet: Sheet = {
      id: 'test-0001',
      title: 'Test Sheet',
      titleOther: 'テスト',
      artist: 'Test Artist',
      artistOther: '',
      arrangements: [
        {
          id: 'Keys',
          dateModified: '2026-01-01',
          pdfUrl: 'https://example.com/test.pdf',
          isLatest: true,
        },
      ],
      tags: ['Test'],
      category: 'game',
    };
    const container = await AstroContainer.create();

    const html = await container.renderToString(SheetTable, {
      props: {
        id: 'test',
        caption: 'Test Table',
        sheets: [sheet],
      },
    });

    expect(html).toContain('Test Sheet');
    expect(html).toContain('テスト');
    expect(html).toContain('Test Artist');
    expect(html).toContain('href="https://example.com/test.pdf"');
    expect(html).toMatch(
      /<time datetime="2026-01-01"[^>]*>2026-01-01<\/time>/,
    );
  });
});
