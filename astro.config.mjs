import starlight from '@astrojs/starlight';
import { defineConfig } from 'astro/config';
import { GITHUB, SITE_URL } from './site.config.mjs';
import { contentSecurityPolicy } from './src/lib/csp.mjs';

export default defineConfig({
  site: SITE_URL,
  // The default drops the space between a line break and a link.
  compressHTML: true,
  integrations: [
    starlight({
      title: 'CatNet',
      description: 'Documentation for CatNet, the open source network scanner.',
      favicon: '/favicon.png',
      credits: false,
      disable404Route: true,
      customCss: ['./src/styles/tokens.css', './src/styles/docs.css'],
      components: {
        Header: './src/components/DocsHeader.astro',
        Head: './src/components/DocsHead.astro',
      },
      editLink: { baseUrl: `${GITHUB}/catnet-io.github.io/edit/main/` },
      sidebar: [
        { label: 'Start here', items: ['docs', 'docs/install', 'docs/responsible-use'] },
        { label: 'Command line', items: ['docs/cli', 'docs/output', 'docs/recipes'] },
        { label: 'Other interfaces', items: ['docs/tui', 'docs/app', 'docs/engine'] },
        { label: 'Understand CatNet', items: ['docs/how-it-works', 'docs/limitations', 'docs/security'] },
      ],
    }),
    contentSecurityPolicy(),
  ],
});
