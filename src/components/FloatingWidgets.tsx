import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Phone, MessageCircle, FileText, ArrowUp } from 'lucide-react';

interface FloatingWidgetsProps {
  onOpenQuoteModal: () => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({ onOpenQuoteModal }) => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Sticky Bottom Conversion Bar */}
      <div className="pb-safe fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#1B3022]/95 backdrop-blur-md border-t border-white/10 p-2.5 px-4 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex-1 py-2.5 bg-[#B68D40] hover:bg-[#9E7934] text-white font-bold rounded-full text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform"
        >
          <Phone className="w-3.5 h-3.5 text-white" />
          <span>Call Tom</span>
        </a>

        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="py-2.5 px-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-full text-xs flex items-center justify-center gap-1 shadow-md active:scale-95 transition-transform"
          aria-label="WhatsApp Us"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          onClick={onOpenQuoteModal}
          className="flex-1 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-xs uppercase tracking-wider text-center flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-transform border border-white/20"
        >
          <FileText className="w-3.5 h-3.5 text-[#B68D40]" />
          <span>Get Quote</span>
        </button>
      </div>

      {/* Desktop Floating Action Badge (Bottom Right) */}
      <div className="hidden lg:flex fixed bottom-8 right-8 z-30 flex-col items-end gap-3">
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 bg-[#1B3022] hover:bg-[#2C4435] text-[#B68D40] rounded-full shadow-xl border border-white/10 transition-all transform hover:-translate-y-1"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Direct Float */}
        <a
          href={COMPANY_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-3 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-full shadow-xl flex items-center gap-2 border border-white/10 transition-all transform hover:-translate-y-1"
        >
          <MessageCircle className="w-4 h-4 text-[#B68D40]" />
          <span className="text-xs uppercase tracking-wider font-semibold">WhatsApp</span>
        </a>

        {/* Floating Instant Quote Trigger */}
        <button
          onClick={onOpenQuoteModal}
          className="px-6 py-3.5 bg-[#B68D40] hover:bg-[#9E7934] text-white font-bold rounded-full shadow-2xl flex items-center gap-2.5 border border-[#B68D40]/30 transition-all transform hover:-translate-y-1 group"
        >
          <FileText className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
          <div className="text-left leading-tight">
            <div className="text-xs font-bold uppercase tracking-wider">Request Free Quote</div>
            <div className="text-[10px] text-white/80 font-medium">1-Hour Turnaround</div>
          </div>
        </button>
      </div>
    </>
  );
};
