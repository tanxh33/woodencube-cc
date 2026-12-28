import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SheetsPage from '../../pages/sheets.astro';

describe('Sheets page', () => {
  it('renders the search field and both category tables', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SheetsPage);

    expect(html).toContain("It's sheet music.");
    expect(html).toMatch(/<search[^>]*class="search-container mb-md"/);
    expect(html).toMatch(/<details[^>]*id="japanese-sheets"[^>]*open/);
    expect(html).toMatch(/<summary[^>]*><h2[^>]*>Japanese Sheets<\/h2><\/summary>/);
    expect(html).toContain('id="search"');
    expect(html).toContain('Video Game');
    expect(html).toContain('Japanese');
    expect(html).toContain('"@type":"CollectionPage"');
    expect(html).toContain('"@type":"ItemList"');
    expect(html).toContain('"@type":"SheetMusic"');
    expect(html).toContain('"numberOfItems":121');
    expect(html).toContain('"isAccessibleForFree":true');
    expect(html).toContain('"alternateName":["逆光","アド"]');
    expect(html).toContain('"keywords":"J-Pop, Rock, Anime, One Piece"');
  });
});
