
import React, { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

interface Props { code: string; language?: string; }

export default function CodeBlock({ code, language = 'kotlin' }: Props) {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const lines = code.trim().split('\n');

  const copy = async () => {
    await navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const bg = isDark ? '#0d1117' : '#1e1e1e';
  const headerBg = isDark ? '#161b22' : '#2d2d2d';
  const borderColor = isDark ? '#30363d' : '#444';

  return (
    <div style={{ borderRadius: 10, overflow: 'hidden', border: `1px solid ${borderColor}`, margin: '16px 0' }}>
      {/* Header */}
      <div style={{ background: headerBg, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ background: '#4caf50', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>{language}</span>
          <span style={{ color: '#8b949e', fontSize: 12 }}>{lines.length} lines</span>
        </div>
        <button onClick={copy}
          style={{ background: copied ? '#2e7d32' : '#30363d', border: 'none', color: copied ? '#a5d6a7' : '#8b949e', borderRadius: 6, padding: '5px 12px', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 600, transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 5 }}>
          {copied
            ? <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12"/></svg> Copied!</>
            : <><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg> Copy</>
          }
        </button>
      </div>
      {/* Code */}
      <div style={{ background: bg, overflow: 'auto', maxHeight: 460 }}>
        <pre style={{ margin: 0, padding: '16px', display: 'flex', gap: 0 }}>
          {/* Line numbers */}
          <div style={{ userSelect: 'none', color: '#484f58', textAlign: 'right', paddingRight: 16, borderRight: '1px solid #30363d', marginRight: 16, minWidth: 32, flexShrink: 0 }}>
            {lines.map((_, i) => <div key={i} style={{ lineHeight: '1.6', fontSize: 13 }}>{i + 1}</div>)}
          </div>
          {/* Code */}
          <code style={{ color: '#e2e8f0', fontFamily: "'Fira Mono', 'Courier New', monospace", fontSize: 13, lineHeight: 1.6, flex: 1, whiteSpace: 'pre' }}>
            {code.trim()}
          </code>
        </pre>
      </div>
    </div>
  );
}
