import { GITHUB } from '../../site.config.mjs';

export const mainLinks = [
  { label: 'CLI', href: '/catnet/' },
  { label: 'Terminal UI', href: '/tui/' },
  { label: 'Desktop', href: '/app/' },
  { label: 'Go library', href: '/engine/' },
  { label: 'Docs', href: '/docs/' },
];

export const footerColumns = [
  { title: 'Products', links: [...mainLinks.slice(0, 4), { label: 'Install', href: '/install/' }] },
  {
    title: 'Learn',
    links: [
      { label: 'Get started', href: '/docs/' },
      { label: 'Command reference', href: '/docs/cli/' },
      { label: 'Recipes', href: '/docs/recipes/' },
      { label: 'Known limitations', href: '/docs/limitations/' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'GitHub', href: GITHUB },
      { label: 'Contribute', href: `${GITHUB}/.github/blob/develop/CONTRIBUTING.md` },
      { label: 'Report a vulnerability', href: '/docs/security/' },
      { label: 'Responsible use', href: '/docs/responsible-use/' },
    ],
  },
];
