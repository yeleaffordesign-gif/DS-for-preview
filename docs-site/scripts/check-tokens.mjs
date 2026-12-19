import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const primitivePath = path.resolve(
  rootDir,
  '../design-system/tokens/primitive/primitive.json',
);
const semanticPath = path.resolve(
  rootDir,
  '../design-system/tokens/semantic/semantic.json',
);
const generatedCssPath = path.resolve(rootDir, 'src/css/primitive-tokens.css');

const ALLOWED_TYPES = new Set([
  'color',
  'dimension',
  'fontFamily',
  'fontWeight',
  'number',
  'duration',
  'cubicBezier',
]);

const errors = [];
let leafCount = 0;

function readJson(filePath, label) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    errors.push(`[${label}] Invalid JSON: ${err.message}`);
    return null;
  }
}

function validateNode(node, trail = []) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const dotPath = [...trail, key].join('.');

    if (key.includes('-')) {
      errors.push(`[${dotPath}] Flat hyphenated key "${key}" is forbidden; use nested DTCG groups.`);
    }

    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      errors.push(`[${dotPath}] Expected token or group object.`);
      continue;
    }

    if ('$value' in value) {
      leafCount += 1;
      const keys = Object.keys(value);
      for (const k of keys) {
        if (k !== '$value' && k !== '$type' && k !== '$description') {
          errors.push(`[${dotPath}] Unexpected metadata key "${k}" inside token leaf.`);
        }
      }
      if (!('$type' in value)) {
        errors.push(`[${dotPath}] Missing required "$type".`);
        continue;
      }
      if (!ALLOWED_TYPES.has(value.$type)) {
        errors.push(`[${dotPath}] Unsupported "$type": "${value.$type}".`);
      }

      const v = value.$value;
      if (value.$type === 'cubicBezier') {
        if (!Array.isArray(v) || v.length !== 4 || !v.every((n) => typeof n === 'number')) {
          errors.push(`[${dotPath}] cubicBezier "$value" must be a 4-number array.`);
        }
      } else if (value.$type === 'fontFamily') {
        if (!Array.isArray(v) || v.length === 0 || !v.every((s) => typeof s === 'string' && s.trim())) {
          errors.push(`[${dotPath}] fontFamily "$value" must be a non-empty string array.`);
        }
      } else if (value.$type === 'duration') {
        if (typeof v !== 'string' || !/^\d+(\.\d+)?(ms|s)$/.test(v)) {
          errors.push(`[${dotPath}] duration "$value" must be a valid ms/s string (got "${v}").`);
        }
      } else if (value.$type === 'fontWeight' || value.$type === 'number') {
        if (typeof v !== 'number' || Number.isNaN(v)) {
          errors.push(`[${dotPath}] ${value.$type} "$value" must be a number.`);
        }
      } else if (v === '' || v === null || v === undefined) {
        errors.push(`[${dotPath}] "$value" cannot be empty.`);
      }
    } else {
      validateNode(value, [...trail, key]);
    }
  }
}

const primitive = readJson(primitivePath, 'primitive.json');
const semantic = readJson(semanticPath, 'semantic.json');

if (primitive) {
  validateNode(primitive);
}

if (semantic && typeof semantic !== 'object') {
  errors.push('[semantic.json] Root must be a JSON object.');
}

if (fs.existsSync(generatedCssPath)) {
  const css = fs.readFileSync(generatedCssPath, 'utf8');
  const varMatches = css.match(/^\s*--ds-[a-z0-9-]+:/gm) || [];
  // Count only :root declarations (excluding prefers-reduced-motion overrides)
  const rootSection = css.split('@media (prefers-reduced-motion: reduce)')[0] || '';
  const rootVarCount = (rootSection.match(/^\s*--ds-[a-z0-9-]+:/gm) || []).length;
  if (rootVarCount !== leafCount) {
    errors.push(
      `[primitive-tokens.css] Expected ${leafCount} --ds-* variables in :root, found ${rootVarCount}. Run npm run sync:tokens.`,
    );
  }
  if (!css.includes('prefers-reduced-motion: reduce')) {
    errors.push('[primitive-tokens.css] Missing prefers-reduced-motion accessibility override.');
  }
  if (varMatches.length === 0) {
    errors.push('[primitive-tokens.css] No CSS custom properties found.');
  }
} else {
  errors.push('[primitive-tokens.css] Missing generated CSS file. Run npm run sync:tokens.');
}

if (errors.length > 0) {
  console.error(`[check:tokens] FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `[check:tokens] PASS — validated ${leafCount} DTCG primitive tokens, semantic.json, and primitive-tokens.css.`,
);
