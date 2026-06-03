
import React, { useState } from 'react';
import { useTheme } from '@/hooks/useTheme';

/* ─── Types ──────────────────────────────────────────────────────────────── */
export interface FlowNode {
  id: string;
  label: string;
  sublabel?: string;
  type?: 'start' | 'end' | 'process' | 'decision' | 'io' | 'highlight';
  color?: string;
}

export interface FlowEdge {
  from: string;
  to: string;
  label?: string;
  style?: 'solid' | 'dashed';
}

export interface FlowColumn {
  nodes: FlowNode[];
}

export interface FlowDiagramData {
  title?: string;
  description?: string;
  layout: 'vertical' | 'columns';
  /** For vertical layout — ordered array of nodes */
  nodes?: FlowNode[];
  /** For vertical layout — edges between nodes */
  edges?: FlowEdge[];
  /** For columns layout — parallel columns */
  columns?: FlowColumn[];
  columnLabels?: string[];
}

/* ─── Node shape styles ──────────────────────────────────────────────────── */
const shapeStyle = (type: FlowNode['type'], isDark: boolean, active: boolean, customColor?: string): React.CSSProperties => {
  const base: React.CSSProperties = {
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    padding: '10px 18px', fontFamily: 'inherit', cursor: 'default',
    textAlign: 'center', transition: 'all 0.2s', userSelect: 'none',
    lineHeight: 1.35,
  };

  const presets: Record<string, { bg: string; border: string; color: string; br: string | number }> = {
    start:     { bg: '#2e7d32', border: '#1b5e20', color: '#fff', br: 50 },
    end:       { bg: '#1b5e20', border: '#0d3b10', color: '#fff', br: 50 },
    decision:  { bg: isDark ? '#1a2540' : '#eff6ff', border: '#3b82f6', color: isDark ? '#93c5fd' : '#1d4ed8', br: 8 },
    io:        { bg: isDark ? '#261a30' : '#fdf4ff', border: '#a855f7', color: isDark ? '#d8b4fe' : '#6b21a8', br: 8 },
    highlight: { bg: isDark ? '#1e2a1e' : '#f0fdf4', border: '#4caf50', color: isDark ? '#86efac' : '#1b5e20', br: 8 },
    process:   { bg: isDark ? '#1e1e2e' : '#ffffff', border: isDark ? '#30363d' : '#d4d4d8', color: isDark ? '#e2e8f0' : '#18181b', br: 8 },
  };

  const p = presets[type || 'process'];

  if (customColor) {
    return { ...base, background: customColor + (isDark ? '33' : '18'), border: `2px solid ${customColor}`, color: isDark ? '#fff' : '#18181b', borderRadius: 8 };
  }

  return {
    ...base,
    background: active ? p.border : p.bg,
    border: `2px solid ${p.border}`,
    color: active ? '#fff' : p.color,
    borderRadius: type === 'start' || type === 'end' ? '50px' : p.br,
    boxShadow: active ? `0 4px 12px ${p.border}55` : 'none',
    transform: active ? 'scale(1.03)' : 'none',
  };
};

/* ─── Arrow component ────────────────────────────────────────────────────── */
function Arrow({ label, style, isDark }: { label?: string; style?: 'solid' | 'dashed'; isDark: boolean }) {
  const color = isDark ? '#484f58' : '#9aa0a6';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, margin: '2px 0', flexShrink: 0 }}>
      {label && <span style={{ fontSize: 11, color, fontWeight: 500, letterSpacing: 0.3, padding: '0 8px', background: isDark ? '#0d1117' : '#f4f6f8', borderRadius: 10 }}>{label}</span>}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
        <div style={{ width: 2, height: 20, background: style === 'dashed'
          ? `repeating-linear-gradient(to bottom, ${color} 0, ${color} 4px, transparent 4px, transparent 8px)`
          : color }} />
        <svg width="10" height="7" viewBox="0 0 10 7" fill={color}><path d="M5 7L0 0h10z"/></svg>
      </div>
    </div>
  );
}

/* ─── Vertical flow layout ───────────────────────────────────────────────── */
function VerticalFlow({ nodes, edges, isDark }: { nodes: FlowNode[]; edges?: FlowEdge[]; isDark: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const getEdge = (fromId: string) => edges?.find(e => e.from === fromId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0, padding: '8px 0' }}>
      {nodes.map((node, i) => {
        const edge = getEdge(node.id);
        const isActive = activeId === node.id;
        return (
          <React.Fragment key={node.id}>
            <div
              style={{ ...shapeStyle(node.type, isDark, isActive, node.color), minWidth: 180, maxWidth: 280, width: '100%' }}
              onMouseEnter={() => setActiveId(node.id)}
              onMouseLeave={() => setActiveId(null)}
            >
              <span style={{ fontWeight: 700, fontSize: 13.5 }}>{node.label}</span>
              {node.sublabel && <span style={{ fontSize: 11.5, opacity: 0.8, marginTop: 3 }}>{node.sublabel}</span>}
            </div>
            {i < nodes.length - 1 && (
              <Arrow label={edge?.label} style={edge?.style} isDark={isDark} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ─── Columns flow layout ────────────────────────────────────────────────── */
function ColumnsFlow({ columns, columnLabels, isDark }: { columns: FlowColumn[]; columnLabels?: string[]; isDark: boolean }) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const border = isDark ? '#30363d' : '#e4e4e7';
  const labelBg = isDark ? '#21262d' : '#f4f6f8';
  const labelColor = isDark ? '#8b949e' : '#6e7680';

  return (
    <div style={{ overflowX: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, 1fr)`, minWidth: columns.length * 200, border: `1px solid ${border}`, borderRadius: 12, overflow: 'hidden' }}>
        {/* Column labels */}
        {columnLabels?.map((lbl, i) => (
          <div key={i} style={{ background: labelBg, padding: '10px 16px', textAlign: 'center', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, color: labelColor, borderBottom: `1px solid ${border}`, borderRight: i < columns.length - 1 ? `1px solid ${border}` : 'none' }}>
            {lbl}
          </div>
        ))}
        {/* Nodes */}
        {columns.map((col, ci) => (
          <div key={ci} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: '20px 16px', borderRight: ci < columns.length - 1 ? `1px solid ${border}` : 'none' }}>
            {col.nodes.map(node => (
              <div key={node.id}
                style={{ ...shapeStyle(node.type, isDark, activeId === node.id, node.color), width: '100%' }}
                onMouseEnter={() => setActiveId(node.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                <span style={{ fontWeight: 700, fontSize: 12.5 }}>{node.label}</span>
                {node.sublabel && <span style={{ fontSize: 11, opacity: 0.8, marginTop: 3 }}>{node.sublabel}</span>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────── */
export default function FlowDiagram({ data }: { data: FlowDiagramData }) {
  const { isDark } = useTheme();
  const bg = isDark ? '#0f1117' : '#f8f9fa';
  const border = isDark ? '#30363d' : '#e4e4e7';
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';

  return (
    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 12, overflow: 'hidden', margin: '8px 0' }}>
      {/* Header */}
      {(data.title || data.description) && (
        <div style={{ padding: '14px 20px', borderBottom: `1px solid ${border}`, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
          <span style={{ fontSize: 18 }}>📊</span>
          <div>
            {data.title && <div style={{ fontWeight: 700, fontSize: 14, color: text }}>{data.title}</div>}
            {data.description && <div style={{ fontSize: 12.5, color: muted, marginTop: 3 }}>{data.description}</div>}
          </div>
          <div style={{ marginLeft: 'auto', fontSize: 11, color: muted, fontStyle: 'italic' }}>Hover nodes to highlight</div>
        </div>
      )}

      {/* Diagram */}
      <div style={{ padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
        {data.layout === 'vertical' && data.nodes && (
          <VerticalFlow nodes={data.nodes} edges={data.edges} isDark={isDark} />
        )}
        {data.layout === 'columns' && data.columns && (
          <ColumnsFlow columns={data.columns} columnLabels={data.columnLabels} isDark={isDark} />
        )}
      </div>
    </div>
  );
}
