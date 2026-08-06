import React, { useState } from 'react';
import { TOWNS_COVERAGE, COMPANY_INFO } from '../data/companyData';
import { TownCoverage, PageId } from '../types';
import { MapPin, Phone, CheckCircle2, ArrowRight, Truck, Search } from 'lucide-react';

interface AreasWeCoverPageProps {
  slug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const AreasWeCoverPage: React.FC<AreasWeCoverPageProps> = ({
  slug,
  onNavigate,
  onOpenQuoteModal
}) => {
  const [searchTown, setSearchTown] = useState('');

  // Selected Town for deep view if slug provided
  const selectedTown: TownCoverage | undefined = slug 
    ? TOWNS_COVERAGE.find((t) => t.slug === slug) 
    : undefined;

  const filteredTowns = TOWNS_COVERAGE.filter(
    (t) => t.name.toLowerCase().includes(searchTown.toLowerCase()) || t.postcode.toLowerCase().includes(searchTown.toLowerCase())
  );

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      {/* Header Banner */}
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Local Regional Coverage
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            {selectedTown ? `Tree Surgery in ${selectedTown.name}` : 'Areas We Cover across the West Midlands'}
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            {selectedTown
              ? selectedTown.description
              : 'Our mobile arborist units provide fast response times for tree surgery, hedge trimming, and garden care across all surrounding towns.'}
          </p>
        </div>
      </section>

      {/* Selected Town Landing View */}
      {selectedTown ? (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-md space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-100 pb-4">
                <div>
                  <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                    Postcodes Covered: {selectedTown.postcode}
                  </span>
                  <h2 className="text-2xl font-black font-serif text-emerald-950 mt-2">
                    Professional Arborist & Garden Specialist in {selectedTown.name}
                  </h2>
                </div>
                <button
                  onClick={onOpenQuoteModal}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold rounded-xl text-xs shadow-md"
                >
                  Free Site Quote in {selectedTown.name}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                <div>
                  <h3 className="font-bold text-emerald-950 text-sm mb-3">Popular Services in {selectedTown.name}:</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedTown.popularServices.map((svc, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 bg-stone-50 rounded-xl text-xs font-medium text-stone-700 border border-stone-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        <span>{svc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-emerald-950 text-sm mb-3">{selectedTown.name} Area Highlights:</h3>
                  <div className="grid grid-cols-1 gap-2">
                    {selectedTown.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl text-xs font-bold text-emerald-950 border border-emerald-200">
                        <MapPin className="w-4 h-4 text-amber-600" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => onNavigate('areas-we-cover')}
              className="text-xs font-bold text-emerald-900 underline"
            >
              ← Back to All Coverage Towns
            </button>
          </div>
        </section>
      ) : (
        /* Full Town List Section */
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Search Input Filter */}
            <div className="max-w-md mx-auto mb-10 relative">
              <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTown}
                onChange={(e) => setSearchTown(e.target.value)}
                placeholder="Search town or postcode (e.g. Birmingham, B1)..."
                className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-stone-300 text-sm font-medium focus:ring-2 focus:ring-emerald-800 focus:outline-none shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTowns.map((town) => (
                <div 
                  key={town.slug}
                  className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md">
                        {town.postcode}
                      </span>
                      <span className="text-[10px] text-stone-400">{town.distanceFromBase}</span>
                    </div>

                    <h3 className="text-xl font-bold font-serif text-emerald-950 mb-2 group-hover:text-emerald-800 transition-colors">
                      Tree Surgeons in {town.name}
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed mb-4">
                      {town.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                    <button
                      onClick={() => onNavigate('area-detail', town.slug)}
                      className="text-xs font-bold text-emerald-900 group-hover:text-amber-600 transition-colors flex items-center gap-1"
                    >
                      <span>Town Page Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={onOpenQuoteModal}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-emerald-100 text-stone-800 text-xs font-bold rounded-lg transition-colors"
                    >
                      Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
