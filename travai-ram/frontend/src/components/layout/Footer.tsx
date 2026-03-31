import { Link } from 'react-router';
import { Navigation, Sparkles } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function Footer() {
  const { theme, lang } = useAppStore();
  const dark = theme === 'dark';
  return (
    <footer
      className="w-full py-16 border-t"
      style={{
        background: dark ? '#080C18' : '#F7F4EF',
        borderColor: dark ? 'rgba(255,255,255,0.08)' : '#E8E4DD',
        color: dark ? '#F7F4EF' : '#0E1320',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="p-2 rounded-lg" style={{ background: dark ? 'rgba(201,169,110,0.12)' : 'rgba(201,169,110,0.15)' }}>
                <Navigation className="w-7 h-7" style={{ color: '#C9A96E' }} />
              </div>
              <span className="text-2xl font-bold tracking-tight">TravAI</span>
            </Link>
            <p className="text-sm" style={{ color: dark ? 'rgba(247,244,239,0.65)' : '#6B6860' }}>
              {lang === 'hi' ? 'AI आधारित यात्रा निर्णय प्रणाली' : 'Your AI Travel Decision System'}
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="transition-colors text-xl" style={{ color: dark ? 'rgba(247,244,239,0.6)' : '#6B6860' }}>𝕏</a>
              <a href="#" className="transition-colors text-xl" style={{ color: dark ? 'rgba(247,244,239,0.6)' : '#6B6860' }}>📷</a>
              <a href="#" className="transition-colors text-xl" style={{ color: dark ? 'rgba(247,244,239,0.6)' : '#6B6860' }}>▶️</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: '#C9A96E' }}>{lang === 'hi' ? 'उत्पाद' : 'Product'}</h4>
            <ul className="space-y-3">
              {[
                { name: lang === 'hi' ? 'होम' : 'Home', path: '/' },
                { name: lang === 'hi' ? 'खोजें' : 'Explore', path: '/explore' },
                { name: lang === 'hi' ? 'AI प्लानर' : 'AI Planner', path: '/assistant' },
                { name: lang === 'hi' ? 'ब्लॉग' : 'Blog', path: '/blog' },
                { name: lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard', path: '/dashboard' },
              ].map(link => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm transition-colors" style={{ color: dark ? 'rgba(247,244,239,0.65)' : '#6B6860' }}>{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: '#C9A96E' }}>{lang === 'hi' ? 'कंपनी' : 'Company'}</h4>
            <ul className="space-y-3">
              {[
                lang === 'hi' ? 'About' : 'About',
                lang === 'hi' ? 'Contact' : 'Contact',
                lang === 'hi' ? 'Help & Support' : 'Help & Support',
                lang === 'hi' ? 'Refer & Earn' : 'Refer & Earn',
              ].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm transition-colors" style={{ color: dark ? 'rgba(247,244,239,0.65)' : '#6B6860' }}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4" style={{ color: '#C9A96E' }}>{lang === 'hi' ? 'कानूनी' : 'Legal'}</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookies'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm transition-colors" style={{ color: dark ? 'rgba(247,244,239,0.65)' : '#6B6860' }}>{item}</a>
                </li>
              ))}
            </ul>
            <p className="text-sm mt-6 flex items-center gap-2" style={{ color: dark ? 'rgba(247,244,239,0.5)' : '#8A867F' }}>
              <Sparkles className="w-4 h-4" style={{ color: '#C9A96E' }} />
              {lang === 'hi' ? 'भारत में प्रेम से बनाया गया' : 'Made with love in India'}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : '#E8E4DD'}` }}>
          <p className="text-sm" style={{ color: dark ? 'rgba(247,244,239,0.5)' : '#8A867F' }}>© 2026 TravAI. All rights reserved.</p>
          <p className="text-sm" style={{ color: dark ? 'rgba(247,244,239,0.5)' : '#8A867F' }}>
            Version 1.3.0 · <a href="#" style={{ color: '#C9A96E' }}>Roadmap</a>
          </p>
        </div>
      </div>
    </footer>
  );
}


