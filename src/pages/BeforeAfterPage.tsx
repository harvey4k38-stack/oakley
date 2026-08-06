import React from 'react';
import { BEFORE_AFTER_PROJECTS } from '../data/companyData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PageId } from '../types';
import { FileText, Phone } from 'lucide-react';

interface BeforeAfterPageProps {
  onOpenQuoteModal: () => void;
}

export const BeforeAfterPage: React.FC<BeforeAfterPageProps> = ({ onOpenQuoteModal }) => {
  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Proven Results
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Before & After Comparison Gallery
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Drag the interactive comparison handle on each project below to see our tree reductions, crown lifts, hedge reshaping, and garden clearances.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BEFORE_AFTER_PROJECTS.map((proj) => (
              <BeforeAfterSlider key={proj.id} project={proj} />
            ))}
          </div>

          <div className="mt-16 bg-emerald-900 text-white p-8 rounded-3xl text-center space-y-4">
            <h3 className="text-2xl font-bold font-serif">Have an Overgrown Tree or Hedge Requiring Attention?</h3>
            <p className="text-stone-200 text-xs sm:text-sm max-w-xl mx-auto">
              We provide free written site quotes with guaranteed 100% waste clearance on every job.
            </p>
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-xs shadow-lg"
            >
              Request Free Quote Today
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
