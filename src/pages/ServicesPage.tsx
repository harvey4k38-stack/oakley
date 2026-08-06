import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/companyData';
import { PageId } from '../types';
import { CheckCircle2, ArrowRight, TreePine, Filter } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const categories = ['All', 'Tree Surgery', 'Hedge Care', 'Garden Care'];

  const filteredServices = activeTab === 'All' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter((s) => s.category === activeTab);

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      {/* Header Banner */}
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Professional Arboriculture & Gardening
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Our Specialist Services
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            From complex sectional tree removals and crown reductions to formal hedge styling and total garden clearances.
          </p>
        </div>
      </section>

      {/* Services Directory Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-200 no-scrollbar">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider flex items-center gap-1 shrink-0 pr-2">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeTab === cat
                    ? 'bg-emerald-900 text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((svc) => (
              <div 
                key={svc.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={svc.heroImage} 
                      alt={svc.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-emerald-950/80 text-white font-bold text-[10px] uppercase px-3 py-1 rounded-full backdrop-blur-md">
                      {svc.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold font-serif text-emerald-950 mb-2 group-hover:text-emerald-800 transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed mb-4">
                      {svc.shortDescription}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-stone-100">
                      <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">Key Benefits:</div>
                      {svc.benefits.slice(0, 3).map((b, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-xs text-stone-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between gap-2 border-t border-stone-100 mt-4">
                  <button
                    onClick={() => onNavigate('service-detail', svc.slug)}
                    className="text-xs font-bold text-emerald-900 hover:text-amber-600 transition-colors flex items-center gap-1"
                  >
                    Dedicated SEO Page →
                  </button>
                  <button
                    onClick={onOpenQuoteModal}
                    className="px-3.5 py-2 bg-emerald-900 text-white hover:bg-emerald-950 rounded-xl text-xs font-bold transition-colors"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
