import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/hooks/useTheme';
import { Category } from '@/types';

interface LandingPageProps {
  categories: Category[];
}

export default function LandingPage({ categories }: LandingPageProps) {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-950' : 'bg-white'}`}>
      {/* Hero Section */}
      <section className={`px-8 py-24 text-center ${isDark ? 'bg-gradient-to-br from-gray-900 via-dark-surface to-gray-900 border-b border-gray-800' : 'bg-gradient-to-br from-green-50 via-blue-50 to-white border-b border-gray-200'}`}>
        <div className="max-w-5xl mx-auto">
          <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-android-400 to-android-700 rounded-full flex items-center justify-center shadow-2xl">
            <span className="text-6xl">🤖</span>
          </div>
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            Android Documentation
          </h1>
          <p className={`text-xl md:text-2xl mb-10 opacity-80 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            Master Android development from fundamentals to advanced concepts. Comprehensive guides, examples, and best practices.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/docs">
              <button className="px-8 py-4 bg-gradient-to-r from-android-500 to-android-600 text-white rounded-lg hover:shadow-lg font-bold text-lg transition-all transform hover:scale-105">
                🚀 Start Learning
              </button>
            </Link>
            <a href="https://developer.android.com" target="_blank" rel="noopener noreferrer">
              <button className={`px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 ${
                isDark
                  ? 'bg-gray-800 text-white hover:bg-gray-700 border border-gray-700'
                  : 'bg-gray-100 text-gray-900 hover:bg-gray-200 border border-gray-300'
              }`}>
                📖 Official Docs
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className={`px-8 py-20 ${isDark ? 'bg-dark-surface' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className={`text-4xl font-bold mb-4 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            📚 Learning Paths
          </h2>
          <p className={`text-center mb-16 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Choose your learning journey
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link key={category.id} href={`/docs?category=${category.slug}`}>
                <div className={`p-8 rounded-xl border-2 cursor-pointer transition-all hover:shadow-2xl hover:scale-105 ${
                  isDark
                    ? 'border-gray-700 bg-gray-800 hover:border-android-500 hover:bg-gray-750'
                    : 'border-gray-200 bg-white hover:border-android-500 hover:bg-green-50'
                }`}>
                  <h3 className={`text-2xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {category.title}
                  </h3>
                  <p className={`text-sm mb-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    📌 {category.subcategories.length} subcategories • {category.subcategories.reduce((acc, sub) => acc + (sub.topics?.length || 0), 0)} topics
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.subcategories.slice(0, 3).map((sub) => (
                      <div key={sub.id} className={`text-xs px-3 py-1 rounded-full inline-block font-medium ${
                        isDark 
                          ? 'bg-android-900 text-android-300' 
                          : 'bg-android-100 text-android-800'
                      }`}>
                        {sub.title}
                      </div>
                    ))}
                    {category.subcategories.length > 3 && (
                      <div className={`text-xs px-3 py-1 rounded-full font-medium ${
                        isDark 
                          ? 'text-gray-400 bg-gray-700' 
                          : 'text-gray-600 bg-gray-200'
                      }`}>
                        +{category.subcategories.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`px-8 py-20 ${isDark ? 'bg-gray-900 border-t border-gray-800' : 'bg-white border-t border-gray-200'}`}>
        <div className="max-w-5xl mx-auto">
          <h2 className={`text-4xl font-bold mb-4 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>
            ✨ Why Learn Here?
          </h2>
          <p className={`text-center mb-16 text-lg ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            Everything you need to master Android development
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`p-8 rounded-xl text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className="text-5xl mb-4">📚</div>
              <h3 className={`font-bold text-lg mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Comprehensive
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                From basics to advanced topics with real-world examples
              </p>
            </div>
            <div className={`p-8 rounded-xl text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className="text-5xl mb-4">💻</div>
              <h3 className={`font-bold text-lg mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Interactive
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Code examples, MCQs, and practice exercises
              </p>
            </div>
            <div className={`p-8 rounded-xl text-center transition-all hover:scale-105 ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
              <div className="text-5xl mb-4">🌙</div>
              <h3 className={`font-bold text-lg mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Dark Mode
              </h3>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                Easy on your eyes with light and dark themes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`px-8 py-10 border-t ${isDark ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'} text-center`}>
        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          © 2026 Android Documentation. Built with ❤️ for developers.
        </p>
      </footer>
    </div>
  );
}
