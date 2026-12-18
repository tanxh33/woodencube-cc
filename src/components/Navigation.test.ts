import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Navigation from './Navigation.astro';

describe('Navigation', () => {
  it('renders the home and sheets links', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Navigation);

    expect(html).toContain('href="/"');
    expect(html).toContain('href="/sheets/"');
    expect(html).toContain('Home');
    expect(html).toContain('Sheets');
  });
});
