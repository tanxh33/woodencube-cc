import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import HomePage from '../../pages/index.astro';

describe('Home page', () => {
  it('renders sheet music and post sections', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(HomePage);

    expect(html).toContain('Sheet Music');
    expect(html).toContain('Latest');
    expect(html).toContain('Posts');
    expect(html).toContain('"@type":"WebSite"');
    expect(html).toMatch(
      /<time datetime="2020-01-30"[^>]*>2020-01-30<\/time>/,
    );
  });
});
