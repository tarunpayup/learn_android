
import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from '@/hooks/useTheme';
import { Category } from '@/types';

interface SearchResult {
  topicId: string;
  topicTitle: string;
  subcatId: string;
  subcatTitle: string;
  matchIn: 'title' | 'description' | 'section';
  sectionTitle?: string;
  snippet?: string;
}

interface Props {
  categories: Category[];
  onSubcategorySelect: (subcatId: string) => void;
  onTopicSelect: (topicId: string) => void;
}

export default function TopNavbar({ categories, onSubcategorySelect, onTopicSelect }: Props) {
  const { isDark, toggleDarkMode } = useTheme();
  const [showSearch, setShowSearch] = useState(false);
  const [openCat, setOpenCat] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [activeResult, setActiveResult] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const bg = isDark ? '#161b22' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const dropBg = isDark ? '#21262d' : '#ffffff';
  const hover = isDark ? '#30363d' : '#f1f3f4';
  const cardBorder = isDark ? '#30363d' : '#e4e4e7';

  useEffect(() => {
    if (showSearch) { inputRef.current?.focus(); setQuery(''); setActiveResult(0); }
  }, [showSearch]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setShowSearch(true); }
      if (e.key === 'Escape') setShowSearch(false);
      if (showSearch && e.key === 'ArrowDown') { e.preventDefault(); setActiveResult(r => r + 1); }
      if (showSearch && e.key === 'ArrowUp') { e.preventDefault(); setActiveResult(r => Math.max(0, r - 1)); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [showSearch]);

  /* --- Build search results ------------------------------------------- */
  const searchResults: SearchResult[] = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const results: SearchResult[] = [];
    for (const cat of categories) {
      for (const sub of cat.subcategories) {
        for (const topic of sub.topics) {
          if (topic.title.toLowerCase().includes(q)) {
            results.push({ topicId: topic.id, topicTitle: topic.title, subcatId: sub.id, subcatTitle: sub.title, matchIn: 'title' });
            continue;
          }
          if (topic.description?.toLowerCase().includes(q)) {
            results.push({ topicId: topic.id, topicTitle: topic.title, subcatId: sub.id, subcatTitle: sub.title, matchIn: 'description', snippet: topic.description });
            continue;
          }
          for (const section of topic.sections || []) {
            const sectionText = (section.title + ' ' + (section.type !== 'mcq' && section.type !== 'flowchart' ? section.content : '')).toLowerCase();
            if (sectionText.includes(q)) {
              const idx = sectionText.indexOf(q);
              const raw = (section.title + ' ' + section.content);
              const start = Math.max(0, idx - 30);
              const snippet = (start > 0 ? '…' : '') + raw.slice(start, idx + q.length + 60).replace(/\n/g, ' ') + '…';
              results.push({ topicId: topic.id, topicTitle: topic.title, subcatId: sub.id, subcatTitle: sub.title, matchIn: 'section', sectionTitle: section.title, snippet });
              break;
            }
          }
        }
      }
    }
    return results.slice(0, 12);
  }, [query, categories]);

  const handleSelectResult = (result: SearchResult) => {
    onSubcategorySelect(result.subcatId);
    setTimeout(() => onTopicSelect(result.topicId), 0);
    setShowSearch(false);
    setQuery('');
  };

  /* --- Dropdown helpers: delayed close so gap between trigger and dropdown
         doesn't make it flicker shut ------------------------------------ */
  const openDropdown = (catId: string) => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
    setOpenCat(catId);
  };

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenCat(null), 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  };

  /* subcategory icon map */
  const subIcons: Record<string, string> = {
    fundamentals: '📐', 'core-concepts': '⚙️', compose: '🎨',
    networking: '🔌', storage: '💾', default: '📦',
  };

  return (
    <>
      <nav style={{ background: bg, borderBottom: `1px solid ${border}`, position: 'fixed', top: 0, left: 0, right: 0, height: 64, zIndex: 100, display: 'flex', alignItems: 'center', padding: '0 20px', gap: 16, boxShadow: '0 1px 3px rgba(0,0,0,0.07)' }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Image src="/android-logo.png" alt="Android" width={36} height={21} style={{ objectFit: 'contain', display: 'block' }} priority />
          </div>
          <span style={{ fontWeight: 700, fontSize: 17, color: text, letterSpacing: '-0.3px' }}>Android</span>
          <span style={{ background: '#a4de6c', color: '#1b5e20', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20, letterSpacing: '0.3px' }}>Docs</span>
        </Link>

        {/* Category dropdowns */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          {categories.map(cat => (
            <div
              key={cat.id}
              style={{ position: 'relative' }}
              onMouseEnter={() => openDropdown(cat.id)}
              onMouseLeave={scheduleClose}
            >
              <button
                style={{ background: openCat === cat.id ? hover : 'none', border: 'none', cursor: 'pointer', padding: '8px 12px', borderRadius: 8, fontSize: 14, fontWeight: 500, color: text, fontFamily: 'inherit', transition: 'background 0.15s' }}
                onMouseEnter={() => openDropdown(cat.id)}
              >
                {cat.title} <span style={{ fontSize: 9, opacity: 0.6 }}>▾</span>
              </button>

              {/* Invisible bridge fills the 8px gap so mouse can travel without closing */}
              {openCat === cat.id && (
                <div
                  style={{ position: 'absolute', top: '100%', left: 0, right: 0, height: 8, zIndex: 201 }}
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                />
              )}

              {/* Dropdown card */}
              {openCat === cat.id && (
                <div
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                  style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, background: dropBg, border: `1px solid ${cardBorder}`, borderRadius: 14, boxShadow: isDark ? '0 16px 48px rgba(0,0,0,0.45)' : '0 12px 40px rgba(0,0,0,0.12)', zIndex: 200, overflow: 'hidden', minWidth: 560 }}
                >
                  {/* Header */}
                  <div style={{ padding: '14px 20px 10px', borderBottom: `1px solid ${cardBorder}` }}>
                    <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: muted }}>{cat.title}</span>
                  </div>

                  {/* Subcategory cards grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, background: cardBorder }}>
                    {cat.subcategories.map(sub => (
                      <button
                        key={sub.id}
                        onClick={() => { onSubcategorySelect(sub.id); setOpenCat(null); }}
                        style={{ textAlign: 'left', padding: '20px 20px', background: dropBg, border: 'none', cursor: 'pointer', fontFamily: 'inherit', color: text, transition: 'background 0.12s' }}
                        onMouseEnter={e => (e.currentTarget.style.background = hover)}
                        onMouseLeave={e => (e.currentTarget.style.background = dropBg)}
                      >
                        <div style={{ fontSize: 22, marginBottom: 12, lineHeight: 1 }}>
                          {subIcons[sub.id] || subIcons.default}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: text }}>
                          {sub.title}
                        </div>
                        <div style={{ fontSize: 12.5, color: muted, lineHeight: 1.5 }}>
                          {sub.topics?.length ?? 0} topic{sub.topics?.length !== 1 ? 's' : ''} available
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <button
            onClick={() => setShowSearch(true)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: isDark ? '#21262d' : '#f1f3f4', border: `1px solid ${border}`, borderRadius: 8, height: 36, padding: '0 12px', cursor: 'pointer', color: muted, fontSize: 13, fontFamily: 'inherit' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <span>Search…</span>
            <kbd style={{ background: isDark ? '#30363d' : '#e8eaed', borderRadius: 4, padding: '1px 5px', fontSize: 11, fontFamily: 'inherit' }}>⌘K</kbd>
          </button>
          <button
            onClick={toggleDarkMode}
            style={{ background: 'none', border: `1px solid ${border}`, borderRadius: 8, width: 38, height: 38, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDark ? '#fbbf24' : text }}
            onMouseOver={e => (e.currentTarget.style.background = hover)}
            onMouseOut={e => (e.currentTarget.style.background = 'none')}
          >
            {isDark
              ? <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>
              : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
            }
          </button>
        </div>
      </nav>

      {/* Search overlay */}
      {showSearch && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80 }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => setShowSearch(false)} />
          <div style={{ position: 'relative', zIndex: 1, width: '90%', maxWidth: 580, background: bg, border: `1px solid ${border}`, borderRadius: 14, boxShadow: '0 24px 80px rgba(0,0,0,0.4)', overflow: 'hidden' }}>
            {/* Input row */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '14px 18px', borderBottom: `1px solid ${border}` }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={muted} strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input
                ref={inputRef}
                value={query}
                onChange={e => { setQuery(e.target.value); setActiveResult(0); }}
                onKeyDown={e => {
                  if (e.key === 'Enter' && searchResults[activeResult]) { handleSelectResult(searchResults[activeResult]); }
                  if (e.key === 'ArrowDown') { e.preventDefault(); setActiveResult(r => Math.min(r + 1, searchResults.length - 1)); }
                  if (e.key === 'ArrowUp') { e.preventDefault(); setActiveResult(r => Math.max(0, r - 1)); }
                }}
                placeholder="Search topics, sections, keywords…"
                style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: 15, fontFamily: 'inherit', color: text }}
              />
              {query && (
                <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: muted, fontSize: 18, lineHeight: 1, padding: '0 4px' }}>×</button>
              )}
              <kbd style={{ background: isDark ? '#30363d' : '#f1f3f4', border: `1px solid ${border}`, borderRadius: 6, padding: '2px 8px', fontSize: 11, fontFamily: 'inherit', color: muted }}>ESC</kbd>
            </div>

            {/* Results list */}
            <div style={{ maxHeight: 420, overflowY: 'auto' }}>
              {query.trim().length < 2 ? (
                <div style={{ padding: '24px 20px', color: muted, fontSize: 13, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>🔍</div>
                  Type at least 2 characters to search across all topics…
                </div>
              ) : searchResults.length === 0 ? (
                <div style={{ padding: '24px 20px', color: muted, fontSize: 13, textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>😕</div>
                  No results for <strong style={{ color: text }}>&ldquo;{query}&rdquo;</strong>
                </div>
              ) : (
                <div>
                  <div style={{ padding: '8px 18px 4px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: muted }}>
                    {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                  </div>
                  {searchResults.map((result, i) => {
                    const isActive = i === activeResult;
                    const matchIcon = result.matchIn === 'title' ? '📄' : result.matchIn === 'description' ? '📝' : '🔤';
                    return (
                      <button
                        key={`${result.topicId}-${i}`}
                        onClick={() => handleSelectResult(result)}
                        onMouseEnter={() => setActiveResult(i)}
                        style={{
                          width: '100%', textAlign: 'left', background: isActive ? (isDark ? '#21262d' : '#f0fdf4') : 'none',
                          border: 'none', borderBottom: `1px solid ${border}`, cursor: 'pointer',
                          padding: '12px 18px', fontFamily: 'inherit', color: text, display: 'flex', gap: 12, alignItems: 'flex-start',
                        }}
                      >
                        <span style={{ fontSize: 16, flexShrink: 0, marginTop: 1 }}>{matchIcon}</span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3, flexWrap: 'wrap' }}>
                            <span style={{ fontWeight: 600, fontSize: 13.5, color: isActive ? '#4caf50' : text }}>{result.topicTitle}</span>
                            {result.sectionTitle && (
                              <span style={{ fontSize: 11.5, color: muted }}>› {result.sectionTitle}</span>
                            )}
                            <span style={{ fontSize: 11, background: isDark ? '#30363d' : '#e8f5e9', color: isDark ? '#8b949e' : '#2e7d32', padding: '1px 7px', borderRadius: 10, marginLeft: 'auto', flexShrink: 0 }}>
                              {result.subcatTitle}
                            </span>
                          </div>
                          {result.snippet && (
                            <div style={{ fontSize: 12, color: muted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%' }}>
                              {result.snippet}
                            </div>
                          )}
                        </div>
                        {isActive && <span style={{ color: '#4caf50', fontSize: 16, flexShrink: 0 }}>↵</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: '8px 18px', borderTop: `1px solid ${border}`, display: 'flex', gap: 16, fontSize: 11, color: muted }}>
              <span><kbd style={{ background: isDark ? '#30363d' : '#f1f3f4', border: `1px solid ${border}`, borderRadius: 4, padding: '1px 5px', fontFamily: 'inherit' }}>↑↓</kbd> navigate</span>
              <span><kbd style={{ background: isDark ? '#30363d' : '#f1f3f4', border: `1px solid ${border}`, borderRadius: 4, padding: '1px 5px', fontFamily: 'inherit' }}>↵</kbd> open</span>
              <span><kbd style={{ background: isDark ? '#30363d' : '#f1f3f4', border: `1px solid ${border}`, borderRadius: 4, padding: '1px 5px', fontFamily: 'inherit' }}>Esc</kbd> close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
