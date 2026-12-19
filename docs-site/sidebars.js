/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tokensSidebar: [
    {
      type: 'category',
      label: 'Primitive',
      collapsed: false,
      items: [
        'tokens/color',
        'tokens/dimension',
        'tokens/typography',
        'tokens/motion',
        'tokens/raw-json',
      ],
    },
  ],
  docsSidebar: [
    {
      type: 'category',
      label: 'Documentation',
      collapsed: false,
      items: ['docs/guide', 'docs/layout-guidelines', 'docs/ai-guide'],
    },
  ],
};

export default sidebars;
