
import React, { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

interface MCQData {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface Props { data: MCQData; index: number; }

export default function MCQBlock({ data, index }: Props) {
  const { isDark } = useTheme();
  const [selected, setSelected] = useState<number | null>(null);
  if (!data || !data.question) return null;
  const [showExplanation, setShowExplanation] = useState(false);

  const cardBg = isDark ? '#1e2a1e' : '#fffbf0';
  const cardBorder = isDark ? '#2e5c2e' : '#f59e0b';
  const headerBg = isDark ? '#2e3a1e' : '#fef3c7';
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';

  const getOptionStyle = (i: number) => {
    const base = { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, border: '2px solid transparent', cursor: 'pointer', marginBottom: 6, transition: 'all 0.15s', background: isDark ? '#1a2332' : '#f8f9fa', color: text };
    if (selected === null) return { ...base, borderColor: isDark ? '#30363d' : '#e8eaed' };
    if (i === data.correctIndex) return { ...base, borderColor: '#4caf50', background: isDark ? '#1a2e1a' : '#f0fdf4', color: isDark ? '#a5d6a7' : '#1b5e20' };
    if (i === selected && i !== data.correctIndex) return { ...base, borderColor: '#ef4444', background: isDark ? '#2e1a1a' : '#fff5f5', color: isDark ? '#fca5a5' : '#c62828' };
    return { ...base, borderColor: isDark ? '#30363d' : '#e8eaed', opacity: 0.6 };
  };

  return (
    <div style={{ background: cardBg, border: `1px solid ${cardBorder}`, borderRadius: 12, overflow: 'hidden', margin: '16px 0' }}>
      {/* Header */}
      <div style={{ background: headerBg, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid ${cardBorder}` }}>
        <span style={{ background: '#f59e0b', color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 4 }}>MCQ {index + 1}</span>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#92400e' }}>Multiple Choice Question</span>
      </div>
      <div style={{ padding: '16px' }}>
        <p style={{ fontWeight: 600, fontSize: 15, marginBottom: 14, lineHeight: 1.5, color: text }}>{data.question}</p>
        {data.options.map((opt, i) => (
          <div key={i} style={getOptionStyle(i)} onClick={() => selected === null && setSelected(i)}>
            <span style={{ width: 24, height: 24, borderRadius: '50%', border: `2px solid ${selected !== null && i === data.correctIndex ? '#4caf50' : selected === i ? '#ef4444' : isDark ? '#484f58' : '#dadce0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 12, fontWeight: 700, color: selected !== null && i === data.correctIndex ? '#4caf50' : selected === i ? '#ef4444' : muted }}>
              {String.fromCharCode(65 + i)}
            </span>
            <span style={{ fontSize: 14, lineHeight: 1.5 }}>{opt}</span>
            {selected !== null && i === data.correctIndex && <span style={{ marginLeft: 'auto', color: '#4caf50', fontSize: 16 }}>✓</span>}
            {selected === i && i !== data.correctIndex && <span style={{ marginLeft: 'auto', color: '#ef4444', fontSize: 16 }}>✗</span>}
          </div>
        ))}
        {selected !== null && (
          <div style={{ marginTop: 10 }}>
            <div style={{ padding: '10px 14px', borderRadius: 8, background: selected === data.correctIndex ? (isDark ? '#1a2e1a' : '#f0fdf4') : (isDark ? '#2e1a1a' : '#fff5f5'), border: `1px solid ${selected === data.correctIndex ? '#4caf50' : '#ef4444'}`, marginBottom: 8, fontWeight: 600, color: selected === data.correctIndex ? '#388e3c' : '#c62828', fontSize: 14 }}>
              {selected === data.correctIndex ? '🎉 Correct! Well done.' : `❌ Incorrect. The correct answer is option ${String.fromCharCode(65 + data.correctIndex)}.`}
            </div>
            <button onClick={() => setShowExplanation(!showExplanation)}
              style={{ background: 'none', border: `1px solid ${isDark ? '#30363d' : '#e8eaed'}`, borderRadius: 6, padding: '7px 14px', cursor: 'pointer', fontFamily: 'inherit', fontSize: 13, color: muted, fontWeight: 500 }}>
              {showExplanation ? '▲ Hide' : '▼ Show'} Explanation
            </button>
            {showExplanation && (
              <div style={{ marginTop: 10, padding: '12px 14px', background: isDark ? '#1a2332' : '#f8f9fa', borderRadius: 8, border: `1px solid ${isDark ? '#30363d' : '#e8eaed'}`, fontSize: 14, lineHeight: 1.7, color: text }}>
                <strong style={{ color: isDark ? '#93c5fd' : '#1565c0' }}>Explanation: </strong>{data.explanation}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
