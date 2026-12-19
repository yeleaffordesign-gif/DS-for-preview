// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Design System',
  tagline: 'DTCG Design Tokens & Component Documentation',
  favicon: 'img/logo.svg',

  url: 'https://yeleaffordesign-gif.github.io',
  baseUrl: process.env.DOCS_BASE_URL || '/',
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
        logo: {
          alt: 'Design System Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            to: '/',
            label: 'Overview',
            position: 'left',
            activeBaseRegex: '^/(DS-for-preview/?)?$',
          },
          {
            to: '/readme',
            label: 'README',
            position: 'left',
          },
          {
            to: '/ai-onboarding',
            label: 'AI 指南',
            position: 'left',
          },
          {
            to: '/tokens/color',
            label: 'Color',
            position: 'left',
          },
          {
            to: '/tokens/dimension',
            label: 'Dimension',
            position: 'left',
          },
          {
            to: '/tokens/typography',
            label: 'Typography',
            position: 'left',
          },
          {
            to: '/tokens/raw-json',
            label: 'Raw JSON',
            position: 'left',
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
        copyright: `Built from <code>design-system/tokens/primitive/primitive.json</code> · <a href="https://github.com/yeleaffordesign-gif/DS-for-preview" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="${process.env.DOCS_BASE_URL || '/'}llms.txt">llms.txt</a>`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.vsDark,
        additionalLanguages: ['json', 'css'],
      },
    }),
};

export default config;
