import React from 'react';
import { COMPANY_INFO, SERVICES_DATA, TOWNS_COVERAGE } from '../data/companyData';
import { OakleyLogo } from './OakleyLogo';
import { PageId } from '../types';
import { Phone, Mail, Clock, MapPin, ShieldCheck, TreePine, Award, CheckCircle2, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const handleLink = (page: PageId, slug?: string) => {
    onNavigate(page, slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A2F23] text-white pt-16 pb-8 border-t border-[#1A2F23]/20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Top CTA Banner inside Footer - Editorial Card Styling */}
        <div className="bg-[#1B3022] rounded-3xl p-8 md:p-12 mb-16 border border-white/10 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#B68D40]/20 text-[#D8B062] text-[10px] font-bold uppercase tracking-[0.2em] mb-3 border border-[#B68D40]/30">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#B68D40]" />
              100% Free No-Obligation Quotations
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif italic text-white tracking-tight">
              Need a Qualified Tree Surgeon or Garden Specialist?
            </h3>
            <p className="text-stone-300 text-sm mt-2 font-sans">
              Tom and the team at Oakley Trees & Green are ready to assist. Prompt, clean, and local across the West Midlands.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto px-8 py-4 bg-[#B68D40] hover:bg-[#9E7934] text-white font-bold rounded-full text-xs uppercase tracking-widest shadow-lg transition-all transform hover:-translate-y-0.5"
            >
              Get Free Quote
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-xs uppercase tracking-widest border border-white/20 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#B68D40]" />
              Call {COMPANY_INFO.formattedPhone}
            </a>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <OakleyLogo variant="light" size="lg" />
            <p className="text-stone-300 text-sm leading-relaxed max-w-md font-sans">
              Oakley Trees & Green is a professional tree surgery and garden services contractor run by lead certified arborist Tom. We deliver safe tree removals, precision pruning, hedge trimming, and garden clearances for homeowners across the West Midlands.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/5 p-3.5 rounded-2xl border border-white/10 flex items-center gap-2.5">
                <Award className="w-5 h-5 text-[#B68D40] shrink-0" />
                <span className="text-xs text-stone-200 font-semibold">NPTC Qualified Arborist</span>
              </div>
              <div className="bg-white/5 p-3.5 rounded-2xl border border-white/10 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#B68D40] shrink-0" />
                <span className="text-xs text-stone-200 font-semibold">Free No-Obligation Quotes</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-serif italic text-lg mb-4 border-b border-white/10 pb-2 flex items-center gap-2">
              <TreePine className="w-4 h-4 text-[#B68D40]" />
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-300 font-medium">
              <li>
                <button onClick={() => handleLink('home')} className="hover:text-[#B68D40] transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => handleLink('about')} className="hover:text-[#B68D40] transition-colors">About Tom & Team</button>
              </li>
              <li>
                <button onClick={() => handleLink('services')} className="hover:text-[#B68D40] transition-colors">All Services</button>
              </li>
              <li>
                <button onClick={() => handleLink('before-after')} className="hover:text-[#B68D40] transition-colors">Before & After Projects</button>
              </li>
              <li>
                <button onClick={() => handleLink('gallery')} className="hover:text-[#B68D40] transition-colors">Photo Gallery</button>
              </li>
              <li>
                <button onClick={() => handleLink('testimonials')} className="hover:text-[#B68D40] transition-colors">Customer Reviews (5★)</button>
              </li>
              <li>
                <button onClick={() => handleLink('areas-we-cover')} className="hover:text-[#B68D40] transition-colors">Areas We Cover</button>
              </li>
              <li>
                <button onClick={() => handleLink('faq')} className="hover:text-[#B68D40] transition-colors">Frequently Asked Questions</button>
              </li>
              <li>
                <button onClick={() => handleLink('blog')} className="hover:text-[#B68D40] transition-colors">Tree Care Blog & Advice</button>
              </li>
            </ul>
          </div>

          {/* Column 3: Key Tree Services */}
          <div>
            <h4 className="text-white font-serif italic text-lg mb-4 border-b border-white/10 pb-2">
              Tree Services
            </h4>
            <ul className="space-y-2 text-xs text-stone-300 font-medium">
              {SERVICES_DATA.slice(0, 8).map((svc) => (
                <li key={svc.id}>
                  <button 
                    onClick={() => handleLink('service-detail', svc.slug)}
                    className="hover:text-[#B68D40] transition-colors text-left"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Coverage */}
          <div>
            <h4 className="text-white font-serif italic text-lg mb-4 border-b border-white/10 pb-2 flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#B68D40]" />
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B68D40] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-sm">{COMPANY_INFO.formattedPhone}</div>
                  <div className="text-[11px] text-stone-400">Direct line to Tom</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B68D40] shrink-0 mt-0.5" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#B68D40] shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-white">Mon - Sat: 7:00 AM - 7:00 PM</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-2">
                <MapPin className="w-4 h-4 text-[#B68D40] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Primary Coverage</div>
                  <div className="text-[11px] text-stone-400">Birmingham, Solihull, Dudley, Wolverhampton, Walsall, Sutton Coldfield, Coventry & All West Midlands.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.1em] text-white/50 font-medium">
          <div>
            © {new Date().getFullYear()} <span className="text-white font-semibold">{COMPANY_INFO.name}</span>. All rights reserved. Registered Arboricultural & Garden Contractor.
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => handleLink('privacy')} className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={() => handleLink('terms')} className="hover:text-white transition-colors">
              Terms & Conditions
            </button>
            <span>•</span>
            <button onClick={() => handleLink('faq')} className="hover:text-white transition-colors">
              FAQ
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
