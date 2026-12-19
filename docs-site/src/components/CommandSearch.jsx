import React, {useEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useHistory} from '@docusaurus/router';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import primitiveTokens from '../../../design-system/tokens/primitive/primitive.json';
import {flattenPrimitiveTokens} from './tokenUtils';
import styles from './CommandSearch.module.css';

const PAGES = [
  {
    id: 'page-overview',
    kind: 'page',
    title: 'Overview',
    subtitle: 'Editorial Specimen · Color · Rhythm · Quick Navigation',
    route: '/',
    keywords: 'overview home 首页 概览 specimen',
  },
  {
    id: 'page-color',
    kind: 'page',
    title: 'Color',
    subtitle: '13 Primitive Color Tokens · Solid, Alpha & WCAG Contrast',
    route: '/tokens/color',
    keywords: 'color 颜色 色板 contrast wcag gray green alpha',
  },
  {
    id: 'page-dimension',
    kind: 'page',
    title: 'Dimension',
    subtitle: '16 Primitive Dimension Tokens · Space, Radius, Layout & Gutter',
    route: '/tokens/dimension',
    keywords: 'dimension 尺寸 间距 圆角 space radius layout gutter',
  },
  {
    id: 'page-typography',
    kind: 'page',
    title: 'Typography',
    subtitle: '28 Primitive Font Tokens · Family, Scale, Fluid & Playground',
    route: '/tokens/typography',
    keywords: 'typography 字体 字号 字重 行高 字距 font family fluid playground',
  },
  {
    id: 'page-motion',
    kind: 'page',
    title: 'Motion',
    subtitle: '5 Primitive Motion Tokens · Duration, Cubic Bezier & Reduced Motion',
    route: '/tokens/motion',
    keywords: 'motion 动效 时长 缓动 duration easing cubic-bezier reduced-motion',
  },
  {
    id: 'page-raw-json',
    kind: 'page',
    title: 'Raw JSON',
    subtitle: 'design-system/tokens/primitive/primitive.json 原文',
    route: '/tokens/raw-json',
    keywords: 'raw json dtcg primitive.json 源码',
  },
  {
    id: 'page-guide',
    kind: 'page',
    title: 'Guide',
    subtitle: '设计系统契约、三层模型、多端使用方式与 SemVer 规范',
    route: '/docs/guide',
    keywords: 'guide readme 契约 规范 使用方式 react static html semver',
  },
  {
    id: 'page-layout-guidelines',
    kind: 'page',
    title: 'Layout Guidelines',
    subtitle: '容器留白、间距组合原则、data-* 状态契约与布局反例',
    route: '/docs/layout-guidelines',
    keywords: 'layout guidelines 布局 留白 间距 data-state anti-patterns',
  },
  {
    id: 'page-ai-guide',
    kind: 'page',
    title: 'AI Guide',
    subtitle: 'System Prompt、Anti-Patterns 与 llms.txt 接入说明',
    route: '/docs/ai-guide',
    keywords: 'ai guide prompt llms.txt agent cursor claude',
  },
];

export default function CommandSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedVar, setCopiedVar] = useState('');
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const history = useHistory();
  const {withBaseUrl} = useBaseUrlUtils();

  const allTokens = useMemo(
    () =>
      flattenPrimitiveTokens(primitiveTokens).map((t) => ({
        id: `token-${t.path}`,
        kind: 'token',
        ...t,
      })),
    [],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [...PAGES, ...allTokens.slice(0, 12)];
    }
    const matchedPages = PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q),
    );
    const matchedTokens = allTokens.filter(
      (t) =>
        t.path.toLowerCase().includes(q) ||
        t.cssVar.toLowerCase().includes(q) ||
        t.value.toLowerCase().includes(q) ||
        t.note.toLowerCase().includes(q) ||
        t.group.toLowerCase().includes(q),
    );
    return [...matchedPages, ...matchedTokens];
  }, [query, allTokens]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 10);
      return () => clearTimeout(id);
    }
    setQuery('');
    return undefined;
  }, [open]);

  const navigateTo = (route) => {
    setOpen(false);
    history.push(withBaseUrl(route));
  };

  const copyCssVar = (e, cssVar) => {
    e.stopPropagation();
    const text = `var(${cssVar})`;
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedVar(cssVar);
    setTimeout(() => {
      setCopiedVar((curr) => (curr === cssVar ? '' : curr));
    }, 1200);
  };

  const handleInputKeyDown = (e) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((idx) => (idx + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((idx) => (idx - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) navigateTo(target.route);
    }
  };

  const pageItems = results.filter((r) => r.kind === 'page');
  const tokenItems = results.filter((r) => r.kind === 'token');

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen(true)}
        aria-label="Search tokens and documentation">
        <svg
          className={styles.searchIcon}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span className={styles.triggerText}>Search...</span>
        <kbd className={styles.kbd}>⌘K</kbd>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={styles.backdrop}
            role="presentation"
            onClick={() => setOpen(false)}>
            <div
              className={styles.dialog}
              role="dialog"
              aria-modal="true"
              aria-label="Quick Search"
              onClick={(e) => e.stopPropagation()}>
              <div className={styles.inputRow}>
                <svg
                  className={styles.searchIcon}
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  ref={inputRef}
                  type="search"
                  className={styles.input}
                  placeholder="搜索 62 个 Tokens（路径 / 值 / CSS 变量）或文档页面…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleInputKeyDown}
                />
                <button
                  type="button"
                  className={styles.escBtn}
                  onClick={() => setOpen(false)}>
                  ESC
                </button>
              </div>

              <div className={styles.results} ref={listRef}>
                {results.length === 0 ? (
                  <div className={styles.empty}>
                    没有匹配 “{query}” 的 Token 或页面
                  </div>
                ) : (
                  <>
                    {pageItems.length > 0 && (
                      <div className={styles.group}>
                        <div className={styles.groupLabel}>Pages</div>
                        {pageItems.map((item) => {
                          const flatIdx = results.findIndex(
                            (r) => r.id === item.id,
                          );
                          const isActive = flatIdx === activeIndex;
                          return (
                            <div
                              key={item.id}
                              role="option"
                              aria-selected={isActive}
                              className={
                                isActive ? styles.itemActive : styles.item
                              }
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={() => navigateTo(item.route)}>
                              <div className={styles.itemMain}>
                                <span className={styles.itemTitle}>
                                  {item.title}
                                </span>
                                <span className={styles.itemSub}>
                                  {item.subtitle}
                                </span>
                              </div>
                              <span className={styles.itemArrow}>→</span>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {tokenItems.length > 0 && (
                      <div className={styles.group}>
                        <div className={styles.groupLabel}>
                          Primitive Tokens ({tokenItems.length}
                          {!query.trim() ? ` / ${allTokens.length}` : ''})
                        </div>
                        {tokenItems.map((item) => {
                          const flatIdx = results.findIndex(
                            (r) => r.id === item.id,
                          );
                          const isActive = flatIdx === activeIndex;
                          return (
                            <div
                              key={item.id}
                              role="option"
                              aria-selected={isActive}
                              className={
                                isActive ? styles.itemActive : styles.item
                              }
                              onMouseEnter={() => setActiveIndex(flatIdx)}
                              onClick={() => navigateTo(item.route)}>
                              <div className={styles.itemMain}>
                                <div className={styles.tokenTop}>
                                  {item.group === 'color' && (
                                    <span
                                      className={styles.swatchDot}
                                      style={{background: item.value}}
                                    />
                                  )}
                                  <span className={styles.tokenPath}>
                                    {item.path}
                                  </span>
                                  <span className={styles.tokenVal}>
                                    {item.value}
                                  </span>
                                </div>
                                {item.note && (
                                  <span className={styles.itemSub}>
                                    {item.note}
                                  </span>
                                )}
                              </div>
                              <button
                                type="button"
                                className={styles.copyBtn}
                                onClick={(e) => copyCssVar(e, item.cssVar)}
                                title={`复制 var(${item.cssVar})`}>
                                {copiedVar === item.cssVar ? '已复制' : '复制 var'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className={styles.footer}>
                <span>↑↓ 切换 · Enter 跳转 · Esc 关闭</span>
                <span>62 Primitive Tokens · 9 Pages</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
