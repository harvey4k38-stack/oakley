import React, { useState } from 'react';
import { IMAGES } from '../data/companyData';
import { X, ZoomIn, Filter } from 'lucide-react';

interface GalleryPageProps {
  onOpenQuoteModal: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenQuoteModal }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    { id: 1, category: 'Tree Surgery', title: 'Oak Tree Crown Reduction', location: 'Birmingham', src: IMAGES.hero },
    { id: 2, category: 'Tree Removal', title: 'Sectional Pine Dismantling', location: 'Dudley', src: IMAGES.treeRemoval },
    { id: 3, category: 'Hedge Trimming', title: 'Formal Yew Hedge Sculpting', location: 'Solihull', src: IMAGES.hedgeTrimming },
    { id: 4, category: 'Garden Clearances', title: 'Jungle Overgrowth Reclamation', location: 'West Bromwich', src: IMAGES.gardenClearance },
    { id: 5, category: 'Tree Surgery', title: 'Mature Oak Health & Hazard Survey', location: 'Sutton Coldfield', src: IMAGES.commercial },
    { id: 6, category: 'Domestic Projects', title: 'Pristine Lawn & Border Edge Care', location: 'Halesowen', src: IMAGES.gardenPristine },
    { id: 7, category: 'Deadwood Removal', title: 'Storm Damage Bough Clearance', location: 'Wolverhampton', src: IMAGES.emergency },
    { id: 8, category: 'Tree Surgery', title: 'Crown Thinning & Deadwooding', location: 'Walsall', src: IMAGES.treeSurgery },
    { id: 9, category: 'Hedge Trimming', title: 'Conifer Height Scaling', location: 'Coventry', src: IMAGES.hedgeTrimming }
  ];

  const categories = ['All', 'Tree Surgery', 'Tree Removal', 'Garden Clearances', 'Hedge Trimming', 'Domestic Projects'];

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Workmanship Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            Photo Gallery
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Browse high-resolution photographs of our certified tree surgery, hedge maintenance, and garden clearances.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-stone-200 no-scrollbar">
            <span className="text-xs font-bold text-stone-400 uppercase tracking-wider shrink-0 pr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5" /> Category:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  activeFilter === cat
                    ? 'bg-emerald-900 text-white shadow-md'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedImage(item.src)}
                className="group relative rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-md cursor-pointer h-72"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between">
                  <div className="self-end p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-2.5 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold font-serif text-white mt-1">{item.title}</h3>
                    <p className="text-xs text-stone-300">{item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="Expanded view"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl border border-white/20 object-contain"
          />
        </div>
      )}
    </div>
  );
};
