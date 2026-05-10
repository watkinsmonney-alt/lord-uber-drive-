import React, { useState } from 'react';
import { BlogPost } from '../types';
import { getBlogs } from '../services/db';
import { BookOpen, Calendar, User, Clock, ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';

interface BlogPageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ language, setTab }) => {
  const [blogs, setBlogs] = useState<BlogPost[]>(() => getBlogs());
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [blogCategory, setBlogCategory] = useState<'all' | 'Guides' | 'Vehicles' | 'Earnings'>('all');

  const filteredBlogs = blogs.filter((post) => {
    const matchesCat = blogCategory === 'all' || post.category === blogCategory;
    return post.published && matchesCat;
  });

  const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Render article reader
  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans animate-fade-in" id="blog-reader-mode">
        
        {/* Back navigation */}
        <button
          onClick={() => setSelectedPost(null)}
          className="flex items-center space-x-1.5 text-xs font-bold text-neutral-500 hover:text-amber-600 transition-colors mb-6 uppercase tracking-wider"
        >
          <ArrowLeft size={14} />
          <span>Back to Articles</span>
        </button>

        <article className="space-y-8 bg-white border border-neutral-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          
          {/* Header metadata */}
          <div className="space-y-4">
            <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              {selectedPost.category}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-neutral-950 leading-tight">
              {selectedPost.title}
            </h1>
            <p className="text-neutral-505 text-sm sm:text-base italic leading-relaxed text-neutral-600 border-l-2 border-amber-500 pl-4">
              {selectedPost.summary}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-450 border-y border-neutral-100 py-3 mt-4">
              <span className="flex items-center space-x-1">
                <User size={12} className="text-amber-500" />
                <span className="font-semibold text-neutral-700">{selectedPost.author}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar size={12} />
                <span>{formatDate(selectedPost.createdAt)}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Clock size={12} />
                <span>{selectedPost.readTime}</span>
              </span>
            </div>
          </div>

          {/* Full body (Render preloaded Markdown lines nicely) */}
          <div className="text-xs sm:text-sm text-neutral-850 leading-relaxed space-y-6">
            {selectedPost.content.split('\n\n').map((para, pIdx) => {
              if (para.startsWith('### ')) {
                return (
                  <h3 key={pIdx} className="text-lg sm:text-xl font-bold text-neutral-900 pt-4">
                    {para.replace('### ', '')}
                  </h3>
                );
              }
              if (para.startsWith('#### ')) {
                return (
                  <h4 key={pIdx} className="font-bold text-neutral-950 text-sm sm:text-base">
                    {para.replace('#### ', '')}
                  </h4>
                );
              }
              if (para.startsWith('* ')) {
                return (
                  <ul key={pIdx} className="list-disc pl-5 space-y-1.5 text-neutral-650">
                    {para.split('\n').map((line, lIdx) => (
                      <li key={lIdx}>{line.replace('* ', '')}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={pIdx} className="text-neutral-650">{para}</p>;
            })}
          </div>

          <div className="border-t border-neutral-150 pt-8 flex justify-between items-center bg-neutral-50 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 p-6 sm:p-10 rounded-b-3xl">
            <div className="space-y-1">
              <h5 className="font-bold text-neutral-950 text-sm leading-none">Ready to earn?</h5>
              <p className="text-xs text-neutral-500">Sign up in minutes to access the drivers hub.</p>
            </div>
            <button
              onClick={() => { setTab('signup'); setSelectedPost(null); }}
              className="bg-amber-500 font-extrabold text-xs px-5 py-2.5 rounded-xl hover:bg-amber-400 text-black flex items-center space-x-1.5 transition-colors shadow-sm"
            >
              <span>Onboard Today</span>
              <ArrowRight size={12} />
            </button>
          </div>

        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans" id="blog-catalog-page">
      
      {/* Intro Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center space-x-1 bg-amber-100 text-amber-700 px-3 py-1 text-xs font-bold uppercase rounded-full">
          <BookOpen size={12} />
          <span>SEO Articles & Driving Guides</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-none">
          {language === 'en' ? 'Uber Ghana Drivers Blog' : 'Drivers Blog ne Guides'}
        </h1>
        <p className="text-neutral-500 text-xs sm:text-sm max-w-2xl mx-auto">
          {language === 'en'
            ? "Stay informed on localized fuel saving strategies, hot driving zones in Accra and Kumasi, and updates directly from our corporate partners."
            : "Sua afotu, car ho sika akonta, ne kwan fɛfɛɛfɛ a adriver kuta kɔ sika pii mu kejetia anaa East Legon."}
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex justify-center space-x-2 border-b border-neutral-100 pb-4 mb-10">
        {(['all', 'Guides', 'Vehicles', 'Earnings'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setBlogCategory(cat)}
            className={`text-xs px-4 py-2 rounded-full font-bold transition-all uppercase tracking-wider ${
              blogCategory === cat
                ? 'bg-neutral-900 text-white shadow-sm font-semibold'
                : 'bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
            }`}
          >
            {cat === 'all' ? 'All Guides' : cat}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredBlogs.map((post) => (
          <div
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group h-full"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="bg-amber-100 text-amber-800 text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                  {post.category}
                </span>
                <span className="text-[10px] text-neutral-400 font-mono flex items-center space-x-0.5">
                  <Clock size={10} />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-extrabold leading-snug text-neutral-950 group-hover:text-amber-600 transition-colors">
                {post.title}
              </h3>
              
              <p className="text-neutral-550 text-xs sm:text-sm leading-relaxed line-clamp-3">
                {post.summary}
              </p>
            </div>

            <div className="border-t border-neutral-100 pt-4 mt-6 flex items-center justify-between text-xs text-neutral-450 pr-1">
              <span className="font-semibold text-neutral-700">{post.author}</span>
              <span className="text-amber-500 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center space-x-0.5 text-[10px] uppercase">
                <span>Read Guide</span>
                <ArrowRight size={10} />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
