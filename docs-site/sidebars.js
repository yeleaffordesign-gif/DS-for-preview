/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  dsSidebar: [
    'intro',
    'readme',
    'ai-onboarding',
    {
      type: 'category',
      label: 'Primitive Tokens',
      collapsed: false,
      items: [
        'tokens/color',
        'tokens/dimension',
        'tokens/typography',
        'tokens/raw-json',
      ],
    },
  ],
};

export default sidebars;
