
import React, { useEffect, useState } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { ContentHeading } from '@/types';

interface Props { headings: ContentHeading[]; }

function flattenHeadings(headings: ContentHeading[]): ContentHeading[] {
  const result: ContentHeading[] = [];
  for (const h of headings) {
    result.push(h);
    if (h.children) result.push(...flattenHeadings(h.children));
  }
  return result;
}

export default function RightSidebar({ headings }: Props) {
  const { isDark } = useTheme();
  const [activeId, setActiveId] = useState('');
  const bg = isDark ? '#161b22' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const text = isDark ? '#cbd5e1' : '#3c4043';
  const hover = isDark ? '#30363d' : '#f1f3f4';

  useEffect(() => {
    const flat = flattenHeadings(headings);
    const ids = flat.map(h => h.id);
    const handleScroll = () => {
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 90) current = id;
      }
      if (current) setActiveId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setActiveId(id); }
  };

  const renderList = (items: ContentHeading[], depth = 0): React.ReactNode => (
    <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map(h => (
        <li key={h.id}>
          <button onClick={() => scrollTo(h.id)}
            style={{ display: 'block', width: '100%', textAlign: 'left', padding: `6px 10px 6px ${10 + depth * 12}px`, background: activeId === h.id ? (isDark ? '#1a2e1a' : '#f0fdf4') : 'none', borderLeft: `3px solid ${activeId === h.id ? '#4caf50' : 'transparent'}`, borderRight: 'none', borderTop: 'none', borderBottom: 'none', borderRadius: '0 6px 6px 0', cursor: 'pointer', fontFamily: 'inherit', fontSize: depth === 0 ? 13 : 12, fontWeight: activeId === h.id ? 600 : 400, color: activeId === h.id ? '#388e3c' : text, transition: 'all 0.15s', lineHeight: 1.5 }}
            onMouseOver={e => { if (activeId !== h.id) e.currentTarget.style.background = hover; }}
            onMouseOut={e => { if (activeId !== h.id) e.currentTarget.style.background = 'none'; }}>
            {h.title}
          </button>
          {h.children && h.children.length > 0 && renderList(h.children, depth + 1)}
        </li>
      ))}
    </ul>
  );

  return (
    <aside style={{ position: 'fixed', top: 64, right: 0, bottom: 0, width: 256, background: bg, borderLeft: `1px solid ${border}`, overflowY: 'auto', zIndex: 50 }}>
      <div style={{ padding: '16px 8px' }}>
        <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: muted, padding: '4px 12px', marginBottom: 8 }}>On this page</div>
        {headings.length > 0 ? renderList(headings) : <p style={{ color: muted, fontSize: 12, padding: '0 12px', lineHeight: 1.6 }}>No headings found.</p>}
      </div>
    </aside>
  );
}
