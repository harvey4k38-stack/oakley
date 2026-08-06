import React from 'react';
import { COMPANY_INFO, IMAGES } from '../data/companyData';
import { PageId } from '../types';
import { ShieldCheck, Award, Leaf, CheckCircle2, Phone, FileText, Clock, Heart, Users } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuoteModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const timeline = [
    { year: '2023', title: 'NPTC Arboricultural Certification', desc: 'Tom completed formal City & Guilds & NPTC climbing and chainsaw qualifications in arboriculture.' },
    { year: '2025', title: 'Oakley Trees & Green Founded', desc: 'Launched as an independent local tree surgery specialist dedicated to top-tier workmanship in the West Midlands.' },
    { year: '2026', title: 'First Client Projects', desc: 'Taking on our first jobs for homeowners across the West Midlands, one garden at a time.' },
    { year: 'Present', title: 'A Fresh, Personal Approach', desc: 'Every job is personally overseen by Tom, giving new clients the hands-on care and attention a bigger crew can\'t match.' }
  ];

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      {/* Hero Header */}
      <section className="bg-emerald-950 text-white py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Oakley Trees Arborists"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
              Our Story & Standards
            </span>
            <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
              About Oakley Trees & Green
            </h1>
            <p className="text-stone-200 text-base sm:text-lg mt-3 leading-relaxed">
              Led by certified arborist Tom, Oakley Trees & Green is a trusted, family-oriented arboricultural and garden services contractor built on safety, skill, and outstanding customer care.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Philosophy Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
                Professional Craftsmanship
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-serif text-emerald-950">
                Arboricultural Excellence Rooted in Integrity
              </h2>
              <p className="text-stone-600 text-sm leading-relaxed">
                At Oakley Trees & Green, we treat every tree, hedge, and garden as if it were our own. Whether we are pruning a heritage Oak in a conservation area or safely removing a dangerous storm-damaged Pine near a conservatory, our focus is always on precision, structural safety, and immaculate site cleanup.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <ShieldCheck className="w-6 h-6 text-emerald-800 mb-2" />
                  <h3 className="font-bold text-emerald-950 text-sm">Safety-First Approach</h3>
                  <p className="text-xs text-stone-500 mt-1">Rigorous risk assessments and safety protocol on every job.</p>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <Award className="w-6 h-6 text-emerald-800 mb-2" />
                  <h3 className="font-bold text-emerald-950 text-sm">NPTC Qualified</h3>
                  <p className="text-xs text-stone-500 mt-1">Certified climbing, chainsaw, and rigging operators.</p>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <Users className="w-6 h-6 text-emerald-800 mb-2" />
                  <h3 className="font-bold text-emerald-950 text-sm">Personal Attention</h3>
                  <p className="text-xs text-stone-500 mt-1">Every job is personally overseen by Tom, start to finish.</p>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200">
                  <Leaf className="w-6 h-6 text-emerald-800 mb-2" />
                  <h3 className="font-bold text-emerald-950 text-sm">100% Eco Recycled</h3>
                  <p className="text-xs text-stone-500 mt-1">All wood chippings recycled for garden mulch & biofuel.</p>
                </div>
              </div>
            </div>

            {/* Team / Equipment Image Showcase */}
            <div className="space-y-4">
              <div className="rounded-3xl overflow-hidden border border-stone-200 shadow-xl">
                <img 
                  src={IMAGES.equipment} 
                  alt="Oakley Trees Equipment & Team"
                  referrerPolicy="no-referrer"
                  className="w-full h-80 object-cover"
                />
              </div>

              <div className="bg-emerald-900 text-white p-6 rounded-3xl space-y-2">
                <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">Our Mission Statement</div>
                <p className="text-stone-200 text-xs sm:text-sm leading-relaxed italic">
                  "To deliver premier arboricultural solutions that preserve local tree health, protect human property, and elevate garden beauty through safe work ethics, transparent pricing, and zero site mess."
                </p>
                <div className="text-right text-xs font-bold text-amber-300">— Tom, Lead Arborist & Founder</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Timeline */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-black font-serif text-emerald-950 mt-3">
              A History of Reliability & Workmanship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm relative">
                <div className="text-2xl font-black font-serif text-amber-600 mb-2">{item.year}</div>
                <h3 className="font-bold text-emerald-950 text-base mb-2">{item.title}</h3>
                <p className="text-stone-600 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section className="py-16 bg-emerald-950 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          <h2 className="text-3xl font-black font-serif text-white">
            Ready to Discuss Your Tree or Garden Project?
          </h2>
          <p className="text-stone-300 text-sm">
            Tom is happy to provide expert advice and visit your site for a free quotation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-2xl text-sm shadow-xl"
            >
              Get a Free Quote
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl text-sm border border-white/20 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              Call Tom: {COMPANY_INFO.formattedPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
