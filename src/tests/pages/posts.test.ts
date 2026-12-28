import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import MrtPostPage from '../../pages/posts/20200130-mrt.astro';

describe('Post pages', () => {
  it('renders the MRT Singapore post', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(MrtPostPage);

    expect(html).toContain('MRT Singapore');
    expect(html).toContain('References');
    expect(html).toContain('"@type":"Article"');
    expect(html).toContain('"datePublished":"2020-01-30"');
  });
});
