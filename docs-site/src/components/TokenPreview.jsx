import React, {useState} from 'react';
import CodeBlock from '@theme/CodeBlock';
import primitiveTokens from '../../../design-system/tokens/primitive/primitive.json';
import {
  TOKEN_NOTES as NOTES,
  formatTokenCssValue,
  pathToCssVar,
} from './tokenUtils';
import styles from './TokenPreview.module.css';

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

function CopyVarButton({path, copy}) {
  const cssVar = pathToCssVar(path);
  return (
    <button
      type="button"
      className={styles.copyChip}
      onClick={(e) => {
        e.stopPropagation();
        copy(`var(${cssVar})`);
      }}
      title={`复制 var(${cssVar})`}>
      复制 var
    </button>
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
            path.toLowerCase().includes(q) ||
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
              {hue === 'greenAlpha' && (
                <span className={styles.groupNote}>
                  基色 rgb(33,92,51) · 待与 color.green.100 (#2d5a3d) 对账
                </span>
              )}
            </div>
            <div className={styles.swatchGrid}>
              {entries.map(([step, obj]) => {
                const path = `color.${hue}.${step}`;
                const val = obj.$value;
                const isHex = typeof val === 'string' && val.startsWith('#');
                const ratioWhite = isHex ? contrastRatio(val, '#ffffff').toFixed(2) : null;
                const textColor = isHex
                  ? relLuminance(val) > 0.45
                    ? '#1a1a1a'
                    : '#ffffff'
                  : '#1a1a1a';

                return (
                  <div key={path} className={styles.swatchCard}>
                    <div className={!isHex ? styles.swatchChecker : undefined}>
                      <button
                        type="button"
                        className={styles.swatchPreview}
                        style={{background: val, color: textColor}}
                        onClick={() => copy(val)}
                        title={`点击复制 ${val}`}>
                        <span className={!isHex ? styles.alphaChip : undefined}>
                          {val}
                        </span>
                        {ratioWhite ? (
                          <span style={{opacity: 0.85}}>vs #fff {ratioWhite}:1</span>
                        ) : (
                          <span className={styles.alphaChip}>alpha</span>
                        )}
                      </button>
                    </div>
                    <div className={styles.swatchBody}>
                      <div className={styles.swatchRow}>
                        <button
                          type="button"
                          className={styles.tokenBtn}
                          onClick={() => copy(path)}>
                          {path}
                        </button>
                        <CopyVarButton path={path} copy={copy} />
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
              <CopyVarButton path={path} copy={copy} />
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
              <CopyVarButton path={path} copy={copy} />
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
  const path = 'dimension.layout.1';
  const val = primitiveTokens.dimension.layout['1'].$value;
  return (
    <>
      <div className={styles.layoutCard}>
        <div className={styles.swatchRow}>
          <button
            type="button"
            className={styles.tokenBtn}
            onClick={() => copy(path)}>
            {path}
          </button>
          <div className={styles.chipGroup}>
            <span className={styles.tokenMeta}>
              <code>{val}</code> · {NOTES[path]}
            </span>
            <CopyVarButton path={path} copy={copy} />
          </div>
        </div>
        <div className={styles.layoutTrack}>
          <div className={styles.layoutFill}>max-width: {val}</div>
        </div>
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function GutterSection() {
  const {copied, copy} = useCopyToast();
  const path = 'dimension.gutter.1';
  const val = primitiveTokens.dimension.gutter['1'].$value;
  return (
    <>
      <div className={styles.layoutCard}>
        <div className={styles.swatchRow}>
          <button
            type="button"
            className={styles.tokenBtn}
            onClick={() => copy(path)}>
            {path}
          </button>
          <div className={styles.chipGroup}>
            <span className={styles.tokenMeta}>
              <code>{val}</code> · {NOTES[path]}
            </span>
            <CopyVarButton path={path} copy={copy} />
          </div>
        </div>
        <div className={styles.gutterTrack}>
          <div className={styles.gutterEdge}>24px–48px</div>
          <div className={styles.gutterContent}>Page Content Area</div>
          <div className={styles.gutterEdge}>24px–48px</div>
        </div>
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function TypographyPlayground() {
  const [familyKey, setFamilyKey] = useState('sans');
  const [size, setSize] = useState(primitiveTokens.font.size['5'].$value);
  const [weight, setWeight] = useState(String(primitiveTokens.font.weight['2'].$value));
  const [lineHeight, setLineHeight] = useState(
    String(primitiveTokens.font.lineHeight['4'].$value),
  );
  const [letterSpacing, setLetterSpacing] = useState(
    primitiveTokens.font.letterSpacing['3'].$value,
  );

  const familyCss = formatTokenCssValue(
    primitiveTokens.font.family[familyKey].$value,
    'fontFamily',
  );

  return (
    <div className={styles.playgroundCard}>
      <div className={styles.playgroundHeader}>
        <span className={styles.playgroundTitle}>Live Type Tester</span>
        <span className={styles.themeBadge}>Light Theme</span>
      </div>
      <div className={styles.playgroundControls}>
        <label className={styles.controlLabel}>
          font.family
          <select
            className={styles.controlSelect}
            value={familyKey}
            onChange={(e) => setFamilyKey(e.target.value)}>
            {Object.entries(primitiveTokens.font.family).map(([k, v]) => (
              <option key={k} value={k}>
                font.family.{k} ({v.$value[0]})
              </option>
            ))}
          </select>
        </label>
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
          fontFamily: familyCss,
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
        当前组合：<code>font.family.{familyKey}</code> / <code>{size}</code> /{' '}
        <code>{weight}</code> / line-height <code>{lineHeight}</code> / letter-spacing{' '}
        <code>{letterSpacing}</code>（可直接编辑米白画布中的文字）
      </div>
    </div>
  );
}

export function FontFamilySection() {
  const {copied, copy} = useCopyToast();

  return (
    <>
      <div className={styles.twoCol}>
        {Object.entries(primitiveTokens.font.family).map(([key, obj]) => {
          const path = `font.family.${key}`;
          const stackStr = formatTokenCssValue(obj.$value, 'fontFamily');
          const families = Array.isArray(obj.$value) ? obj.$value : [obj.$value];
          return (
            <div key={path} className={styles.familyCard}>
              <div className={styles.swatchRow}>
                <button
                  type="button"
                  className={styles.tokenBtn}
                  onClick={() => copy(path)}>
                  {path}
                </button>
                <div className={styles.chipGroup}>
                  <CopyVarButton path={path} copy={copy} />
                  <button
                    type="button"
                    className={styles.copyChip}
                    onClick={() => copy(stackStr)}>
                    复制栈
                  </button>
                </div>
              </div>
              <div className={styles.tokenMeta} style={{marginTop: '4px'}}>
                {NOTES[path]}
              </div>
              <div
                className={styles.familySpecimen}
                style={{fontFamily: stackStr}}>
                Aa 永 Design Systems
              </div>
              <div className={styles.familyPills}>
                {families.map((fam) => (
                  <span key={fam} className={styles.familyPill}>
                    {fam}
                  </span>
                ))}
              </div>
              {key === 'sans' && (
                <div className={styles.intentNote}>
                  设计意图：刻意采用英文无衬线（Inter）+ 中文衬线（Noto Serif SC）混排，兼顾界面数字清晰度与中文长文的刊物阅读气质。
                </div>
              )}
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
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
              <CopyVarButton path={path} copy={copy} />
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function FluidFontScaleSection() {
  const {copied, copy} = useCopyToast();
  return (
    <>
      <div className={styles.listCard}>
        {Object.entries(primitiveTokens.font.sizeFluid).map(([step, obj]) => {
          const path = `font.sizeFluid.${step}`;
          return (
            <div key={path} className={styles.fluidRow}>
              <div className={styles.fluidMeta}>
                <button
                  type="button"
                  className={styles.tokenBtn}
                  onClick={() => copy(path)}>
                  {path}
                </button>
                <div className={styles.chipGroup}>
                  <span className={styles.tokenMeta}>
                    <code>{obj.$value}</code> · {NOTES[path]}
                  </span>
                  <CopyVarButton path={path} copy={copy} />
                </div>
              </div>
              <div
                className={styles.fluidSample}
                style={{
                  fontSize: obj.$value,
                  lineHeight: 1.2,
                  letterSpacing: step >= '4' ? '-0.02em' : '-0.005em',
                }}>
                Editorial Scale {step} · 流体标题样本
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
          <h3>Font Weight</h3>
          <div className={styles.listCard}>
            {Object.entries(primitiveTokens.font.weight).map(([step, obj]) => {
              const path = `font.weight.${step}`;
              return (
                <div key={path} className={styles.listRow}>
                  <div style={{flex: 1}}>
                    <div className={styles.chipGroup}>
                      <button
                        type="button"
                        className={styles.tokenBtn}
                        onClick={() => copy(path)}>
                        {path}
                      </button>
                      <CopyVarButton path={path} copy={copy} />
                    </div>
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
          <h3>Line Height</h3>
          <div className={styles.listCard}>
            {Object.entries(primitiveTokens.font.lineHeight).map(([step, obj]) => {
              const path = `font.lineHeight.${step}`;
              return (
                <div key={path} className={styles.listRow}>
                  <div style={{width: '175px', flexShrink: 0}}>
                    <div className={styles.chipGroup}>
                      <button
                        type="button"
                        className={styles.tokenBtn}
                        onClick={() => copy(path)}>
                        {path}
                      </button>
                      <CopyVarButton path={path} copy={copy} />
                    </div>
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
              <CopyVarButton path={path} copy={copy} />
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function MotionDurationSection() {
  const [activeKey, setActiveKey] = useState(null);
  const [playAll, setPlayAll] = useState(false);
  const {copied, copy} = useCopyToast();
  const easingArr = primitiveTokens.motion.easing.standard.$value;
  const easingCss = `cubic-bezier(${easingArr.join(', ')})`;

  const triggerSingle = (key) => {
    setActiveKey(null);
    setTimeout(() => setActiveKey(key), 20);
  };

  const triggerAll = () => {
    setPlayAll(false);
    setTimeout(() => setPlayAll(true), 20);
  };

  return (
    <>
      <div className={styles.motionToolbar}>
        <button type="button" className={styles.btnOutline} onClick={triggerAll}>
          全部演示 ({Object.keys(primitiveTokens.motion.duration).length} 档)
        </button>
        <span className={styles.tokenMeta}>
          曲线：<code>{easingCss}</code>
        </span>
      </div>
      <div className={styles.listCard}>
        {Object.entries(primitiveTokens.motion.duration).map(([ms, obj]) => {
          const path = `motion.duration.${ms}`;
          const running = playAll || activeKey === ms;
          return (
            <div
              key={path}
              className={styles.motionRow}
              onClick={() => triggerSingle(ms)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') triggerSingle(ms);
              }}>
              <div className={styles.motionMeta}>
                <div className={styles.chipGroup}>
                  <button
                    type="button"
                    className={styles.tokenBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      copy(path);
                    }}>
                    {path}
                  </button>
                  <CopyVarButton path={path} copy={copy} />
                </div>
                <span className={styles.tokenMeta}>
                  <code>{obj.$value}</code> · {NOTES[path]}
                </span>
              </div>
              <div className={styles.motionTrack}>
                <div
                  className={styles.motionDot}
                  style={{
                    transform: running ? 'translateX(calc(100% - 14px))' : 'translateX(0)',
                    width: '100%',
                    transition: running
                      ? `transform ${obj.$value} ${easingCss}`
                      : 'none',
                  }}>
                  <span className={styles.motionKnob} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {copied && <div className={styles.toast}>已复制: {copied}</div>}
    </>
  );
}

export function MotionEasingSection() {
  const [moved, setMoved] = useState(false);
  const {copied, copy} = useCopyToast();
  const path = 'motion.easing.standard';
  const arr = primitiveTokens.motion.easing.standard.$value;
  const [x1, y1, x2, y2] = arr;
  const cssCurve = `cubic-bezier(${arr.join(', ')})`;

  const sx = (v) => 16 + v * 88;
  const sy = (v) => 104 - v * 88;

  return (
    <>
      <div className={styles.easingCard}>
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          className={styles.easingSvg}
          aria-label={`cubic-bezier(${arr.join(', ')}) curve`}>
          <rect
            x="16"
            y="16"
            width="88"
            height="88"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line
            x1={sx(0)}
            y1={sy(0)}
            x2={sx(1)}
            y2={sy(1)}
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeDasharray="3 3"
          />
          <line
            x1={sx(0)}
            y1={sy(0)}
            x2={sx(x1)}
            y2={sy(y1)}
            stroke="var(--ui-accent)"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line
            x1={sx(1)}
            y1={sy(1)}
            x2={sx(x2)}
            y2={sy(y2)}
            stroke="var(--ui-accent)"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <path
            d={`M ${sx(0)} ${sy(0)} C ${sx(x1)} ${sy(y1)}, ${sx(x2)} ${sy(y2)}, ${sx(1)} ${sy(1)}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx={sx(x1)} cy={sy(y1)} r="3.5" fill="var(--ui-accent)" />
          <circle cx={sx(x2)} cy={sy(y2)} r="3.5" fill="var(--ui-accent)" />
        </svg>

        <div className={styles.easingBody}>
          <div className={styles.swatchRow}>
            <button
              type="button"
              className={styles.tokenBtn}
              onClick={() => copy(path)}>
              {path}
            </button>
            <div className={styles.chipGroup}>
              <CopyVarButton path={path} copy={copy} />
              <button
                type="button"
                className={styles.copyChip}
                onClick={() => copy(cssCurve)}>
                复制 CSS
              </button>
            </div>
          </div>
          <div className={styles.tokenMeta}>
            DTCG 值：<code>[{arr.join(', ')}]</code> · CSS：<code>{cssCurve}</code>
          </div>
          <div className={styles.tokenMeta}>{NOTES[path]}</div>
          <div className={styles.easingDemoRow}>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => setMoved((m) => !m)}>
              测试缓动往返 (600ms)
            </button>
            <div className={styles.motionTrack} style={{flex: 1}}>
              <div
                style={{
                  transform: moved ? 'translateX(calc(100% - 14px))' : 'translateX(0)',
                  width: '100%',
                  transition: `transform 600ms ${cssCurve}`,
                }}>
                <span className={styles.motionKnob} />
              </div>
            </div>
          </div>
        </div>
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
