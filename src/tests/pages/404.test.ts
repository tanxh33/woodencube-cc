import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import NotFoundPage from '../../pages/404.astro';

describe('404 page', () => {
  it('renders the not-found message', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(NotFoundPage);

    expect(html).toContain('404: Page not found');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
  });
});
