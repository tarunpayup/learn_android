
import React from 'react';
import { useTheme } from '@/hooks/useTheme';
import { Topic, ContentSection } from '@/types';
import CodeBlock from './CodeBlock';
import MCQBlock from './MCQBlock';
import FlowDiagram from './FlowDiagram';

interface Props { topic: Topic; }

function Section({ section, isDark }: { section: ContentSection; isDark: boolean }) {
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('# ')) return <h2 key={i} id={section.id} style={{ fontSize: '1.6rem', fontWeight: 700, color: isDark ? '#81c784' : '#2e7d32', margin: '24px 0 12px' }}>{line.slice(2)}</h2>;
      if (line.startsWith('## ')) return <h3 key={i} style={{ fontSize: '1.25rem', fontWeight: 600, color: isDark ? '#66bb6a' : '#388e3c', margin: '20px 0 10px' }}>{line.slice(3)}</h3>;
      if (line.startsWith('### ')) return <h4 key={i} style={{ fontSize: '1.05rem', fontWeight: 600, color: isDark ? '#aed581' : '#558b2f', margin: '16px 0 8px' }}>{line.slice(4)}</h4>;
      if (line === '') return <br key={i} />;
      if (line.startsWith('- ') || line.startsWith('• ')) {
        return <li key={i} style={{ marginBottom: 6, lineHeight: 1.7, color: text, fontSize: 14.5, marginLeft: 20 }}>{line.slice(2)}</li>;
      }
      return <p key={i} style={{ marginBottom: 10, lineHeight: 1.75, color: text, fontSize: 14.5 }}>{line}</p>;
    });
  };

  if (section.type === 'definition') {
    const bg = isDark ? '#0f2318' : '#f0fdf4';
    const border = isDark ? '#2e5c2e' : '#86efac';
    return (
      <div id={section.id} style={{ background: bg, border: `1px solid ${border}`, borderLeft: '4px solid #4caf50', borderRadius: 10, padding: '20px 20px', margin: '0 0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <span style={{ background: '#4caf50', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase' }}>Definition</span>
          <h2 id={section.id} style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: isDark ? '#86efac' : '#1b5e20' }}>{section.title}</h2>
        </div>
        <div style={{ fontSize: 14.5, lineHeight: 1.75, color: isDark ? '#a7f3d0' : '#2d6a4f' }}>{renderContent(section.content)}</div>
      </div>
    );
  }

  if (section.type === 'example') {
    const bg = isDark ? '#1a1035' : '#f5f3ff';
    const border = isDark ? '#4c3d7a' : '#c4b5fd';
    return (
      <div id={section.id} style={{ background: bg, border: `1px solid ${border}`, borderLeft: '4px solid #7c3aed', borderRadius: 10, padding: '20px', margin: '0 0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <span style={{ background: '#7c3aed', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase' }}>Example</span>
          <h3 id={section.id + '-heading'} style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: isDark ? '#c4b5fd' : '#5b21b6' }}>{section.title}</h3>
        </div>
        {typeof section.content === 'string' && section.content.includes('```') ? (
          (() => {
            const parts = section.content.split('```');
            return parts.map((part, i) => {
              if (i % 2 === 0) return <div key={i} style={{ fontSize: 14.5, lineHeight: 1.75, color: isDark ? '#ddd6fe' : '#3730a3' }}>{renderContent(part)}</div>;
              const lines = part.split('\n');
              const lang = lines[0] || 'kotlin';
              return <CodeBlock key={i} code={lines.slice(1).join('\n')} language={lang} />;
            });
          })()
        ) : (
          <div style={{ fontSize: 14.5, lineHeight: 1.75, color: isDark ? '#ddd6fe' : '#3730a3' }}>{renderContent(typeof section.content === 'string' ? section.content : JSON.stringify(section.content, null, 2))}</div>
        )}
      </div>
    );
  }

  if (section.type === 'code') {
    const codeStr = typeof section.content === 'string' ? section.content : JSON.stringify(section.content, null, 2);
    const langMatch = codeStr.match(/^```(\w+)/);
    const lang = langMatch ? langMatch[1] : 'kotlin';
    const code = codeStr.replace(/^```\w*\n?/, '').replace(/\n?```$/, '');
    return (
      <div id={section.id} style={{ margin: '0 0 20px' }}>
        <h3 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 600, color: isDark ? '#66bb6a' : '#388e3c' }}>{section.title}</h3>
        <CodeBlock code={code} language={lang} />
      </div>
    );
  }

  if (section.type === 'mcq') {
    let mcqData: any = null;
    try {
      mcqData = typeof section.content === 'string' ? JSON.parse(section.content) : section.content;
    } catch {
      // fall through — mcqData stays null
    }
    if (!mcqData || !mcqData.question) {
      return <div style={{ color: '#ef4444', padding: 12, fontSize: 13 }}>⚠ Invalid MCQ data for: {section.title}</div>;
    }
    return (
      <div id={section.id}>
        <MCQBlock data={mcqData} index={0} />
      </div>
    );
  }

  if (section.type === 'flowchart') {
    let flowData: any = null;
    try {
      flowData = typeof section.content === 'string' ? JSON.parse(section.content) : section.content;
    } catch {
      return <div style={{ color: '#ef4444', padding: 12, fontSize: 13 }}>⚠ Invalid flowchart data for: {section.title}</div>;
    }
    if (!flowData) return null;
    return (
      <div id={section.id} style={{ margin: '0 0 20px' }}>
        <h3 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 600, color: isDark ? '#66bb6a' : '#388e3c' }}>{section.title}</h3>
        <FlowDiagram data={flowData} />
      </div>
    );
  }

  if (section.type === 'practice') {
    const bg = isDark ? '#1a1a2e' : '#eff6ff';
    const border = isDark ? '#3730a3' : '#bfdbfe';
    return (
      <div id={section.id} style={{ background: bg, border: `1px solid ${border}`, borderLeft: '4px solid #3b82f6', borderRadius: 10, padding: '20px', margin: '0 0 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <span style={{ background: '#3b82f6', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase' }}>Practice</span>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: isDark ? '#93c5fd' : '#1d4ed8' }}>{section.title}</h3>
        </div>
        <div style={{ fontSize: 14.5, lineHeight: 1.75, color: isDark ? '#bfdbfe' : '#1e3a8a' }}>{renderContent(section.content)}</div>
      </div>
    );
  }

  /* paragraph */
  const bg = isDark ? '#1e1e2e' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';
  return (
    <div id={section.id} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 10, padding: '20px', margin: '0 0 16px', boxShadow: isDark ? 'none' : '0 1px 3px rgba(0,0,0,0.05)' }}>
      <h3 style={{ margin: '0 0 12px', fontSize: '1.05rem', fontWeight: 600, color: isDark ? '#66bb6a' : '#388e3c' }}>{section.title}</h3>
      <div style={{ fontSize: 14.5, lineHeight: 1.75, color: text }}>{renderContent(section.content)}</div>
    </div>
  );
}

export default function ContentDisplay({ topic }: Props) {
  const { isDark } = useTheme();
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const border = isDark ? '#30363d' : '#e8eaed';

  return (
    <article style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Topic header */}
      <div style={{ marginBottom: 32, paddingBottom: 24, borderBottom: `1px solid ${border}` }}>
        <h1 style={{ fontSize: '2.1rem', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.2, color: isDark ? '#a5d6a7' : '#1b5e20' }}>{topic.title}</h1>
        {topic.description && (
          <p style={{ fontSize: 15.5, color: muted, lineHeight: 1.7, margin: 0, maxWidth: 680 }}>{topic.description}</p>
        )}
      </div>

      {/* Sections */}
      <div>
        {topic.sections.map(section => (
          <Section key={section.id} section={section} isDark={isDark} />
        ))}
      </div>

      {/* Related links */}
      {topic.relatedLinks && topic.relatedLinks.length > 0 && (
        <div style={{ marginTop: 40, paddingTop: 24, borderTop: `1px solid ${border}` }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: isDark ? '#8b949e' : '#6e7680', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 14 }}>Related Resources</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {topic.relatedLinks.map((link, i) => (
              <a key={i} href={link.url} target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', background: isDark ? '#1e2a1e' : '#f0fdf4', border: `1px solid ${isDark ? '#2e5c2e' : '#86efac'}`, borderRadius: 8, textDecoration: 'none', color: isDark ? '#86efac' : '#1b5e20', fontSize: 14, fontWeight: 500, transition: 'all 0.15s' }}
                onMouseOver={e => { const el = e.currentTarget; el.style.background = isDark ? '#2e3a2e' : '#dcfce7'; el.style.transform = 'translateY(-1px)'; }}
                onMouseOut={e => { const el = e.currentTarget; el.style.background = isDark ? '#1e2a1e' : '#f0fdf4'; el.style.transform = 'none'; }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                {link.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
