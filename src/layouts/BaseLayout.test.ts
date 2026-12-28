import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import BaseLayout from './BaseLayout.astro';

describe('BaseLayout', () => {
  it('renders a page title in the document title and heading', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: { pageTitle: 'Test Page' },
    });

    expect(html).toContain('<title>Test Page | wooden cube</title>');
    expect(html).toMatch(/<h1[^>]*>Test Page<\/h1>/);
  });

  it('renders a page-specific description and canonical URL', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: {
        metaDescription: 'A test page description.',
        canonicalUrl: 'https://www.woodencube.cc/test',
      },
    });

    expect(html).toContain('<meta name="description" content="A test page description.">');
    expect(html).toContain('<link rel="canonical" href="https://www.woodencube.cc/test">');
  });

  it('uses the base title and omits the heading when no title is provided', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout);

    expect(html).toContain('<title>wooden cube</title>');
    expect(html).not.toContain('<h1');
    expect(html).toContain(`<meta name="description" content="woodencube's website.`);
    expect(html).toContain('<link rel="canonical" href="https://example.com/">');
  });
});
