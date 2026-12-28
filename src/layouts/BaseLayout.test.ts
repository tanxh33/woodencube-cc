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
        description: 'A test page description.',
        canonicalUrl: 'https://www.woodencube.cc/test',
      },
    });

    expect(html).toContain('<meta name="description" content="A test page description.">');
    expect(html).toContain('<link rel="canonical" href="https://www.woodencube.cc/test">');
  });

  it('renders image-free Open Graph and Twitter metadata', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: {
        pageTitle: 'Test Page',
        description: 'A test page description.',
        canonicalUrl: 'https://www.woodencube.cc/test',
        socialType: 'article',
      },
    });

    expect(html).toContain('<meta property="og:type" content="article">');
    expect(html).toContain('<meta property="og:title" content="Test Page | wooden cube">');
    expect(html).toContain(
      '<meta property="og:description" content="A test page description.">',
    );
    expect(html).toContain('<meta property="og:url" content="https://www.woodencube.cc/test">');
    expect(html).toContain('<meta property="og:site_name" content="wooden cube">');
    expect(html).toContain('<meta name="twitter:card" content="summary">');
    expect(html).toContain('<meta name="twitter:title" content="Test Page | wooden cube">');
    expect(html).toContain(
      '<meta name="twitter:description" content="A test page description.">',
    );
    expect(html).not.toContain('og:image');
    expect(html).not.toContain('twitter:image');
  });

  it('renders a robots directive when provided', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: { robots: 'noindex, nofollow' },
    });

    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
  });

  it('renders structured data as JSON-LD', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: {
        structuredData: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'wooden cube',
        },
      },
    });

    expect(html).toContain(
      '<script type="application/ld+json">{"@context":"https://schema.org","@type":"WebSite","name":"wooden cube"}</script>',
    );
  });

  it('escapes closing script tags in structured data', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout, {
      props: {
        structuredData: {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: '</script><script>alert(1)</script>',
        },
      },
    });

    expect(html).toContain('\\u003C/script>');
    expect(html).not.toContain('</script><script>alert(1)</script>');
  });

  it('uses the base title and omits the heading when no title is provided', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(BaseLayout);

    expect(html).toContain('<title>wooden cube</title>');
    expect(html).not.toContain('<h1');
    expect(html).toContain(`<meta name="description" content="wooden cube's website.`);
    expect(html).toContain('<link rel="canonical" href="https://example.com/">');
  });
});
