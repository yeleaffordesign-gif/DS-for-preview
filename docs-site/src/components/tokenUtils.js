export const TOKEN_NOTES = {
  'color.gray.100': '卡片 / 浮层表面背景',
  'color.gray.200': '全站米白底色',
  'color.gray.300': '弱化文字 / 元信息',
  'color.gray.400': '次级正文 / 说明文字',
  'color.gray.500': '正文主色 / 标题',
  'color.grayAlpha.100': '极浅填充',
  'color.grayAlpha.200': '浅填充 / hover 底',
  'color.grayAlpha.300': '常规分隔线',
  'color.grayAlpha.400': '强调分隔线',
  'color.green.100': '品牌绿 / 链接 / 强调',
  'color.greenAlpha.100': '绿色着色面（基色 rgb(33,92,51)）',
  'color.greenAlpha.200': '绿色分隔线（基色 rgb(33,92,51)）',
  'color.greenAlpha.300': '绿色强调分隔线（基色 rgb(33,92,51)）',
  'dimension.radius.1': '进度条 / 极细标记',
  'dimension.radius.2': '常规容器',
  'dimension.radius.3': '卡片 / 图框',
  'dimension.radius.4': '大图框',
  'dimension.radius.5': '胶囊按钮 / pill',
  'dimension.layout.1': '正文最大宽容器',
  'dimension.gutter.1': '页面左右流体留白',
  'font.family.serif': '标题 / 展示衬线字体栈',
  'font.family.sans': '正文 / 界面字体栈（英文 Inter 无衬线 + 中文 Noto Serif SC 衬线混排）',
  'font.size.1': '眉标 / 小标签',
  'font.size.2': '辅助文字',
  'font.size.3': '元信息 / 页脚',
  'font.size.4': '紧凑正文',
  'font.size.5': '正文基准',
  'font.size.6': '加大正文',
  'font.size.7': '四级标题',
  'font.sizeFluid.1': '导语流体字号',
  'font.sizeFluid.2': '三级标题流体字号',
  'font.sizeFluid.3': '二级标题流体字号',
  'font.sizeFluid.4': '一级标题流体字号',
  'font.sizeFluid.5': 'Hero 展示大标题',
  'font.weight.1': 'Light',
  'font.weight.2': 'Regular',
  'font.weight.3': 'Medium',
  'font.lineHeight.1': '展示大标题',
  'font.lineHeight.2': '中标题',
  'font.lineHeight.3': '标准行高',
  'font.lineHeight.4': '正文基准',
  'font.lineHeight.5': '长文阅读',
  'font.letterSpacing.1': '展示大字收紧',
  'font.letterSpacing.2': '标题 / 加大正文',
  'font.letterSpacing.3': '默认字距',
  'font.letterSpacing.4': '略宽',
  'font.letterSpacing.5': '较宽',
  'font.letterSpacing.6': '眉标 / 小标签',
  'motion.duration.150': '快速微交互',
  'motion.duration.250': '交互默认（最常用）',
  'motion.duration.300': '慢速过渡',
  'motion.duration.800': '滚动入场展示',
  'motion.easing.standard': '站点默认缓动（等价 CSS ease）',
};

const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  '-apple-system',
]);

export function toKebab(str) {
  return String(str).replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

export function pathToCssVar(dotPath) {
  return `--ds-${dotPath.split('.').map(toKebab).join('-')}`;
}

export function formatTokenCssValue(value, type) {
  if (type === 'cubicBezier' && Array.isArray(value)) {
    return `cubic-bezier(${value.join(', ')})`;
  }
  if (type === 'fontFamily' && Array.isArray(value)) {
    return value
      .map((name) =>
        GENERIC_FAMILIES.has(name) || /^-/.test(name) ? name : `'${name}'`,
      )
      .join(', ');
  }
  return String(value);
}

export function flattenPrimitiveTokens(root) {
  const out = [];
  const routeByGroup = {
    color: '/tokens/color',
    dimension: '/tokens/dimension',
    font: '/tokens/typography',
    motion: '/tokens/motion',
  };

  function walk(node, segments) {
    for (const [key, val] of Object.entries(node)) {
      if (key.startsWith('$')) continue;
      if (val && typeof val === 'object' && '$value' in val) {
        const path = [...segments, key].join('.');
        const topGroup = segments[0];
        out.push({
          path,
          cssVar: pathToCssVar(path),
          value: formatTokenCssValue(val.$value, val.$type),
          rawValue: val.$value,
          type: val.$type,
          group: topGroup,
          route: routeByGroup[topGroup] || '/tokens/raw-json',
          note: TOKEN_NOTES[path] || '',
        });
      } else if (val && typeof val === 'object') {
        walk(val, [...segments, key]);
      }
    }
  }

  walk(root, []);
  return out;
}
