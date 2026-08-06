import React, { useState } from 'react';
import { SERVICES_DATA, COMPANY_INFO } from '../data/companyData';
import { ServiceItem, PageId } from '../types';
import { 
  CheckCircle2, 
  Phone, 
  FileText, 
  ShieldCheck, 
  HelpCircle, 
  ArrowRight, 
  ChevronDown, 
  MapPin, 
  Clock, 
  TreePine,
  Sparkles
} from 'lucide-react';

interface IndividualServicePageProps {
  slug: string;
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const IndividualServicePage: React.FC<IndividualServicePageProps> = ({
  slug,
  onNavigate,
  onOpenQuoteModal
}) => {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Find matching service by slug or fallback
  const service: ServiceItem = SERVICES_DATA.find((s) => s.slug === slug) || SERVICES_DATA[0];

  const relatedServices = SERVICES_DATA.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      {/* Service SEO Hero Header */}
      <section className="bg-emerald-950 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.heroImage} 
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3.5 py-1 rounded-full border border-emerald-700">
              {service.category} Specialist
            </span>
            <h1 className="text-4xl sm:text-5xl font-black font-serif text-white">
              {service.title}
            </h1>
            <p className="text-stone-200 text-base sm:text-lg leading-relaxed">
              {service.shortDescription}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-sm shadow-xl flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-emerald-950" />
                <span>Get Free Quote for {service.title}</span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl text-sm border border-white/20 flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call Tom: {COMPANY_INFO.formattedPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Service Content Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left 2 Columns: Deep Explanation */}
            <div className="lg:col-span-2 space-y-12">
              {/* Detailed Description */}
              <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <h2 className="text-2xl font-black font-serif text-emerald-950">
                  Professional {service.title} in the West Midlands
                </h2>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {service.fullDescription}
                </p>

                {service.priceGuide && (
                  <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Estimated Guide Price</span>
                      <div className="text-lg font-black font-serif text-emerald-950">{service.priceGuide}</div>
                    </div>
                    <span className="text-xs text-stone-500 font-medium">Free written site quotes</span>
                  </div>
                )}
              </div>

              {/* What's Included */}
              <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                <h3 className="text-xl font-bold font-serif text-emerald-950">
                  What's Included in Our {service.title} Service
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.whatsIncluded.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Process */}
              <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
                <h3 className="text-xl font-bold font-serif text-emerald-950">
                  Our Step-by-Step {service.title} Process
                </h3>
                <div className="grid gap-4">
                  {service.processSteps.map((step) => (
                    <div key={step.step} className="flex items-start gap-4 p-4 rounded-2xl bg-stone-50 border border-stone-200">
                      <div className="w-8 h-8 rounded-full bg-emerald-900 text-amber-400 font-black text-sm flex items-center justify-center shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-950 text-sm mb-1">{step.title}</h4>
                        <p className="text-stone-600 text-xs leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs Accordion */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold font-serif text-emerald-950 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-emerald-800" />
                    Frequently Asked Questions about {service.title}
                  </h3>
                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => (
                      <div key={idx} className="border border-stone-200 rounded-2xl overflow-hidden">
                        <button
                          onClick={() => setOpenFaqIdx(openFaqIdx === idx ? null : idx)}
                          className="w-full p-4 text-left font-bold text-xs sm:text-sm text-emerald-950 bg-stone-50 hover:bg-emerald-50/50 transition-colors flex items-center justify-between"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform ${openFaqIdx === idx ? 'rotate-180' : ''}`} />
                        </button>
                        {openFaqIdx === idx && (
                          <div className="p-4 bg-white text-stone-600 text-xs leading-relaxed border-t border-stone-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar Widget */}
            <div className="space-y-6">
              {/* Sidebar Quote CTA */}
              <div className="bg-emerald-950 text-white p-6 rounded-3xl border border-emerald-900 shadow-xl space-y-4">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-widest bg-emerald-900 px-3 py-1 rounded-full">
                  Free Site Quote
                </span>
                <h3 className="text-xl font-black font-serif text-white">
                  Get a Free Quote for {service.title}
                </h3>
                <p className="text-stone-300 text-xs leading-relaxed">
                  Send us your details on our contact page or call Tom on 07804 773550 for instant scheduling.
                </p>

                <button
                  onClick={onOpenQuoteModal}
                  className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-xs shadow-lg transition-transform transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  <span>Request a Free Quote</span>
                </button>

                <div className="pt-3 border-t border-emerald-900/80 space-y-2 text-xs text-stone-300">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>NPTC Certified Arborist</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    <span>Same-day response guarantee</span>
                  </div>
                </div>
              </div>

              {/* Related Services */}
              <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-3">
                <h4 className="font-bold font-serif text-emerald-950 text-base border-b border-stone-100 pb-2">
                  Related Services
                </h4>
                {relatedServices.map((rel) => (
                  <button
                    key={rel.id}
                    onClick={() => onNavigate('service-detail', rel.slug)}
                    className="w-full text-left p-3 rounded-xl hover:bg-emerald-50 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <div className="font-bold text-xs text-stone-800 group-hover:text-emerald-900">{rel.title}</div>
                      <div className="text-[10px] text-stone-400">{rel.category}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-emerald-800 group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
