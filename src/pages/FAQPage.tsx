import React, { useState } from 'react';
import { FAQS_LIST, COMPANY_INFO } from '../data/companyData';
import { HelpCircle, ChevronDown, Search, Phone } from 'lucide-react';

interface FAQPageProps {
  onOpenQuoteModal: () => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onOpenQuoteModal }) => {
  const [searchFaq, setSearchFaq] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filteredFaqs = FAQS_LIST.filter(
    (f) => f.question.toLowerCase().includes(searchFaq.toLowerCase()) || f.answer.toLowerCase().includes(searchFaq.toLowerCase())
  );

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Helpful Answers
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Frequently Asked Questions
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Find immediate answers regarding tree surgery costs, qualifications, council approvals, and waste removal.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Search FAQ */}
          <div className="relative">
            <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFaq}
              onChange={(e) => setSearchFaq(e.target.value)}
              placeholder="Search questions (e.g. quote, qualifications, TPO, waste)..."
              className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-stone-300 text-sm font-medium focus:ring-2 focus:ring-emerald-800 focus:outline-none shadow-sm"
            />
          </div>

          <div className="space-y-4">
            {filteredFaqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                  className="w-full p-5 text-left font-bold text-sm sm:text-base text-emerald-950 hover:bg-emerald-50/50 transition-colors flex items-center justify-between gap-4"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-5 h-5 text-stone-400 transition-transform shrink-0 ${openIdx === idx ? 'rotate-180' : ''}`} />
                </button>
                {openIdx === idx && (
                  <div className="p-5 pt-0 text-stone-600 text-xs sm:text-sm leading-relaxed border-t border-stone-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="bg-emerald-900 text-white p-8 rounded-3xl text-center space-y-4">
            <h3 className="text-xl font-bold font-serif">Have a Question Not Listed Here?</h3>
            <p className="text-stone-200 text-xs sm:text-sm">
              Tom is always happy to offer honest advice over the phone.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-xs flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call {COMPANY_INFO.formattedPhone}
              </a>
              <button
                onClick={onOpenQuoteModal}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-xs border border-white/20"
              >
                Request Site Visit
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
