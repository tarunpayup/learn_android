
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useTheme } from '@/hooks/useTheme';
import TopNavbar from '@/components/layout/TopNavbar';
import LeftSidebar from '@/components/layout/LeftSidebar';
import RightSidebar from '@/components/layout/RightSidebar';
import ContentDisplay from '@/components/common/ContentDisplay';
import { ContentData, Category, SubCategory, Topic } from '@/types';

export default function DocsPage() {
  const { isDark } = useTheme();
  const [data, setData] = useState<ContentData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedSubcat, setSelectedSubcat] = useState<SubCategory | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [loading, setLoading] = useState(true);

  const bg = isDark ? '#0d1117' : '#f4f6f8';
  const text = isDark ? '#e2e8f0' : '#202124';
  const muted = isDark ? '#8b949e' : '#6e7680';
  const cardBg = isDark ? '#161b22' : '#ffffff';
  const border = isDark ? '#30363d' : '#e8eaed';

  useEffect(() => {
    fetch('/content/android-basics.json')
      .then(r => r.json())
      .then((json: ContentData) => {
        setData(json);
        setCategories(json.categories);
        // Auto-select first subcategory + first topic
        const firstCat = json.categories[0];
        const firstSub = firstCat?.subcategories[0];
        const firstTopic = firstSub?.topics[0];
        if (firstSub) setSelectedSubcat(firstSub);
        if (firstTopic) setSelectedTopic(firstTopic);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubcategorySelect = (subcatId: string) => {
    for (const cat of categories) {
      const sub = cat.subcategories.find(s => s.id === subcatId);
      if (sub) {
        setSelectedSubcat(sub);
        setSelectedTopic(sub.topics[0] || null);
        return;
      }
    }
  };

  const handleTopicSelect = (topicId: string) => {
    // Search across all subcategories (needed for search results from other subcats)
    for (const cat of categories) {
      for (const sub of cat.subcategories) {
        const topic = sub.topics.find(t => t.id === topicId);
        if (topic) {
          setSelectedSubcat(sub);
          setSelectedTopic(topic);
          window.scrollTo({ top: 0 });
          return;
        }
      }
    }
  };

  const topics = selectedSubcat?.topics || [];
  const headings = selectedTopic?.headings || [];

  return (
    <>
      <Head>
        <title>{selectedTopic ? `${selectedTopic.title} — Android Docs` : 'Android Docs'}</title>
        <meta name="description" content="Learn Android development step by step." />
      </Head>

      <TopNavbar categories={categories} onSubcategorySelect={handleSubcategorySelect} onTopicSelect={handleTopicSelect} />
      <LeftSidebar topics={topics} selectedTopicId={selectedTopic?.id} onTopicSelect={handleTopicSelect} subcategoryTitle={selectedSubcat?.title} />
      <RightSidebar headings={headings} />

      {/* Main content area */}
      <main style={{ marginLeft: 260, marginRight: 256, marginTop: 64, minHeight: 'calc(100vh - 64px)', padding: '36px 48px', background: bg, color: text }}>
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', flexDirection: 'column', gap: 16 }}>
            <div style={{ width: 48, height: 48, border: '4px solid #4caf50', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
            <p style={{ color: muted, fontSize: 15 }}>Loading documentation…</p>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {!loading && !selectedTopic && (
          <div style={{ textAlign: 'center', paddingTop: 80 }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🤖</div>
            <h1 style={{ fontSize: '2rem', color: isDark ? '#81c784' : '#2e7d32', marginBottom: 12 }}>Welcome to Android Docs</h1>
            <p style={{ fontSize: 15, color: muted, maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }}>Select a category from the top menu to start learning Android development.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, maxWidth: 800, margin: '0 auto' }}>
              {categories.map(cat => (
                <div key={cat.id} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 12, padding: '20px', cursor: 'pointer', transition: 'all 0.15s', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
                  onClick={() => handleSubcategorySelect(cat.subcategories[0]?.id)}
                  onMouseOver={e => { const el = e.currentTarget; el.style.transform = 'translateY(-2px)'; el.style.boxShadow = '0 6px 20px rgba(0,0,0,0.12)'; }}
                  onMouseOut={e => { const el = e.currentTarget; el.style.transform = 'none'; el.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)'; }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>📱</div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 700, color: isDark ? '#81c784' : '#2e7d32' }}>{cat.title}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: muted }}>{cat.subcategories.length} subcategories</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {!loading && selectedTopic && (
          <ContentDisplay topic={selectedTopic} />
        )}
      </main>
    </>
  );
}
