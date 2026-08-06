import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { COMPANY_INFO, SERVICES_DATA, TOWNS_COVERAGE } from '../data/companyData';
import { OakleyLogo } from './OakleyLogo';
import { PageId } from '../types';
import { 
  Phone, 
  Mail, 
  Clock, 
  ChevronDown, 
  Search, 
  Menu, 
  X, 
  ShieldCheck, 
  TreePine, 
  MapPin, 
  FileText,
  Award
} from 'lucide-react';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  onNavigate,
  onOpenQuoteModal,
  onOpenSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [townsDropdownOpen, setTownsDropdownOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const [drawerTop, setDrawerTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll while the full-screen mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Position the mobile drawer right below the nav bar's actual rendered position,
  // since the nav can be either in-flow (below the banner) or stuck at the top.
  useLayoutEffect(() => {
    if (mobileMenuOpen && navRef.current) {
      setDrawerTop(navRef.current.getBoundingClientRect().bottom);
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (page: PageId, slug?: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setTownsDropdownOpen(false);
    onNavigate(page, slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full font-sans">
      {/* Top Banner Bar — scrolls away with the page, not sticky */}
      <div className="pt-safe bg-[#1B3022] text-white text-xs border-b border-white/10 py-2.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 flex-wrap justify-center sm:justify-start">
            <a 
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-bold text-[#B68D40] hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 animate-pulse text-[#B68D40]" />
              <span className="tracking-wide">{COMPANY_INFO.formattedPhone}</span>
            </a>
            <span className="hidden md:inline text-white/20">|</span>
            <a 
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden md:inline-flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B68D40]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="hidden lg:inline text-white/20">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-stone-300">
              <Clock className="w-3.5 h-3.5 text-[#B68D40]" />
              <span>Mon-Sat 7am-7pm</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden xl:inline-flex items-center gap-1 text-[11px] text-stone-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B68D40]" />
              NPTC Certified Arborist
            </span>
            <button
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 text-stone-200 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors text-xs uppercase tracking-wider font-semibold border border-white/10"
            >
              <Search className="w-3.5 h-3.5 text-[#B68D40]" />
              <span>Search Services</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar — this is the part that stays pinned while scrolling */}
      <nav ref={navRef} className={`pt-safe sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FDFCF9]/95 backdrop-blur-md shadow-md py-3.5 border-b border-[#1A2F23]/10'
          : 'bg-[#FDFCF9] py-4 border-b border-[#1A2F23]/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')}
            className="text-left focus:outline-none group"
            aria-label="Oakley Trees & Green Home"
          >
            <OakleyLogo variant="color" size="md" />
          </button>

          {/* Desktop Navigation Links - Editorial Uppercase Tracking */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2 text-[#4B5320] font-semibold text-xs uppercase tracking-widest">
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                activePage === 'home' 
                  ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                  : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                activePage === 'about' 
                  ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                  : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
              }`}
            >
              About
            </button>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavClick('services')}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full transition-colors ${
                  activePage === 'services' || activePage === 'service-detail'
                    ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                    : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-[#FDFCF9] rounded-2xl shadow-xl border border-[#1A2F23]/10 p-2.5 grid gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.2em] flex items-center gap-1">
                    <TreePine className="w-3.5 h-3.5 text-[#B68D40]" />
                    All Specialized Services
                  </div>
                  {SERVICES_DATA.slice(0, 8).map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => handleNavClick('service-detail', svc.slug)}
                      className="text-left px-3 py-2 rounded-xl hover:bg-[#F1F3EE] text-[#1B3022] hover:text-[#1B3022] transition-colors text-xs font-medium flex items-center justify-between normal-case tracking-normal group"
                    >
                      <span className="font-serif italic text-sm">{svc.title}</span>
                      {svc.isPopular && (
                        <span className="text-[10px] bg-[#B68D40]/20 text-[#B68D40] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Popular</span>
                      )}
                    </button>
                  ))}
                  <div className="border-t border-[#1A2F23]/10 pt-2 mt-1">
                    <button
                      onClick={() => handleNavClick('services')}
                      className="w-full text-center py-2.5 bg-[#1B3022] text-white rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#2C4435] transition-colors"
                    >
                      View All Services →
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Gallery / Before & After Dropdown */}
            <button
              onClick={() => handleNavClick('before-after')}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                activePage === 'before-after' 
                  ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                  : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
              }`}
            >
              Projects
            </button>

            <button
              onClick={() => handleNavClick('gallery')}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                activePage === 'gallery' 
                  ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                  : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
              }`}
            >
              Gallery
            </button>

            {/* Areas We Cover Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setTownsDropdownOpen(true)}
              onMouseLeave={() => setTownsDropdownOpen(false)}
            >
              <button
                onClick={() => handleNavClick('areas-we-cover')}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full transition-colors ${
                  activePage === 'areas-we-cover' || activePage === 'area-detail'
                    ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                    : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
                }`}
              >
                <span>Coverage</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${townsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {townsDropdownOpen && (
                <div className="absolute top-full left-0 w-72 bg-[#FDFCF9] rounded-2xl shadow-xl border border-[#1A2F23]/10 p-2.5 grid gap-1 z-50">
                  <div className="px-3 py-1.5 text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.2em] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B68D40]" />
                    West Midlands Towns
                  </div>
                  {TOWNS_COVERAGE.slice(0, 6).map((town) => (
                    <button
                      key={town.slug}
                      onClick={() => handleNavClick('area-detail', town.slug)}
                      className="text-left px-3 py-1.5 rounded-xl hover:bg-[#F1F3EE] text-[#1B3022] transition-colors text-xs font-medium flex items-center justify-between normal-case tracking-normal"
                    >
                      <span>Tree Surgeons in {town.name}</span>
                      <span className="text-[10px] text-stone-400">{town.postcode.split(',')[0]}</span>
                    </button>
                  ))}
                  <div className="border-t border-[#1A2F23]/10 pt-2 mt-1">
                    <button
                      onClick={() => handleNavClick('areas-we-cover')}
                      className="w-full text-center py-2 text-[#1B3022] hover:bg-[#E9EBE2] rounded-full text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                      View Area Map →
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNavClick('contact')}
              className={`px-3.5 py-2 rounded-full transition-colors ${
                activePage === 'contact' 
                  ? 'text-[#1B3022] font-bold bg-[#E9EBE2]' 
                  : 'hover:text-[#1B3022] hover:bg-[#F8F9F5]'
              }`}
            >
              Contact
            </button>
          </div>

          {/* Desktop Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-[#1A2F23]/20 hover:border-[#1B3022] text-[#1B3022] font-bold text-xs transition-all hover:bg-[#F1F3EE]"
            >
              <Phone className="w-3.5 h-3.5 text-[#B68D40]" />
              <span className="tracking-wide">{COMPANY_INFO.formattedPhone}</span>
            </a>

            <button
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1B3022] hover:bg-[#2C4435] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              <FileText className="w-3.5 h-3.5 text-[#B68D40]" />
              <span>Request Quote</span>
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={COMPANY_INFO.phoneHref}
              className="p-2.5 rounded-full bg-[#1B3022] text-white hover:bg-[#2C4435] transition-colors"
              aria-label="Call Tom Now"
            >
              <Phone className="w-4 h-4 text-[#B68D40]" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full text-[#1B3022] hover:bg-[#E9EBE2] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div
          style={{ top: drawerTop }}
          className="pb-safe lg:hidden fixed inset-x-0 bottom-0 bg-white z-50 overflow-y-auto border-t border-stone-200 animate-in fade-in duration-200 p-6 flex flex-col justify-between"
        >
          <div className="grid gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'home' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => handleNavClick('about')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'about' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              About Oakley Trees
            </button>

            <button
              onClick={() => handleNavClick('services')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'services' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              Services
            </button>

            <button
              onClick={() => handleNavClick('before-after')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'before-after' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              Before & After Projects
            </button>

            <button
              onClick={() => handleNavClick('gallery')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'gallery' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              Photo Gallery
            </button>

            <button
              onClick={() => handleNavClick('areas-we-cover')}
              className={`text-left px-4 py-3 rounded-xl font-bold text-base transition-colors ${
                activePage === 'areas-we-cover' ? 'bg-emerald-900 text-white' : 'text-stone-800 hover:bg-stone-100'
              }`}
            >
              Areas We Cover
            </button>

            <button
              onClick={() => handleNavClick('testimonials')}
              className="text-left px-4 py-3 rounded-xl font-medium text-stone-800 hover:bg-stone-100"
            >
              Reviews & Testimonials
            </button>

            <button
              onClick={() => handleNavClick('faq')}
              className="text-left px-4 py-3 rounded-xl font-medium text-stone-800 hover:bg-stone-100"
            >
              FAQs
            </button>

            <button
              onClick={() => handleNavClick('blog')}
              className="text-left px-4 py-3 rounded-xl font-medium text-stone-800 hover:bg-stone-100"
            >
              Tree Care Blog
            </button>

            <button
              onClick={() => handleNavClick('contact')}
              className="text-left px-4 py-3 rounded-xl font-medium text-stone-800 hover:bg-stone-100"
            >
              Contact Us
            </button>
          </div>

          <div className="pt-6 border-t border-stone-200 grid gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full py-3.5 bg-emerald-900 text-white rounded-xl font-bold text-center shadow-md flex items-center justify-center gap-2"
            >
              <FileText className="w-5 h-5 text-amber-400" />
              Request a Free Quote
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full py-3.5 bg-stone-100 text-emerald-950 rounded-xl font-bold text-center border border-stone-300 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5 text-emerald-700" />
              Call Tom: {COMPANY_INFO.formattedPhone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
