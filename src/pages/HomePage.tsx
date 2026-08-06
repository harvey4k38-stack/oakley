import React, { useState } from 'react';
import { COMPANY_INFO, SERVICES_DATA, BEFORE_AFTER_PROJECTS, TESTIMONIALS_DATA, TOWNS_COVERAGE, IMAGES } from '../data/companyData';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PageId } from '../types';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Phone, 
  FileText, 
  Star, 
  ArrowRight, 
  Truck,
  DollarSign,
  MapPin, 
  ChevronRight, 
  TreePine, 
  Sparkles,
  Users,
  ThumbsUp
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const whyChooseUsCards = [
    { icon: Award, title: 'Qualified Arborists', desc: 'NPTC and City & Guilds trained tree surgeons ensuring arboricultural excellence.' },
    { icon: ShieldCheck, title: 'Safety-First Approach', desc: 'Rigorous risk assessments and safety protocol on every job we take on.' },
    { icon: DollarSign, title: 'Competitive Prices', desc: 'Honest, itemized pricing with 100% free no-obligation written quotes.' },
    { icon: Users, title: 'Personal Attention', desc: 'Every job is personally overseen by Tom, not handed off to a call centre.' },
    { icon: ThumbsUp, title: 'Excellent Service', desc: 'Punctual, polite, and dedicated to leaving your garden cleaner than we found it.' },
    { icon: Star, title: '5-Star Reputation', desc: 'Overwhelmingly positive Google reviews from satisfied homeowners and estates.' },
    { icon: CheckCircle2, title: 'Free Quotations', desc: 'No sales pressure or hidden fees — just honest expert advice from Tom.' }
  ];

  return (
    <div className="font-sans text-[#1A2F23] bg-[#FDFCF9] selection:bg-[#1B3022] selection:text-[#B68D40]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center bg-[#1B3022] overflow-hidden pt-8 pb-16">
        {/* Background Hero Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Oakley Trees & Green Arborist Team"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-25 mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1B3022] via-[#1B3022]/90 to-[#1B3022]/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full py-12">
          <div className="max-w-3xl space-y-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#B68D40] animate-ping"></span>
              <span className="text-[10px] font-bold text-stone-200 uppercase tracking-[0.25em]">
                West Midlands' Newest Certified Arborist
              </span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif italic text-white tracking-tight leading-[1.08]">
              Professional Tree Surgery & <span className="not-italic font-sans text-[#D8B062]">Garden Care</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed font-normal max-w-2xl">
              Certified Arborists providing expert tree care, hedge maintenance and garden clearances for homes and estates across the West Midlands and surrounding areas.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-8 py-4 bg-[#B68D40] hover:bg-[#9E7934] text-white font-bold rounded-full text-xs uppercase tracking-widest shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <FileText className="w-4 h-4 text-white" />
                <span>Get Free Quote</span>
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-xs uppercase tracking-widest border border-white/20 backdrop-blur-md transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#B68D40]" />
                <span>Call Tom: {COMPANY_INFO.formattedPhone}</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs text-stone-300 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B68D40] shrink-0" />
                <span>Fully Qualified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B68D40] shrink-0" />
                <span>NPTC Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B68D40] shrink-0" />
                <span>Friendly Local Service</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#B68D40] shrink-0" />
                <span>Free Quotes</span>
              </div>
              <div className="flex items-center gap-1.5 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#B68D40] shrink-0" />
                <span>Reliable Service</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER BAR */}
      <section className="bg-[#1A2F23] text-white py-12 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-serif italic text-[#B68D40] mb-1">NPTC</div>
              <div className="text-[10px] text-stone-300 font-bold uppercase tracking-[0.2em]">Certified Arborist</div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-serif italic text-[#B68D40] mb-1">1 Hr</div>
              <div className="text-[10px] text-stone-300 font-bold uppercase tracking-[0.2em]">Average Quote Turnaround</div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-serif italic text-[#B68D40] mb-1">100%</div>
              <div className="text-[10px] text-stone-300 font-bold uppercase tracking-[0.2em]">Green Waste Recycled</div>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10">
              <div className="text-3xl sm:text-4xl font-serif italic text-[#B68D40] mb-1">5.0 ★</div>
              <div className="text-[10px] text-stone-300 font-bold uppercase tracking-[0.2em]">Google Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-20 bg-[#FDFCF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.25em] bg-[#F1F3EE] px-4 py-1.5 rounded-full border border-[#1A2F23]/10">
              The Oakley Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1B3022] mt-4">
              Why Homeowners & Estates Trust Oakley Trees
            </h2>
            <p className="text-stone-600 text-sm mt-3 leading-relaxed font-sans">
              We combine traditional British arboricultural standards with state-of-the-art rigging safety equipment and meticulous cleanup procedures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div 
                  key={idx}
                  className="bg-[#F8F9F5] hover:bg-[#F1F3EE] p-6 rounded-3xl border border-[#1A2F23]/10 transition-all duration-300 shadow-sm hover:shadow-md group"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#1B3022] text-[#B68D40] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-md">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-serif italic text-[#1B3022] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-stone-600 text-xs leading-relaxed font-sans">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW GRID */}
      <section className="py-20 bg-[#F8F9F5] border-y border-[#1A2F23]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-14">
            <div>
              <span className="text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.25em] bg-[#E9EBE2] px-4 py-1.5 rounded-full border border-[#1A2F23]/10">
                Professional Services
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1B3022] mt-4">
                Expert Tree Surgery & Garden Care
              </h2>
              <p className="text-stone-600 text-sm mt-2 font-sans">
                Explore detailed process steps, benefits, and instant quote options.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="px-6 py-3.5 bg-[#1B3022] hover:bg-[#2C4435] text-white font-bold rounded-full text-xs uppercase tracking-widest transition-colors shrink-0 flex items-center gap-2"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 text-[#B68D40]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.slice(0, 6).map((svc) => (
              <div 
                key={svc.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#1A2F23]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={svc.heroImage} 
                    alt={svc.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-[#1B3022]/90 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border border-white/10">
                    {svc.category}
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between grow space-y-4">
                  <div>
                    <h3 className="text-xl font-serif italic text-[#1B3022] mb-2 group-hover:text-[#4B5320] transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed line-clamp-3 font-sans">
                      {svc.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#1A2F23]/10">
                    <ul className="space-y-1.5 text-xs text-stone-700 font-sans">
                      {svc.benefits.slice(0, 3).map((b, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B68D40] shrink-0" />
                          <span className="truncate">{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => onNavigate('service-detail', svc.slug)}
                        className="text-xs font-bold uppercase tracking-wider text-[#1B3022] hover:text-[#B68D40] transition-colors flex items-center gap-1"
                      >
                        Read Details →
                      </button>
                      <button
                        onClick={onOpenQuoteModal}
                        className="px-4 py-2 bg-[#F1F3EE] hover:bg-[#E9EBE2] text-[#1B3022] rounded-full text-xs font-bold uppercase tracking-wider transition-colors border border-[#1A2F23]/10"
                      >
                        Free Quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT BEFORE & AFTER PROJECTS */}
      <section className="py-20 bg-[#FDFCF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.25em] bg-[#F1F3EE] px-4 py-1.5 rounded-full border border-[#1A2F23]/10">
              Workmanship Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1B3022] mt-4">
              Recent Before & After Transformations
            </h2>
            <p className="text-stone-600 text-sm mt-3 font-sans">
              Drag the interactive slider on each image below to see our precision tree reductions, hedge trims, and garden clearances.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BEFORE_AFTER_PROJECTS.slice(0, 2).map((proj) => (
              <BeforeAfterSlider key={proj.id} project={proj} />
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('before-after')}
              className="px-8 py-4 bg-[#1B3022] text-white font-bold rounded-full text-xs uppercase tracking-widest hover:bg-[#2C4435] transition-colors inline-flex items-center gap-2 shadow-lg"
            >
              <span>View Full Project Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#B68D40]" />
            </button>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS & TESTIMONIALS */}
      <section className="py-20 bg-[#1A2F23] text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 text-[#B68D40] mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#B68D40]" />
              ))}
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white">
              What Our Clients Say
            </h2>
            <p className="text-stone-300 text-sm mt-2 font-sans">
              Verified reviews from homeowners across the West Midlands.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.slice(0, 3).map((rev) => (
              <div 
                key={rev.id}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1 text-[#B68D40]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#B68D40]" />
                      ))}
                    </div>
                    <span className="text-[10px] bg-white/10 text-stone-200 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      Google Review
                    </span>
                  </div>

                  <p className="text-stone-200 text-xs sm:text-sm leading-relaxed italic font-serif mb-6">
                    "{rev.content}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-sans">
                  <div>
                    <div className="font-bold text-white text-sm">{rev.author}</div>
                    <div className="text-xs text-stone-400">{rev.location} • {rev.serviceType}</div>
                  </div>
                  <CheckCircle2 className="w-5 h-5 text-[#B68D40]" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('testimonials')}
              className="text-xs font-bold uppercase tracking-widest text-[#B68D40] hover:text-amber-300 underline underline-offset-4"
            >
              Read All 5-Star Reviews →
            </button>
          </div>
        </div>
      </section>

      {/* AREAS WE COVER INTERACTIVE MAP SECTION */}
      <section className="py-20 bg-[#F8F9F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] font-bold text-[#4B5320] uppercase tracking-[0.25em] bg-[#E9EBE2] px-4 py-1.5 rounded-full border border-[#1A2F23]/10">
                Local Coverage Area
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1B3022] mt-4">
                Serving the West Midlands & Surrounding Areas
              </h2>
              <p className="text-stone-600 text-sm mt-3 leading-relaxed font-sans">
                Tom and our mobile tree surgery units operate out of the West Midlands, providing rapid response times for scheduled garden maintenance and tree care visits.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">
                {TOWNS_COVERAGE.slice(0, 9).map((town) => (
                  <button
                    key={town.slug}
                    onClick={() => onNavigate('area-detail', town.slug)}
                    className="p-3.5 bg-white rounded-2xl border border-[#1A2F23]/10 text-left hover:border-[#1B3022] hover:bg-[#F1F3EE] transition-all text-xs font-semibold text-[#1B3022] flex items-center justify-between group"
                  >
                    <span>{town.name}</span>
                    <MapPin className="w-3.5 h-3.5 text-[#B68D40] group-hover:scale-110 transition-transform" />
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <button
                  onClick={() => onNavigate('areas-we-cover')}
                  className="px-6 py-3.5 bg-[#1B3022] text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#2C4435] transition-colors inline-flex items-center gap-2"
                >
                  <span>Check Postcode Coverage</span>
                  <ArrowRight className="w-4 h-4 text-[#B68D40]" />
                </button>
              </div>
            </div>

            {/* Simulated Interactive Map Display */}
            <div className="bg-[#1B3022] rounded-3xl p-8 text-white border border-white/10 shadow-xl relative overflow-hidden h-[400px] flex flex-col justify-between">
              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-bold text-[#B68D40] uppercase tracking-[0.2em]">Oakley Coverage Radar</div>
                  <div className="text-lg font-serif italic">West Midlands Radius</div>
                </div>
                <span className="text-[10px] bg-white/10 text-stone-200 px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-white/10">
                  25 Mile Zone
                </span>
              </div>

              {/* Map Canvas Background Graphic */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#B68D40_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              <div className="relative z-10 my-auto grid grid-cols-3 gap-4 text-center">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-serif italic text-[#B68D40] text-lg">Birmingham</div>
                  <div className="text-[10px] text-stone-300">B1 - B4</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-serif italic text-[#B68D40] text-lg">Solihull</div>
                  <div className="text-[10px] text-stone-300">B90 - B92</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="font-serif italic text-[#B68D40] text-lg">Dudley</div>
                  <div className="text-[10px] text-stone-300">DY1 - DY3</div>
                </div>
              </div>

              <div className="relative z-10 bg-white/10 p-4 rounded-2xl border border-white/10 flex items-center justify-between text-xs font-sans">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#B68D40]" />
                  <span>Free Home Site Visits Available Today</span>
                </div>
                <button
                  onClick={onOpenQuoteModal}
                  className="px-4 py-2 bg-[#B68D40] text-white font-bold rounded-full text-xs uppercase tracking-wider hover:bg-[#9E7934] transition-colors"
                >
                  Book Visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CALL TO ACTION BANNER */}
      <section className="py-20 bg-[#1B3022] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#D8B062] text-[10px] font-bold uppercase tracking-[0.2em] border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#B68D40]" />
            Fast 1-Hour Quote Turnaround
          </span>

          <h2 className="text-3xl sm:text-5xl font-serif italic text-white tracking-tight">
            Need a Professional Tree Surgeon?
          </h2>

          <p className="text-stone-300 text-base max-w-2xl mx-auto leading-relaxed font-sans">
            Request your FREE no-obligation quote today. Tom will evaluate your tree or garden requirements and provide a fair, competitive estimate.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenQuoteModal}
              className="w-full sm:w-auto px-8 py-4 bg-[#B68D40] hover:bg-[#9E7934] text-white font-bold rounded-full text-xs uppercase tracking-widest shadow-2xl transition-transform transform hover:-translate-y-0.5"
            >
              Request Free Quote
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-xs uppercase tracking-widest border border-white/20 transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#B68D40]" />
              Call Tom: {COMPANY_INFO.formattedPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
