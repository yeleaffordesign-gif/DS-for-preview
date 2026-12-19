import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import primitiveTokens from '../../../design-system/tokens/primitive/primitive.json';
import styles from './TokenPreview.module.css';

const NOTES = {
  'color.gray.100': '卡片 / 浮层表面背景',
  'color.gray.200': '全站米白底色',
  'color.gray.300': '弱化文字 / 元信息',
  'color.gray.400': '次级正文 / 说明文字',
  'color.gray.500': '正文主色 / 标题',
  'color.green.100': '品牌绿 / 链接 / 强调',
  'dimension.radius.1': '进度条 / 极细标记',
  'dimension.radius.2': '常规容器',
  'dimension.radius.3': '卡片 / 图框',
  'dimension.radius.4': '大图框',
  'dimension.radius.5': '胶囊按钮 / pill',
  'dimension.layout.1': '正文最大宽容器',
  'font.size.1': '眉标 / 小标签',
  'font.size.2': '辅助文字',
  'font.size.3': '元信息 / 页脚',
  'font.size.4': '紧凑正文',
  'font.size.5': '正文基准',
  'font.size.6': '加大正文',
  'font.size.7': '四级标题',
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
};

function countLeaves(node) {
  if (!node || typeof node !== 'object') return 0;
  if ('$value' in node) return 1;
  return Object.entries(node)
    .filter(([k]) => !k.startsWith('$'))
    .reduce((acc, [, v]) => acc + countLeaves(v), 0);
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function relLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relLuminance(hex1);
  const l2 = relLuminance(hex2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function useCopyToast() {
  const [copied, setCopied] = useState('');
  const copy = (text) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(text);
    setTimeout(() => {
      setCopied((curr) => (curr === text ? '' : curr));
    }, 1500);
  };
  return {copied, copy};
}

export function HeroActions() {
  return (
    <div className={styles.heroActions}>
      <Link className={styles.btnPrimary} to="/tokens/color">
        浏览 Primitive Tokens →
      </Link>
      <Link className={styles.btnOutline} to="/readme">
        README 契约
      </Link>
      <Link className={styles.btnOutline} to="/ai-onboarding">
        AI 接入指南
      </Link>
    </div>
  );
}

export function TokenSummaryCards() {
  const colorCount = countLeaves(primitiveTokens.color);
  const dimensionCount = countLeaves(primitiveTokens.dimension);
  const fontCount = countLeaves(primitiveTokens.font);
  const totalCount = colorCount + dimensionCount + fontCount;

  return (
    <div className={styles.kpiGrid}>
      <Link className={styles.kpiCard} to="/tokens/color">
        <div className={styles.kpiTop}>
          <span className={styles.kpiLabel}>Color 颜色</span>
          <span className={styles.kpiArrow}>→</span>
        </div>
        <div className={styles.kpiValue}>{colorCount}</div>
        <div className={styles.kpiMeta}>gray · green · WCAG 对比度</div>
      </Link>
      <Link className={styles.kpiCard} to="/tokens/dimension">
        <div className={styles.kpiTop}>
          <span className={styles.kpiLabel}>Dimension 尺寸</span>
          <span className={styles.kpiArrow}>→</span>
        </div>
        <div className={styles.kpiValue}>{dimensionCount}</div>
        <div className={styles.kpiMeta}>space · radius · layout</div>
      </Link>
      <Link className={styles.kpiCard} to="/tokens/typography">
        <div className={styles.kpiTop}>
          <span className={styles.kpiLabel}>Typography 字体</span>
          <span className={styles.kpiArrow}>→</span>
        </div>
        <div className={styles.kpiValue}>{fontCount}</div>
        <div className={styles.kpiMeta}>size · weight · leading · tracking</div>
      </Link>
      <Link className={styles.kpiCard} to="/tokens/raw-json">
        <div className={styles.kpiTop}>
          <span className={styles.kpiLabel}>Primitive 总计</span>
          <span className={styles.kpiArrow}>→</span>
        </div>
        <div className={styles.kpiValue}>{totalCount}</div>
        <div className={styles.kpiMeta}>查看 primitive.json 原文</div>
      </Link>
    </div>
  );
}

export function EditorialSpecimen() {
  const [xray, setXray] = useState(false);
  const c = primitiveTokens.color;
  const d = primitiveTokens.dimension;
  const f = primitiveTokens.font;

  return (
    <div className={styles.specimenWrap}>
      <div className={styles.specimenBar}>
        <div className={styles.segmented} role="tablist" aria-label="Specimen view mode">
          <button
            type="button"
            role="tab"
            aria-selected={!xray}
            className={!xray ? styles.segTabActive : styles.segTab}
            onClick={() => setXray(false)}>
            Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={xray}
            className={xray ? styles.segTabActive : styles.segTab}
            onClick={() => setXray(true)}>
            Token X-Ray
          </button>
        </div>
        <span className={styles.specimenNote}>
          Powered by --ds-* primitive tokens
        </span>
      </div>

      <div className={styles.specimenFrame}>
        <div
          className={styles.specimenCanvas}
          style={{background: c.gray['200'].$value}}>
          {xray && (
            <div className={styles.xrayTag}>
              canvas: color.gray.200 ({c.gray['200'].$value}) · pad: dimension.space.6 ({d.space['6'].$value})
            </div>
          )}

          <article
            className={styles.specimenCard}
            style={{
              background: c.gray['100'].$value,
              borderRadius: d.radius['3'].$value,
              padding: d.space['5'].$value,
            }}>
            {xray && (
              <div className={styles.xrayTag}>
                surface: color.gray.100 ({c.gray['100'].$value}) · radius: dimension.radius.3 ({d.radius['3'].$value})
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: d.space['3'].$value,
                marginBottom: d.space['3'].$value,
                flexWrap: 'wrap',
              }}>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: f.size['1'].$value,
                  fontWeight: f.weight['3'].$value,
                  letterSpacing: f.letterSpacing['6'].$value,
                  textTransform: 'uppercase',
                  color: c.gray['100'].$value,
                  background: c.green['100'].$value,
                  borderRadius: d.radius['5'].$value,
                  padding: `${d.space['1'].$value} ${d.space['3'].$value}`,
                }}>
                DESIGN TOKENS · ISSUE 01
              </span>
              <span
                style={{
                  fontSize: f.size['3'].$value,
                  color: c.gray['300'].$value,
                }}>
                2026 · Editorial System
              </span>
            </div>

            {xray && (
              <div className={styles.xrayRow}>
                <span className={styles.xrayTag}>
                  badge: color.green.100 · radius.5 (100px) · font.size.1 (11px) · letterSpacing.6 (0.12em)
                </span>
                <span className={styles.xrayTag}>
                  meta: color.gray.300 · font.size.3 (13px)
                </span>
              </div>
            )}

            <h3
              style={{
                margin: `0 0 ${d.space['2'].$value} 0`,
                color: c.gray['500'].$value,
                fontSize: f.size['7'].$value,
                fontWeight: f.weight['3'].$value,
                lineHeight: f.lineHeight['2'].$value,
                letterSpacing: f.letterSpacing['2'].$value,
              }}>
              从原子字面值到人机共读的设计契约
            </h3>

            {xray && (
              <div className={styles.xrayTag}>
                title: color.gray.500 ({c.gray['500'].$value}) · font.size.7 (20px) · weight.3 (500) · lineHeight.2 (1.35)
              </div>
            )}

            <p
              style={{
                margin: `0 0 ${d.space['4'].$value} 0`,
                color: c.gray['400'].$value,
                fontSize: f.size['5'].$value,
                fontWeight: f.weight['2'].$value,
                lineHeight: f.lineHeight['4'].$value,
              }}>
              米白纸底、克制的暖灰字阶与森林绿强调色共同构成高可读性的编辑刊物体验。每个数值都源于 DTCG JSON 真源，供设计师、工程师与 AI Agent 共同消费。
            </p>

            {xray && (
              <div className={styles.xrayTag}>
                body: color.gray.400 ({c.gray['400'].$value}) · font.size.5 (15px) · weight.2 (400) · lineHeight.4 (1.7)
              </div>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: d.space['3'].$value,
                paddingTop: d.space['3'].$value,
                borderTop: '1px solid rgba(26, 26, 26, 0.08)',
                flexWrap: 'wrap',
              }}>
              <span
                style={{
                  fontSize: f.size['2'].$value,
                  color: c.gray['300'].$value,
                }}>
                42 Primitive Tokens · W3C DTCG
              </span>
              <Link
                to="/tokens/color"
                style={{
                  fontSize: f.size['4'].$value,
                  fontWeight: f.weight['3'].$value,
                  color: c.green['100'].$value,
                  textDecoration: 'none',
                }}>
                浏览色板与对比度 →
              </Link>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

export function ColorPaletteSection() {
  const [query, setQuery] = useState('');
  const {copied, copy} = useCopyToast();
  const q = query.trim().toLowerCase();

  return (
    <div>
      <div className={styles.searchBar}>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="筛选色名、路径或 hex 值…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {Object.entries(primitiveTokens.color).map(([hue, steps]) => {
        const entries = Object.entries(steps).filter(([step, obj]) => {
          const path = `color.${hue}.${step}`;
          return (
            !q ||
            path.includes(q) ||
            obj.$value.toLowerCase().includes(q) ||
            (NOTES[path] || '').toLowerCase().includes(q)
          );
        });
        if (!entries.length) return null;

        return (
          <div key={hue}>
            <div className={styles.groupHeading}>
              <span>{hue}</span>
              <span className={styles.groupPath}>color.{hue}.*</span>
            </div>
            <div className={styles.swatchGrid}>
              {entries.map(([step, obj]) => {
                const path = `color.${hue}.${step}`;
                const cssVar = `--color-${hue}-${step}`;
                const hex = obj.$value;
                const ratioWhite = contrastRatio(hex, '#ffffff').toFixed(2);
                const textColor = relLuminance(hex) > 0.45 ? '#1a1a1a' : '#ffffff';

                return (
                  <div key={path} className={styles.swatchCard}>
                    <button
                      type="button"
                      className={styles.swatchPreview}
                      style={{background: hex, color: textColor}}
                      onClick={() => copy(hex)}
                      title={`点击复制 ${hex}`}>
                      <span>{hex}</span>
                      <span style={{opacity: 0.85}}>vs #fff {ratioWhite}:1</span>
                    </button>
                    <div className={styles.swatchBody}>
                      <div className={styles.swatchRow}>
                        <button
                          type="button"
                          className={styles.tokenBtn}
                          onClick={() => copy(path)}>
                          {path}
                        </button>
                        <button
                          type="button"
                          className={styles.copyChip}
                          onClick={() => copy(`var(${cssVar})`)}>
                          复制 var
                        </button>
                      </div>
                      {NOTES[path] && (
                        <div className={styles.tokenMeta}>{NOTES[path]}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </div>
  );
}

export function ContrastMatrix() {
  const fgs = [
    {path: 'color.gray.500', hex: primitiveTokens.color.gray['500'].$value},
    {path: 'color.gray.400', hex: primitiveTokens.color.gray['400'].$value},
    {path: 'color.gray.300', hex: primitiveTokens.color.gray['300'].$value},
    {path: 'color.green.100', hex: primitiveTokens.color.green['100'].$value},
  ];
  const bgs = [
    {path: 'color.gray.100', hex: primitiveTokens.color.gray['100'].$value},
    {path: 'color.gray.200', hex: primitiveTokens.color.gray['200'].$value},
  ];

  return (
    <div className={styles.contrastTableWrap}>
      <table className={styles.contrastTable}>
        <thead>
          <tr>
            <th>前景色</th>
            {bgs.map((bg) => (
              <th key={bg.path}>
                背景 {bg.path} ({bg.hex})
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fgs.map((fg) => (
            <tr key={fg.path}>
              <td>
                <span className={styles.colorDot} style={{background: fg.hex}} />
                <code>{fg.path}</code>{' '}
                <span className={styles.tokenMeta}>{fg.hex}</span>
              </td>
              {bgs.map((bg) => {
                const ratio = contrastRatio(fg.hex, bg.hex);
                const level =
                  ratio >= 7
                    ? 'AAA'
                    : ratio >= 4.5
                      ? 'AA'
                      : ratio >= 3
                        ? 'AA Large'
                        : 'Fail';
                return (
                  <td key={bg.path}>
                    <span
                      className={styles.samplePill}
                      style={{background: bg.hex, color: fg.hex}}>
                      Aa 示例
                    </span>
                    <code style={{marginRight: '0.4rem'}}>{ratio.toFixed(2)}:1</code>
                    <span className={ratio >= 4.5 ? styles.badgePass : styles.badgeWarn}>
                      {level}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SpaceScaleSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.listCard}>
        {Object.entries(primitiveTokens.dimension.space).map(([step, obj]) => {
          const path = `dimension.space.${step}`;
          const px = parseInt(obj.$value, 10);
          return (
            <div key={path} className={styles.listRow}>
              <div className={styles.listPath}>
                <button type="button" className={styles.tokenBtn} onClick={() => copy(path)}>
                  {path}
                </button>
              </div>
              <div className={styles.listVal}>{obj.$value}</div>
              <div className={styles.spaceBarWrap}>
                <div className={styles.spaceBar} style={{width: `${px}px`}} />
              </div>
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function RadiusGridSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.radiusGrid}>
        {Object.entries(primitiveTokens.dimension.radius).map(([step, obj]) => {
          const path = `dimension.radius.${step}`;
          return (
            <div key={path} className={styles.radiusCard}>
              <div className={styles.radiusSample} style={{borderRadius: obj.$value}} />
              <button type="button" className={styles.tokenBtn} onClick={() => copy(path)}>
                {path}
              </button>
              <div className={styles.tokenMeta}>
                <code>{obj.$value}</code> · {NOTES[path]}
              </div>
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function LayoutWidthSection() {
  const {copied, copy} = useCopyToast();
  const val = primitiveTokens.dimension.layout['1'].$value;
  return (
    <>
      <div className={styles.layoutCard}>
        <div className={styles.swatchRow}>
          <button
            type="button"
            className={styles.tokenBtn}
            onClick={() => copy('dimension.layout.1')}>
            dimension.layout.1
          </button>
          <span className={styles.tokenMeta}>
            <code>{val}</code> · {NOTES['dimension.layout.1']}
          </span>
        </div>
        <div className={styles.layoutTrack}>
          <div className={styles.layoutFill}>max-width: {val}</div>
        </div>
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function TypographyPlayground() {
  const [size, setSize] = useState(primitiveTokens.font.size['5'].$value);
  const [weight, setWeight] = useState(String(primitiveTokens.font.weight['2'].$value));
  const [lineHeight, setLineHeight] = useState(
    String(primitiveTokens.font.lineHeight['4'].$value),
  );
  const [letterSpacing, setLetterSpacing] = useState(
    primitiveTokens.font.letterSpacing['3'].$value,
  );

  return (
    <div className={styles.playgroundCard}>
      <div className={styles.playgroundControls}>
        <label className={styles.controlLabel}>
          font.size
          <select
            className={styles.controlSelect}
            value={size}
            onChange={(e) => setSize(e.target.value)}>
            {Object.entries(primitiveTokens.font.size).map(([k, v]) => (
              <option key={k} value={v.$value}>
                font.size.{k} ({v.$value})
              </option>
            ))}
          </select>
        </label>
        <label className={styles.controlLabel}>
          font.weight
          <select
            className={styles.controlSelect}
            value={weight}
            onChange={(e) => setWeight(e.target.value)}>
            {Object.entries(primitiveTokens.font.weight).map(([k, v]) => (
              <option key={k} value={String(v.$value)}>
                font.weight.{k} ({v.$value})
              </option>
            ))}
          </select>
        </label>
        <label className={styles.controlLabel}>
          font.lineHeight
          <select
            className={styles.controlSelect}
            value={lineHeight}
            onChange={(e) => setLineHeight(e.target.value)}>
            {Object.entries(primitiveTokens.font.lineHeight).map(([k, v]) => (
              <option key={k} value={String(v.$value)}>
                font.lineHeight.{k} ({v.$value})
              </option>
            ))}
          </select>
        </label>
        <label className={styles.controlLabel}>
          font.letterSpacing
          <select
            className={styles.controlSelect}
            value={letterSpacing}
            onChange={(e) => setLetterSpacing(e.target.value)}>
            {Object.entries(primitiveTokens.font.letterSpacing).map(([k, v]) => (
              <option key={k} value={v.$value}>
                font.letterSpacing.{k} ({v.$value})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        className={styles.playgroundStage}
        style={{
          fontSize: size,
          fontWeight: Number(weight),
          lineHeight: Number(lineHeight),
          letterSpacing: letterSpacing === '0' ? '0em' : letterSpacing,
        }}
        contentEditable
        suppressContentEditableWarning>
        设计系统让克制的排版与色彩成为可复用的工程契约 — Design tokens bridge craft and code.
      </div>
      <div className={styles.playgroundHint}>
        当前组合：<code>{size}</code> / <code>{weight}</code> / line-height{' '}
        <code>{lineHeight}</code> / letter-spacing <code>{letterSpacing}</code>（可直接编辑米白画布中的文字）
      </div>
    </div>
  );
}

export function FontScaleSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.listCard}>
        {Object.entries(primitiveTokens.font.size).map(([step, obj]) => {
          const path = `font.size.${step}`;
          return (
            <div key={path} className={styles.listRow}>
              <div className={styles.listPath}>
                <button type="button" className={styles.tokenBtn} onClick={() => copy(path)}>
                  {path}
                </button>
              </div>
              <div className={styles.listVal}>{obj.$value}</div>
              <div
                style={{
                  fontSize: obj.$value,
                  lineHeight: 1.4,
                  flex: 1,
                  minWidth: 0,
                }}>
                {NOTES[path]} · Editorial Type Scale ({obj.$value})
              </div>
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function FontWeightAndLeadingSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.twoCol}>
        <div>
          <h3>Font Weight 字重</h3>
          <div className={styles.listCard}>
            {Object.entries(primitiveTokens.font.weight).map(([step, obj]) => {
              const path = `font.weight.${step}`;
              return (
                <div key={path} className={styles.listRow}>
                  <div style={{flex: 1}}>
                    <button
                      type="button"
                      className={styles.tokenBtn}
                      onClick={() => copy(path)}>
                      {path}
                    </button>
                    <div className={styles.tokenMeta}>
                      <code>{obj.$value}</code> · {NOTES[path]}
                    </div>
                  </div>
                  <span style={{fontWeight: obj.$value, fontSize: '0.95rem'}}>
                    字体字重 Aa
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div>
          <h3>Line Height 行高</h3>
          <div className={styles.listCard}>
            {Object.entries(primitiveTokens.font.lineHeight).map(([step, obj]) => {
              const path = `font.lineHeight.${step}`;
              return (
                <div key={path} className={styles.listRow}>
                  <div style={{width: '140px', flexShrink: 0}}>
                    <button
                      type="button"
                      className={styles.tokenBtn}
                      onClick={() => copy(path)}>
                      {path}
                    </button>
                    <div className={styles.tokenMeta}>
                      <code>{obj.$value}</code> · {NOTES[path]}
                    </div>
                  </div>
                  <div className={styles.leadingSample} style={{lineHeight: obj.$value}}>
                    第一行排版节奏
                    <br />
                    第二行排版节奏
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function LetterSpacingSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.listCard}>
        {Object.entries(primitiveTokens.font.letterSpacing).map(([step, obj]) => {
          const path = `font.letterSpacing.${step}`;
          return (
            <div key={path} className={styles.listRow}>
              <div className={styles.listPath}>
                <button type="button" className={styles.tokenBtn} onClick={() => copy(path)}>
                  {path}
                </button>
              </div>
              <div className={styles.listVal}>{obj.$value}</div>
              <div
                style={{
                  letterSpacing: obj.$value === '0' ? '0em' : obj.$value,
                  fontSize: '0.82rem',
                  textTransform: 'uppercase',
                  flex: 1,
                }}>
                DESIGN SYSTEM · {NOTES[path]}
              </div>
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function RawPrimitiveJson() {
  const jsonText = JSON.stringify(primitiveTokens, null, 2);
  return (
    <div className={styles.rawCodeFrame}>
      <CodeBlock language="json" title="design-system/tokens/primitive/primitive.json">
        {jsonText}
      </CodeBlock>
    </div>
  );
}
