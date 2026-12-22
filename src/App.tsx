import { useEffect } from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Intro from './components/sections/Intro';
import System from './components/sections/System';
import Pricing from './components/sections/Pricing';
import GuideFaq from './components/sections/GuideFaq';
import Reviews from './components/sections/Reviews';
import Contact from './components/sections/Contact';
import { PricePage, SystemPage, SoloPage, GroupPage, ReviewsPage, LocationPage, FaqPage } from './pages/SubPages';
import { RouterProvider, useRoute } from './lib/router';
import { PAGE_META, PHONE_TEL } from './data/seoContent';
import { useProtection } from './hooks/use-protection';

function PageContent() {
  const { path } = useRoute();
  useProtection();

  useEffect(() => {
    const meta = PAGE_META[path];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);
  }, [path]);

  return (
    <div className="bg-holo-black min-h-screen text-white selection:bg-neon-cyan selection:text-black font-pretendard">
      <Navbar />

      <main>
        {path === '/' && (
          <>
            <Hero />
            <Intro />
            <System />
            <Pricing />
            <GuideFaq />
            <Reviews />
            <Contact />
          </>
        )}
        {path === '/price' && <PricePage />}
        {path === '/system' && <SystemPage />}
        {path === '/solo' && <SoloPage />}
        {path === '/group' && <GroupPage />}
        {path === '/reviews' && <ReviewsPage />}
        {path === '/location' && <LocationPage />}
        {path === '/faq' && <FaqPage />}
      </main>

      <Footer />

      {/* Floating Action Buttons for Mobile */}
      <div className="fixed bottom-0 left-0 w-full z-50 md:hidden flex border-t border-white/10">
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex-1 bg-holo-black/95 backdrop-blur-md flex items-center justify-center gap-2 py-4 text-white font-bold text-lg border-r border-white/10 active:bg-neon-cyan/20 transition-colors"
        >
          <Phone size={20} className="text-neon-cyan" />
          전화문의
        </a>
        <a
          href={`sms:${PHONE_TEL}`}
          className="flex-1 bg-holo-black/95 backdrop-blur-md flex items-center justify-center gap-2 py-4 text-white font-bold text-lg active:bg-neon-purple/20 transition-colors"
        >
          <MessageSquare size={20} className="text-neon-purple" />
          문자문의
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <RouterProvider>
      <PageContent />
    </RouterProvider>
  );
}

export default App;