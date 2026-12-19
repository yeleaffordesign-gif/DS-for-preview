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
            type: 'docSidebar',
            sidebarId: 'dsSidebar',
            position: 'left',
            label: 'Overview',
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
        links: [
          {
            title: 'Primitive Tokens',
            items: [
              {label: 'Overview', to: '/'},
              {label: 'README 使用说明', to: '/readme'},
              {label: 'Color', to: '/tokens/color'},
              {label: 'Dimension', to: '/tokens/dimension'},
              {label: 'Typography', to: '/tokens/typography'},
            ],
          },
          {
            title: 'AI & Source of Truth',
            items: [
              {label: 'AI Onboarding 指南', to: '/ai-onboarding'},
              {label: 'llms.txt 机器摘要', to: 'pathname:///llms.txt'},
              {label: 'Raw primitive.json', to: '/tokens/raw-json'},
              {
                label: 'GitHub Repository',
                href: 'https://github.com/yeleaffordesign-gif/DS-for-preview',
              },
            ],
          },
        ],
        copyright: `Design System Preview · 实时读取 design-system/tokens/primitive/primitive.json`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['json', 'css'],
      },
    }),
};

export default config;
