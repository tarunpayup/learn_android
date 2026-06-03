
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/hooks/useTheme';

const features = [
  { icon: '📱', title: 'Android Basics', desc: 'Learn core Android concepts, activity lifecycle, and fundamental components.' },
  { icon: '🏗️', title: 'UI & Layouts', desc: 'Master Jetpack Compose and XML layouts to build beautiful interfaces.' },
  { icon: '🔌', title: 'Networking', desc: 'Connect to REST APIs, handle JSON, and manage network calls efficiently.' },
  { icon: '💾', title: 'Data Storage', desc: 'Persist data with Room, SharedPreferences, and file storage.' },
  { icon: '🧩', title: 'Kotlin & Coroutines', desc: 'Write idiomatic Kotlin with coroutines, flows, and modern patterns.' },
  { icon: '🚀', title: 'Publishing', desc: 'Sign, optimize, and publish your app to the Google Play Store.' },
];

export default function LandingPage() {
  const { isDark, toggleDarkMode } = useTheme();
  const bg = isDark ? '#0d1117' : '#f8f9fa';
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const cardBg = isDark ? '#161b22' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';

  return (
    <>
      <Head>
        <title>Android Docs — Learn Android Development</title>
        <meta name="description" content="Comprehensive Android development documentation with step-by-step tutorials, code examples, and interactive MCQs." />
      </Head>

      <div style={{ minHeight: '100vh', background: bg, color: text, fontFamily: "'Poppins', sans-serif" }}>
        {/* Top bar */}
        <nav style={{ background: isDark ? '#161b22' : '#fff', borderBottom: `1px solid ${border}`, position: 'sticky', top: 0, zIndex: 50, padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Image src="/android-logo.png" alt="Android" width={36} height={21} style={{ objectFit: 'contain' }} priority /></div>
            <span style={{ fontWeight: 700, fontSize: 18, color: text }}>Android</span>
            <span style={{ background: '#a4de6c', color: '#1b5e20', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>Docs</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Link href="/docs" style={{ background: '#4caf50', color: '#fff', padding: '8px 20px', borderRadius: 8, textDecoration: 'none', fontWeight: 600, fontSize: 14, transition: 'background 0.15s' }}>Get Started</Link>
            <button onClick={toggleDarkMode} style={{ background: 'none', border: `1px solid ${border}`, borderRadius: 8, width: 38, height: 38, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isDark ? '#fbbf24' : text }}>
              {isDark
                ? <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>
                : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
              }
            </button>
          </div>
        </nav>

        {/* Hero */}
        <section style={{ background: isDark ? 'linear-gradient(160deg, #0d1117 0%, #1a2e1a 100%)' : 'linear-gradient(160deg, #e8f5e9 0%, #f0fff0 60%, #ffffff 100%)', padding: '80px 32px 100px', textAlign: 'center' }}>
          <div style={{ maxWidth: 780, margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: isDark ? '#1e2a1e' : '#f0fdf4', border: '1px solid #86efac', borderRadius: 20, padding: '6px 14px', marginBottom: 24, fontSize: 13, color: isDark ? '#86efac' : '#1b5e20', fontWeight: 600 }}>
              <span>🆕</span> Updated for Android 15 & Kotlin 2.0
            </div>
            <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 3.5rem)', fontWeight: 800, color: isDark ? '#a5d6a7' : '#1b5e20', lineHeight: 1.15, marginBottom: 20 }}>
              Learn Android<br/>Development
            </h1>
            <p style={{ fontSize: '1.15rem', color: muted, maxWidth: 560, margin: '0 auto 36px', lineHeight: 1.75 }}>
              Comprehensive, beginner-friendly docs with step-by-step examples, interactive quizzes, and real-world code snippets.
            </p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/docs" style={{ background: '#4caf50', color: '#fff', padding: '14px 32px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 16, boxShadow: '0 4px 16px rgba(76,175,80,0.35)', transition: 'all 0.2s' }}>
                Start Learning →
              </Link>
              <Link href="/docs" style={{ background: cardBg, color: text, padding: '14px 32px', borderRadius: 10, textDecoration: 'none', fontWeight: 600, fontSize: 16, border: `1px solid ${border}` }}>
                Browse Topics
              </Link>
            </div>
          </div>
        </section>

        {/* Features grid */}
        <section style={{ padding: '72px 32px', maxWidth: 1080, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.8rem', fontWeight: 700, color: isDark ? '#81c784' : '#2e7d32', marginBottom: 8 }}>Everything you need</h2>
          <p style={{ textAlign: 'center', color: muted, marginBottom: 48, fontSize: 15 }}>From first app to production deployment</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
            {features.map((f, i) => (
              <div key={i} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 14, padding: '24px', transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseOver={e => { const el = e.currentTarget; el.style.transform = 'translateY(-3px)'; el.style.boxShadow = isDark ? '0 8px 24px rgba(0,0,0,0.3)' : '0 8px 24px rgba(0,0,0,0.1)'; el.style.borderColor = '#4caf50'; }}
                onMouseOut={e => { const el = e.currentTarget; el.style.transform = 'none'; el.style.boxShadow = 'none'; el.style.borderColor = border; }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
                <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700, color: isDark ? '#81c784' : '#2e7d32' }}>{f.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: muted, lineHeight: 1.65 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section style={{ background: isDark ? '#161b22' : '#f0fdf4', borderTop: `1px solid ${border}`, borderBottom: `1px solid ${border}`, padding: '64px 32px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: isDark ? '#a5d6a7' : '#1b5e20', marginBottom: 12 }}>Ready to build your first app?</h2>
          <p style={{ color: muted, marginBottom: 28, fontSize: 15 }}>Jump straight into the fundamentals and be writing Android code in minutes.</p>
          <Link href="/docs" style={{ background: '#4caf50', color: '#fff', padding: '14px 36px', borderRadius: 10, textDecoration: 'none', fontWeight: 700, fontSize: 16, boxShadow: '0 4px 16px rgba(76,175,80,0.3)' }}>
            Open Docs →
          </Link>
        </section>

        {/* Footer */}
        <footer style={{ padding: '28px 32px', borderTop: `1px solid ${border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Image src="/android-logo.png" alt="Android" width={28} height={16} style={{ objectFit: 'contain' }} />
            <span style={{ fontWeight: 600, fontSize: 14, color: text }}>Android Docs</span>
          </div>
          <p style={{ margin: 0, color: muted, fontSize: 13 }}>© 2025 Android Docs. Built for learners.</p>
        </footer>
      </div>
    </>
  );
}
