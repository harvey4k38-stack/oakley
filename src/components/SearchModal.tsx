import React, { useState } from 'react';
import { SERVICES_DATA, TOWNS_COVERAGE, BLOG_POSTS, FAQS_LIST } from '../data/companyData';
import { PageId } from '../types';
import { Search, X, TreePine, MapPin, BookOpen, HelpCircle } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, slug?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const handleSelect = (page: PageId, slug?: string) => {
    onClose();
    onNavigate(page, slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredServices = SERVICES_DATA.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.shortDescription.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTowns = TOWNS_COVERAGE.filter(
    (t) => t.name.toLowerCase().includes(query.toLowerCase()) || t.postcode.toLowerCase().includes(query.toLowerCase())
  );

  const filteredBlogs = BLOG_POSTS.filter(
    (b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFaqs = FAQS_LIST.filter(
    (f) => f.question.toLowerCase().includes(query.toLowerCase()) || f.answer.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 sm:pt-24 bg-[#1B3022]/80 backdrop-blur-md animate-in fade-in duration-200 font-sans">
      <div className="bg-[#FDFCF9] w-full max-w-2xl rounded-3xl shadow-2xl border border-[#1A2F23]/10 overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Bar Input */}
        <div className="p-4 sm:p-6 border-b border-[#1A2F23]/10 flex items-center gap-3 bg-[#F8F9F5]">
          <Search className="w-5 h-5 text-[#1B3022] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tree surgery, hedge trimming, towns (e.g. Birmingham), FAQs..."
            className="w-full bg-transparent text-[#1B3022] font-medium text-base focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1B3022] hover:bg-[#E9EBE2] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {query.trim() === '' ? (
            <div className="text-center py-6 text-stone-400 text-sm">
              Type keywords above to search services, coverage areas, guides, and FAQs.
            </div>
          ) : (
            <>
              {/* Services Section */}
              {filteredServices.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <TreePine className="w-4 h-4 text-emerald-700" />
                    Services ({filteredServices.length})
                  </div>
                  <div className="grid gap-2">
                    {filteredServices.map((svc) => (
                      <button
                        key={svc.id}
                        onClick={() => handleSelect('service-detail', svc.slug)}
                        className="text-left p-3 rounded-xl hover:bg-emerald-50 text-stone-800 transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <div className="font-bold text-sm text-emerald-950 group-hover:text-emerald-800">
                            {svc.title}
                          </div>
                          <div className="text-xs text-stone-500 line-clamp-1">{svc.shortDescription}</div>
                        </div>
                        <span className="text-xs text-emerald-700 font-semibold group-hover:translate-x-1 transition-transform">
                          View →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Coverage Towns Section */}
              {filteredTowns.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    Areas We Cover ({filteredTowns.length})
                  </div>
                  <div className="grid gap-2">
                    {filteredTowns.map((town) => (
                      <button
                        key={town.slug}
                        onClick={() => handleSelect('area-detail', town.slug)}
                        className="text-left p-3 rounded-xl hover:bg-emerald-50 text-stone-800 transition-colors flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-sm text-emerald-950">Tree Surgeons in {town.name}</div>
                          <div className="text-xs text-stone-500">Postcodes: {town.postcode}</div>
                        </div>
                        <span className="text-xs text-emerald-700 font-semibold">View Area →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Blog Articles */}
              {filteredBlogs.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-700" />
                    Tree Care Advice & Blog ({filteredBlogs.length})
                  </div>
                  <div className="grid gap-2">
                    {filteredBlogs.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => handleSelect('blog-detail', b.slug)}
                        className="text-left p-3 rounded-xl hover:bg-emerald-50 text-stone-800 transition-colors flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-sm text-emerald-950">{b.title}</div>
                          <div className="text-xs text-stone-500 line-clamp-1">{b.excerpt}</div>
                        </div>
                        <span className="text-xs text-emerald-700 font-semibold">Read →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* FAQs */}
              {filteredFaqs.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-emerald-700" />
                    FAQs ({filteredFaqs.length})
                  </div>
                  <div className="grid gap-2">
                    {filteredFaqs.map((faq, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSelect('faq')}
                        className="text-left p-3 rounded-xl hover:bg-emerald-50 text-stone-800 transition-colors"
                      >
                        <div className="font-bold text-sm text-emerald-950">{faq.question}</div>
                        <div className="text-xs text-stone-600 mt-1">{faq.answer}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredServices.length === 0 &&
                filteredTowns.length === 0 &&
                filteredBlogs.length === 0 &&
                filteredFaqs.length === 0 && (
                  <div className="text-center py-8 text-stone-500 text-sm">
                    No matching results found for "{query}". Try searching for "removal", "hedge", "Birmingham", or "cost".
                  </div>
                )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
