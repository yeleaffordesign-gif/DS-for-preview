import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import primitiveTokens from '../../../design-system/tokens/primitive/primitive.json';
import styles from './index.module.css';

export default function Home() {
  const [xray, setXray] = useState(false);
  const [copied, setCopied] = useState('');

  const c = primitiveTokens.color;
  const d = primitiveTokens.dimension;
  const f = primitiveTokens.font;

  const swatches = [
    {label: 'gray.100', hex: c.gray['100'].$value},
    {label: 'gray.200', hex: c.gray['200'].$value},
    {label: 'gray.300', hex: c.gray['300'].$value},
    {label: 'gray.400', hex: c.gray['400'].$value},
    {label: 'gray.500', hex: c.gray['500'].$value},
    {label: 'green.100', hex: c.green['100'].$value},
  ];

  const copyText = (text) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopied(text);
    setTimeout(() => setCopied((cur) => (cur === text ? '' : cur)), 1500);
  };

  return (
    <Layout
      title="Overview"
      description="克制、高可读性的编辑刊物式设计系统，基于 W3C DTCG JSON。">
      <main className={styles.page}>
        {/* Centered Hero */}
        <section className={styles.hero}>
          <Link className={styles.pill} to="/tokens/color">
            <span className={styles.pillDot} />
            <span>Primitive Tokens v0.2 · 62 W3C DTCG Tokens</span>
            <span>→</span>
          </Link>

          <h1 className={styles.heroTitle}>
            The Foundation for our Design System
          </h1>

          <p className={styles.heroSub}>
            克制、高可读性的编辑刊物式视觉与代码基础层。以 W3C DTCG JSON 为单一交接契约，面向设计师、前端工程师与 AI Coding Agent。
          </p>

          <div className={styles.heroActions}>
            <Link className={styles.btnPrimary} to="/tokens/color">
              Browse Tokens
            </Link>
            <Link className={styles.btnOutline} to="/docs/guide">
              Read Docs
            </Link>
          </div>
        </section>

        {/* Visual Showcase Bento (Direct on canvas, zero redundant tabs) */}
        <section aria-label="Visual Showcase" className={styles.showcaseSection}>
          <div className={styles.bentoGrid}>
            {/* Left: Editorial Specimen with Preview | Token X-Ray */}
            <div className={styles.panel}>
              <div className={styles.panelHeader}>
                <div className={styles.panelTitleGroup}>
                  <span className={styles.panelTitle}>Editorial Specimen</span>
                  <span className={styles.themeBadge}>Light Theme</span>
                </div>
                <div
                  className={styles.segmented}
                  role="tablist"
                  aria-label="Specimen view">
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
              </div>

              <div className={styles.specimenStage}>
                {xray && (
                  <div className={styles.xrayTag}>
                    canvas: color.gray.200 ({c.gray['200'].$value}) · pad:
                    space.5 ({d.space['5'].$value})
                  </div>
                )}
                <article className={styles.specimenCard}>
                  {xray && (
                    <div className={styles.xrayTag}>
                      surface: color.gray.100 ({c.gray['100'].$value}) ·
                      radius.3 ({d.radius['3'].$value})
                    </div>
                  )}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: d.space['2'].$value,
                      marginBottom: d.space['3'].$value,
                      flexWrap: 'wrap',
                    }}>
                    <span
                      style={{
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

                  <h2
                    style={{
                      margin: `0 0 ${d.space['2'].$value} 0`,
                      color: c.gray['500'].$value,
                      fontSize: f.size['7'].$value,
                      fontWeight: f.weight['3'].$value,
                      lineHeight: f.lineHeight['2'].$value,
                      letterSpacing: f.letterSpacing['2'].$value,
                      border: 0,
                      padding: 0,
                    }}>
                    从原子字面值到人机共读的设计契约
                  </h2>
                  {xray && (
                    <div className={styles.xrayTag}>
                      title: color.gray.500 · font.size.7 (20px) · weight.3
                      (500) · lineHeight.2 (1.35)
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
                    米白纸底、克制的暖灰字阶与森林绿强调色共同构成高可读性的编辑刊物体验。全站布局与字阶均由{' '}
                    <code>--ds-*</code> 变量直接驱动。
                  </p>
                  {xray && (
                    <div className={styles.xrayTag}>
                      body: color.gray.400 · font.size.5 (15px) · weight.2 (400)
                      · lineHeight.4 (1.7)
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: d.space['2'].$value,
                      paddingTop: d.space['3'].$value,
                      borderTop: '1px solid rgba(26, 26, 26, 0.08)',
                    }}>
                    <span
                      style={{
                        fontSize: f.size['2'].$value,
                        color: c.gray['300'].$value,
                      }}>
                      62 Primitive Tokens · W3C DTCG
                    </span>
                    <Link
                      to="/tokens/color"
                      style={{
                        fontSize: f.size['4'].$value,
                        fontWeight: f.weight['3'].$value,
                        color: c.green['100'].$value,
                        textDecoration: 'none',
                      }}>
                      查看 Tokens →
                    </Link>
                  </div>
                </article>
              </div>
            </div>

            {/* Right: Color + Dimension & Typography Rhythm */}
            <div className={styles.stackCol}>
              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span className={styles.panelTitle}>Color</span>
                  <Link className={styles.panelLink} to="/tokens/color">
                    13 tokens →
                  </Link>
                </div>
                <div className={styles.miniSwatchGrid}>
                  {swatches.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      className={styles.miniSwatch}
                      onClick={() => copyText(s.hex)}
                      title={`点击复制 ${s.hex}`}>
                      <div
                        className={styles.miniSwatchColor}
                        style={{background: s.hex}}
                      />
                      <div className={styles.miniSwatchInfo}>
                        <span className={styles.miniSwatchName}>{s.label}</span>
                        <span className={styles.miniSwatchHex}>{s.hex}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className={styles.contrastPills}>
                  <span className={styles.metricPill}>
                    #1a1a1a / #fafaf7 · 16.71:1 AAA
                  </span>
                  <span className={styles.metricPill}>
                    #2d5a3d / #fafaf7 · 7.64:1 AAA
                  </span>
                </div>
              </div>

              <div className={styles.panel}>
                <div className={styles.panelHeader}>
                  <span className={styles.panelTitle}>
                    Dimension, Typography &amp; Motion
                  </span>
                  <Link className={styles.panelLink} to="/tokens/motion">
                    49 tokens →
                  </Link>
                </div>
                <div className={styles.rhythmList}>
                  {['1', '2', '4', '5', '6', '7'].map((step) => (
                    <div key={step} className={styles.rhythmRow}>
                      <span className={styles.rhythmLabel}>space.{step}</span>
                      <span style={{width: '40px'}}>
                        {d.space[step].$value}
                      </span>
                      <div
                        className={styles.rhythmBar}
                        style={{width: d.space[step].$value}}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Minimal Gateway Cards (Clean directional navigation, zero content duplication) */}
        <section aria-label="Quick Navigation" className={styles.gatewayGrid}>
          <Link className={styles.gatewayCard} to="/tokens/color">
            <div className={styles.gatewayTop}>
              <span className={styles.gatewayTitle}>Tokens</span>
              <span className={styles.gatewayArrow}>→</span>
            </div>
            <p className={styles.gatewayDesc}>
              查询并复制 62 个 Primitive 原子值，包含 Color、Dimension、Typography、Motion 与 Raw JSON。
            </p>
            <span className={styles.gatewayMeta}>Primitive ✅ · Semantic 🚧</span>
          </Link>

          <Link className={styles.gatewayCard} to="/docs/guide">
            <div className={styles.gatewayTop}>
              <span className={styles.gatewayTitle}>Guide</span>
              <span className={styles.gatewayArrow}>→</span>
            </div>
            <p className={styles.gatewayDesc}>
              阅读仓库契约、真源与派生边界、Token 三层模型、改值四步流程与 SemVer 变更策略。
            </p>
            <span className={styles.gatewayMeta}>同步自 design-system/README.md</span>
          </Link>

          <Link className={styles.gatewayCard} to="/docs/ai-guide">
            <div className={styles.gatewayTop}>
              <span className={styles.gatewayTitle}>AI Guide</span>
              <span className={styles.gatewayArrow}>→</span>
            </div>
            <p className={styles.gatewayDesc}>
              面向 AI Coding Agent 的 System Prompt、Anti-Patterns 禁止清单与 llms.txt 机器摘要。
            </p>
            <span className={styles.gatewayMeta}>Human + AI Readable</span>
          </Link>
        </section>

        {copied && <div className={styles.toast}>已复制: {copied}</div>}
      </main>
    </Layout>
  );
}
