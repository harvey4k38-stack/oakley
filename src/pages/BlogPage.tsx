import React, { useState } from 'react';
import { BLOG_POSTS, COMPANY_INFO } from '../data/companyData';
import { BlogPost, PageId } from '../types';
import { BookOpen, Clock, ArrowRight, User, Search, Tag, ArrowLeft, Phone } from 'lucide-react';

interface BlogPageProps {
  slug?: string;
  onNavigate: (page: PageId, slug?: string) => void;
  onOpenQuoteModal: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ slug, onNavigate, onOpenQuoteModal }) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Find active article if slug provided
  const activeArticle: BlogPost | undefined = slug 
    ? BLOG_POSTS.find((b) => b.slug === slug) 
    : undefined;

  const filteredPosts = BLOG_POSTS.filter(
    (p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-sans text-stone-800 bg-stone-50">
      <section className="bg-emerald-950 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-emerald-900/80 px-3 py-1 rounded-full border border-emerald-700">
            Arboricultural Knowledge Hub
          </span>
          <h1 className="text-4xl sm:text-5xl font-black font-serif text-white mt-4">
            {activeArticle ? activeArticle.title : 'Tree Care Advice & Guides'}
          </h1>
          <p className="text-stone-200 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            {activeArticle 
              ? `By ${activeArticle.author} • ${activeArticle.date}` 
              : 'Expert tips on tree safety, pruning timing, TPO regulations, hedge maintenance, and garden care.'}
          </p>
        </div>
      </section>

      {activeArticle ? (
        /* Full Article Reader View */
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <button
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-2 text-xs font-bold text-emerald-900 hover:text-amber-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Articles
            </button>

            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-md space-y-6">
              <div className="rounded-2xl overflow-hidden max-h-96">
                <img 
                  src={activeArticle.heroImage} 
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-stone-500 font-medium border-b border-stone-100 pb-4">
                <span className="bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full font-bold">
                  {activeArticle.category}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  {activeArticle.author}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                  {activeArticle.readTime}
                </span>
              </div>

              {/* Main Markdown / Text Content */}
              <div className="prose prose-stone text-stone-700 text-sm sm:text-base leading-relaxed space-y-4 whitespace-pre-line">
                {activeArticle.content}
              </div>

              {/* Article Tags */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-stone-100">
                {activeArticle.tags.map((tag, i) => (
                  <span key={i} className="inline-flex items-center gap-1 text-xs bg-stone-100 text-stone-700 px-3 py-1 rounded-lg">
                    <Tag className="w-3 h-3 text-emerald-700" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-emerald-900 text-white p-8 rounded-3xl text-center space-y-4">
              <h3 className="text-2xl font-bold font-serif">Need Professional Arborist Work on Your Property?</h3>
              <p className="text-stone-200 text-xs sm:text-sm">
                Tom is available for free site visits across the West Midlands.
              </p>
              <button
                onClick={onOpenQuoteModal}
                className="px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black rounded-xl text-xs shadow-lg"
              >
                Request a Free Quote
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Blog Grid List */
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.map((post) => (
                <div 
                  key={post.id}
                  className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={post.heroImage} 
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 bg-emerald-950/80 text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full backdrop-blur-md">
                        {post.category}
                      </div>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-3 text-xs text-stone-400 font-medium">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>

                      <h3 className="text-xl font-bold font-serif text-emerald-950 group-hover:text-emerald-800 transition-colors">
                        {post.title}
                      </h3>

                      <p className="text-stone-600 text-xs leading-relaxed line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-stone-100 mt-4 flex items-center justify-between">
                    <span className="text-xs text-stone-500 font-medium">By {post.author}</span>
                    <button
                      onClick={() => onNavigate('blog-detail', post.slug)}
                      className="text-xs font-bold text-emerald-900 group-hover:text-amber-600 transition-colors flex items-center gap-1"
                    >
                      Read Full Article →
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
