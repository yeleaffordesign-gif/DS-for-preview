import React, {useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import primitiveTokens from '../../../design-system/tokens/primitive/primitive.json';
import styles from './index.module.css';

const AI_PROMPT = `# Design System 消费规则（DS-for-preview）
1. 仅从 design-system/tokens/primitive/primitive.json 读取令牌，严禁手改 tokens/ 与 build/。
2. 当前已落地 42 个 Primitive Tokens；semantic.json、build/tokens.css 与 components/ 尚未生成，严禁编造不存在的包或变量。
3. build/tokens.css 就绪后仅使用 var(--token)，禁止硬编码 hex / px；semantic 落地后业务只消费 semantic。
4. 单向依赖：design-system/ 绝不反向 import 产品或 docs-site/ 文件。`;

export default function Home() {
  const [activeTab, setActiveTab] = useState('editorial');
  const [xray, setXray] = useState(false);
  const [copied, setCopied] = useState('');
  const llmsUrl = useBaseUrl('/llms.txt');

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
        {/* Centered shadcn-style Hero */}
        <section className={styles.hero}>
          <Link className={styles.pill} to="/tokens/color">
            <span className={styles.pillDot} />
            <span>Primitive Tokens v0.1 · 42 W3C DTCG Tokens</span>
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
              Browse Components &amp; Tokens
            </Link>
            <Link className={styles.btnOutline} to="/readme">
              Read README
            </Link>
          </div>
        </section>

        {/* Tabbed Interactive Showcase (shadcn Examples Architecture) */}
        <section aria-label="Design System Showcase">
          <div className={styles.showcaseBar}>
            <div className={styles.tabStrip} role="tablist" aria-label="Overview sections">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'editorial'}
                className={
                  activeTab === 'editorial' ? styles.tabBtnActive : styles.tabBtn
                }
                onClick={() => setActiveTab('editorial')}>
                Editorial Preview
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'architecture'}
                className={
                  activeTab === 'architecture'
                    ? styles.tabBtnActive
                    : styles.tabBtn
                }
                onClick={() => setActiveTab('architecture')}>
                Architecture &amp; Status
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ai'}
                className={
                  activeTab === 'ai' ? styles.tabBtnActive : styles.tabBtn
                }
                onClick={() => setActiveTab('ai')}>
                AI-Ready Contract
              </button>
            </div>

            <Link className={styles.barMetaLink} to="/tokens/raw-json">
              View primitive.json →
            </Link>
          </div>

          <div className={styles.showcaseFrame}>
            {activeTab === 'editorial' && (
              <div className={styles.bentoGrid}>
                {/* Left: Editorial Specimen with Preview | X-Ray */}
                <div className={styles.panel}>
                  <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                      Editorial Specimen · 真实设计气质标本
                    </span>
                    <div className={styles.segmented} role="tablist" aria-label="Specimen view">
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
                        canvas: color.gray.200 ({c.gray['200'].$value}) · pad: space.5 ({d.space['5'].$value})
                      </div>
                    )}
                    <article className={styles.specimenCard}>
                      {xray && (
                        <div className={styles.xrayTag}>
                          surface: color.gray.100 ({c.gray['100'].$value}) · radius.3 ({d.radius['3'].$value})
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
                          title: color.gray.500 · font.size.7 (20px) · weight.3 (500) · lineHeight.2 (1.35)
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
                          body: color.gray.400 · font.size.5 (15px) · weight.2 (400) · lineHeight.4 (1.7)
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
                          查看完整 Tokens →
                        </Link>
                      </div>
                    </article>
                  </div>
                </div>

                {/* Right: Stacked Palette + Rhythm Cards */}
                <div className={styles.stackCol}>
                  <div className={styles.panel}>
                    <div className={styles.panelHeader}>
                      <span className={styles.panelTitle}>Color Palette (6)</span>
                      <Link className={styles.panelLink} to="/tokens/color">
                        全部色板与对比度 →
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
                            <span className={styles.miniSwatchName}>
                              {s.label}
                            </span>
                            <span className={styles.miniSwatchHex}>
                              {s.hex}
                            </span>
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
                        Dimension &amp; Type Rhythm (36)
                      </span>
                      <Link className={styles.panelLink} to="/tokens/dimension">
                        Dimension &amp; Font →
                      </Link>
                    </div>
                    <div className={styles.rhythmList}>
                      {['1', '2', '4', '5', '6', '7'].map((step) => (
                        <div key={step} className={styles.rhythmRow}>
                          <span className={styles.rhythmLabel}>
                            space.{step}
                          </span>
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
            )}

            {activeTab === 'architecture' && (
              <div className={styles.twoColGrid}>
                <div className={styles.panel}>
                  <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                      Token 三层模型与真源边界
                    </span>
                    <Link className={styles.panelLink} to="/readme">
                      阅读完整 README →
                    </Link>
                  </div>
                  <div className={styles.layerStack}>
                    <div className={styles.layerBox}>
                      <div className={styles.layerName}>
                        Product Code / Components
                      </div>
                      <div className={styles.layerDesc}>
                        只消费编译后的 Semantic CSS 变量（design-system/build/tokens.css），不写死 hex/px
                      </div>
                    </div>
                    <div className={styles.layerArrow}>↓ aliases</div>
                    <div className={styles.layerBox}>
                      <div className={styles.layerName}>
                        Semantic Tokens（semantic.json）
                      </div>
                      <div className={styles.layerDesc}>
                        定义「意图」：回答在什么场景下使用（如 bg.primary / text.body）
                      </div>
                    </div>
                    <div className={styles.layerArrow}>↓ references</div>
                    <div className={styles.layerBox}>
                      <div className={styles.layerName}>
                        Primitive Tokens（primitive.json）
                      </div>
                      <div className={styles.layerDesc}>
                        定义「取值」：42 个原子字面值（由 Figma variables 导出，作为代码/AI 侧单一真源）
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.panel}>
                  <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                      当前阶段（Maturity Status）
                    </span>
                    <Link className={styles.panelLink} to="/tokens/color">
                      进入 Components →
                    </Link>
                  </div>
                  <div className={styles.statusList}>
                    <div className={styles.statusRow}>
                      <div>
                        <div>Primitive Tokens</div>
                        <div className={styles.statusPath}>
                          tokens/primitive/primitive.json
                        </div>
                      </div>
                      <span className={styles.statusBadgeReady}>已落地 · 42</span>
                    </div>
                    <div className={styles.statusRow}>
                      <div>
                        <div>契约规范与 SemVer 治理</div>
                        <div className={styles.statusPath}>
                          design-system/README.md
                        </div>
                      </div>
                      <span className={styles.statusBadgeReady}>已同步</span>
                    </div>
                    <div className={styles.statusRow}>
                      <div>
                        <div>AI 接入指南与机器摘要</div>
                        <div className={styles.statusPath}>
                          docs-site/static/llms.txt
                        </div>
                      </div>
                      <span className={styles.statusBadgeReady}>已就绪</span>
                    </div>
                    <div className={styles.statusRow}>
                      <div>
                        <div>Semantic Tokens</div>
                        <div className={styles.statusPath}>
                          tokens/semantic/semantic.json
                        </div>
                      </div>
                      <span className={styles.statusBadgePending}>下一步</span>
                    </div>
                    <div className={styles.statusRow}>
                      <div>
                        <div>Style Dictionary 编译</div>
                        <div className={styles.statusPath}>
                          design-system/build/tokens.css
                        </div>
                      </div>
                      <span className={styles.statusBadgePending}>规划中</span>
                    </div>
                    <div className={styles.statusRow}>
                      <div>
                        <div>UI Components</div>
                        <div className={styles.statusPath}>
                          design-system/components/
                        </div>
                      </div>
                      <span className={styles.statusBadgePending}>规划中</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ai' && (
              <div className={styles.twoColGrid}>
                <div className={styles.panel}>
                  <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                      System Prompt / AGENTS.md 片段
                    </span>
                    <button
                      type="button"
                      className={styles.segTabActive}
                      onClick={() => copyText(AI_PROMPT)}>
                      复制提示词
                    </button>
                  </div>
                  <pre className={styles.codeSnippet}>{AI_PROMPT}</pre>
                </div>

                <div className={styles.panel}>
                  <div className={styles.panelHeader}>
                    <span className={styles.panelTitle}>
                      核心 Anti-Patterns（禁止清单）
                    </span>
                    <Link className={styles.panelLink} to="/ai-onboarding">
                      完整 AI 指南 →
                    </Link>
                  </div>
                  <ul className={styles.guardrailList}>
                    <li>
                      禁止凭文档编造尚未落地的组件包或 CSS 变量名，先核对阶段状态表。
                    </li>
                    <li>
                      禁止把 <code>font.size.1</code>（11px）用于正文；正文基准用{' '}
                      <code>font.size.5</code>（15px）配 <code>lineHeight.4</code>（1.7）。
                    </li>
                    <li>
                      禁止把 <code>color.gray.300</code>（#8e8e87，对比度 3.17:1）作为正文主色。
                    </li>
                    <li>
                      禁止在仓库侧手改 <code>tokens/</code> 或 <code>build/</code>，改动从 Figma variables 发起。
                    </li>
                  </ul>
                  <div style={{marginTop: 'var(--ds-dimension-space-4)'}}>
                    <a className={styles.btnOutline} href={llmsUrl}>
                      读取 llms.txt 机器摘要 →
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {copied && <div className={styles.toast}>已复制: {copied}</div>}
      </main>
    </Layout>
  );
}
