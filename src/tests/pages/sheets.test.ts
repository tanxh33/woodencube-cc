import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import SheetsPage from '../../pages/sheets.astro';

describe('Sheets page', () => {
  it('renders the search field and both category tables', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SheetsPage);

    expect(html).toContain("It's sheet music.");
    expect(html).toContain('id="search"');
    expect(html).toContain('Video Game');
    expect(html).toContain('Japanese');
  });
});
