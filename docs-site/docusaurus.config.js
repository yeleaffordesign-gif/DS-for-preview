// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const baseUrl = process.env.DOCS_BASE_URL || '/';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Design System',
  tagline: 'DTCG Design Tokens & Documentation',
  favicon: 'img/logo.svg',

  url: 'https://yeleaffordesign-gif.github.io',
  baseUrl,
  trailingSlash: false,

  organizationName: 'yeleaffordesign-gif',
  projectName: 'DS-for-preview',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Inter:wght@300;400;500&family=Noto+Serif+SC:wght@400;500&display=swap',
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      navbar: {
        title: 'Design System',
        items: [
          {
            to: '/',
            label: 'Overview',
            position: 'left',
            activeBaseRegex: '^/(DS-for-preview/?)?$',
          },
          {
            to: '/tokens/color',
            label: 'Tokens',
            position: 'left',
            activeBaseRegex: '^/(DS-for-preview/)?tokens(/.*)?$',
          },
          {
            to: '/docs/guide',
            label: 'Docs',
            position: 'left',
            activeBaseRegex: '^/(DS-for-preview/)?docs(/.*)?$',
          },
          {
            type: 'custom-search',
            position: 'right',
          },
          {
            href: 'https://github.com/yeleaffordesign-gif/DS-for-preview',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'light',
        copyright: `Built from <code>design-system/tokens/primitive/primitive.json</code> · <a href="https://github.com/yeleaffordesign-gif/DS-for-preview" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="${baseUrl}llms.txt">llms.txt</a>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: ['json', 'css'],
      },
    }),
};

export default config;
