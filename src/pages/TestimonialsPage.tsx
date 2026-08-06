import React from 'react';
import { TESTIMONIALS_DATA } from '../data/companyData';
import { Star, CheckCircle2, ThumbsUp, Phone } from 'lucide-react';

interface TestimonialsPageProps {
  onOpenQuoteModal: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onOpenQuoteModal }) => {
  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            5-Star Rated Reputation
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Customer Reviews & Testimonials
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Read real feedback from homeowners, estate managers, and local businesses who trust Oakley Trees & Green for reliable arboricultural care.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.map((rev) => (
              <div 
                key={rev.id}
                className="bg-white p-8 rounded-3xl border border-stone-200 shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full font-bold">
                      Verified Client
                    </span>
                  </div>

                  <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic mb-6">
                    "{rev.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-emerald-950 text-sm">{rev.author}</div>
                    <div className="text-xs text-stone-500">{rev.location} • {rev.serviceType}</div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-emerald-900 text-white p-8 rounded-3xl text-center space-y-4">
            <h3 className="text-2xl font-bold font-serif">Experience 5-Star Service Yourself</h3>
            <p className="text-stone-200 text-xs sm:text-sm max-w-xl mx-auto">
              Request a free site quote today and discover why Tom and Oakley Trees & Green have earned top reviews.
            </p>
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-xs shadow-lg"
            >
              Get Your Free Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
