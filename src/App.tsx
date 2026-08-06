import React, { useState } from 'react';
import { PageId } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { CookieBanner } from './components/CookieBanner';
import { FloatingWidgets } from './components/FloatingWidgets';

// Page Views
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { IndividualServicePage } from './pages/IndividualServicePage';
import { BeforeAfterPage } from './pages/BeforeAfterPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { AreasWeCoverPage } from './pages/AreasWeCoverPage';
import { FAQPage } from './pages/FAQPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyTermsPage } from './pages/PrivacyTermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeSlug, setActiveSlug] = useState<string>('');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  // Smooth scroll to top on page switch
  const handleNavigate = (page: PageId, slug?: string) => {
    setActivePage(page);
    setActiveSlug(slug || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Anyone requesting a quote is sent to the Contact page instead of an in-page quote form.
  const goToContact = () => handleNavigate('contact');

  const renderActivePage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'service-detail':
        return <IndividualServicePage slug={activeSlug} onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'before-after':
        return <BeforeAfterPage onOpenQuoteModal={goToContact} />;
      case 'gallery':
        return <GalleryPage onOpenQuoteModal={goToContact} />;
      case 'testimonials':
        return <TestimonialsPage onOpenQuoteModal={goToContact} />;
      case 'areas-we-cover':
        return <AreasWeCoverPage slug="" onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'area-detail':
        return <AreasWeCoverPage slug={activeSlug} onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'faq':
        return <FAQPage onOpenQuoteModal={goToContact} />;
      case 'blog':
        return <BlogPage slug="" onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'blog-detail':
        return <BlogPage slug={activeSlug} onNavigate={handleNavigate} onOpenQuoteModal={goToContact} />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyTermsPage viewMode="privacy" />;
      case 'terms':
        return <PrivacyTermsPage viewMode="terms" />;
      default:
        return <NotFoundPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-800 antialiased selection:bg-emerald-900 selection:text-amber-400">
      {/* Header Bar Navigation */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenQuoteModal={goToContact}
        onOpenSearch={() => setIsSearchModalOpen(true)}
      />

      {/* Main Page Content */}
      <main className="grow">
        {renderActivePage()}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuoteModal={goToContact}
      />

      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onNavigate={handleNavigate}
      />

      <CookieBanner />

      <FloatingWidgets
        onOpenQuoteModal={goToContact}
      />
    </div>
  );
}
