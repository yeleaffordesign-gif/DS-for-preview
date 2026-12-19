import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.resolve(
  rootDir,
  '../design-system/tokens/primitive/primitive.json',
);
const outputPath = path.resolve(rootDir, 'src/css/primitive-tokens.css');

const raw = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));

const GENERIC_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  '-apple-system',
]);

function toKebab(str) {
  return String(str).replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function formatCssValue(value, type) {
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

function flatten(node, prefix = [], out = []) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (value && typeof value === 'object' && '$value' in value) {
      const varName = `--ds-${[...prefix, key].map(toKebab).join('-')}`;
      out.push({varName, value: formatCssValue(value.$value, value.$type)});
    } else if (value && typeof value === 'object') {
      flatten(value, [...prefix, key], out);
    }
  }
  return out;
}

const tokens = flatten(raw);
const lines = [
  '/* Auto-generated from ../design-system/tokens/primitive/primitive.json */',
  '/* Do not edit manually — run `npm run sync:tokens` inside docs-site/. */',
  ':root {',
  ...tokens.map(({varName, value}) => `  ${varName}: ${value};`),
  '}',
  '',
  '/* Accessibility: automatically reduce motion durations when requested by OS */',
  '@media (prefers-reduced-motion: reduce) {',
  '  :root {',
  ...tokens
    .filter(({varName}) => varName.startsWith('--ds-motion-duration-'))
    .map(({varName}) => `    ${varName}: 0.01ms;`),
  '  }',
  '}',
  '',
];

fs.writeFileSync(outputPath, lines.join('\n'), 'utf8');
console.log(
  `[sync:tokens] Wrote ${tokens.length} CSS custom properties to src/css/primitive-tokens.css`,
);
