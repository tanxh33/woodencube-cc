import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Icons from './Icons.astro';

describe('Icons', () => {
  it('renders the table sort symbols', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Icons);

    expect(html).toContain('icon-arrow-up-down');
    expect(html).toContain('icon-arrow-up-a-z');
    expect(html).toContain('icon-arrow-down-z-a');
  });
});
