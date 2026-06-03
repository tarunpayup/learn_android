
import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Topic } from '@/types';

interface Props {
  topics: Topic[];
  selectedTopicId?: string;
  onTopicSelect: (id: string) => void;
  subcategoryTitle?: string;
}

export default function LeftSidebar({ topics, selectedTopicId, onTopicSelect, subcategoryTitle }: Props) {
  const { isDark } = useTheme();
  const bg = isDark ? '#161b22' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const text = isDark ? '#e2e8f0' : '#3c4043';
  const hover = isDark ? '#30363d' : '#f1f3f4';

  return (
    <aside style={{ position: 'fixed', top: 64, left: 0, bottom: 0, width: 260, background: bg, borderRight: `1px solid ${border}`, overflowY: 'auto', zIndex: 50 }}>
      <div style={{ padding: '16px 10px' }}>
        {subcategoryTitle && (
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1.2, color: muted, padding: '4px 10px', marginBottom: 8 }}>
            {subcategoryTitle}
          </div>
        )}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {topics.map(topic => {
            const active = selectedTopicId === topic.id;
            return (
              <button key={topic.id} onClick={() => onTopicSelect(topic.id)}
                style={{ textAlign: 'left', padding: '9px 12px', borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'inherit', background: active ? '#4caf50' : 'none', color: active ? '#ffffff' : text, fontWeight: active ? 600 : 400, fontSize: 14, transition: 'background 0.15s', boxShadow: active ? '0 2px 8px rgba(76,175,80,0.3)' : 'none', lineHeight: 1.4 }}
                onMouseOver={e => { if (!active) e.currentTarget.style.background = hover; }}
                onMouseOut={e => { if (!active) e.currentTarget.style.background = 'none'; }}>
                <div style={{ fontWeight: active ? 600 : 500 }}>{topic.title}</div>
                {topic.description && (
                  <div style={{ fontSize: 11.5, marginTop: 2, opacity: 0.7, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{topic.description}</div>
                )}
              </button>
            );
          })}
          {topics.length === 0 && (
            <p style={{ color: muted, fontSize: 13, padding: '12px 10px', lineHeight: 1.6 }}>← Select a subcategory from the top menu to see topics here.</p>
          )}
        </nav>
      </div>
    </aside>
  );
}
