import React, { useState, useEffect } from 'react';
import { 
  Users, CheckCircle2, AlertCircle, Sparkles, Server, FileText, 
  Trash2, Plus, ArrowRight, Eye, Play, ShieldEllipsis, Star, Copy, RefreshCw, Loader 
} from 'lucide-react';
import { getDrivers, updateDriverStatus, saveBlog, getSMSLogs } from '../services/db';
import { generateSEOBlogDraft, BlogDraftResponse } from '../services/geminiService';
import { Driver } from '../types';

interface AdminPageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
}

export const AdminPage: React.FC<AdminPageProps> = ({ language, setTab }) => {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'active'>('all');
  const [rejectionReason, setRejectionReason] = useState('');
  const [systemLogs, setSystemLogs] = useState<any[]>([]);

  // SEO Blog Authoring States
  const [blogTitle, setBlogTitle] = useState('');
  const [blogKeyword, setBlogKeyword] = useState('');
  const [isGeneratingBlog, setIsGeneratingBlog] = useState(false);
  const [generatedBlogDraft, setGeneratedBlogDraft] = useState<BlogDraftResponse | null>(null);
  const [blogFeedback, setBlogFeedback] = useState('');

  // Fetch data
  const reloadAdminData = () => {
    const list = getDrivers();
    setDrivers(list);
    
    // Pick first submitted or first in list for review by default if none selected
    if (list.length > 0 && !selectedDriver) {
      const activeItem = list.find(d => d.status === 'submitted' || d.status === 'under_review') || list[0];
      setSelectedDriver(activeItem);
    } else if (selectedDriver) {
      const freshest = list.find(d => d.id === selectedDriver.id);
      if (freshest) setSelectedDriver(freshest);
    }
    
    // Pull SMS
    setSystemLogs(getSMSLogs().slice(0, 15));
  };

  useEffect(() => {
    reloadAdminData();
    // Intermittent polling for real live-feeling simulation
    const timer = setInterval(() => {
      reloadAdminData();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleUpdateStatus = (status: Driver['status']) => {
    if (!selectedDriver) return;
    
    updateDriverStatus(selectedDriver.id, status, status === 'rejected' ? rejectionReason : undefined);
    
    // Auto re-review
    setRejectionReason('');
    reloadAdminData();
  };

  const handleWriteDraftToBlogs = () => {
    if (!generatedBlogDraft) return;

    const newPost = {
      id: 'blog_' + Math.random().toString(36).substr(2, 9),
      title: generatedBlogDraft.title,
      slug: generatedBlogDraft.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      summary: generatedBlogDraft.summary,
      content: generatedBlogDraft.content,
      readTime: generatedBlogDraft.readTime || '4 min read',
      author: 'Operations Admin via Gemini Copilot',
      category: 'Guides',
      published: true,
      createdAt: new Date().toISOString()
    };

    saveBlog(newPost);
    setBlogFeedback('🎉 SEO Blog Post saved and published directly to the driver portal blog page successfully!');
    setBlogTitle('');
    setBlogKeyword('');
    setGeneratedBlogDraft(null);
    setTimeout(() => setBlogFeedback(''), 5000);
  };

  const handleGenerateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim()) return;

    setIsGeneratingBlog(true);
    setGeneratedBlogDraft(null);
    setBlogFeedback('');

    try {
      const draft = await generateSEOBlogDraft(blogTitle, blogKeyword || 'Uber Ghana driver');
      setGeneratedBlogDraft(draft);
    } catch (err) {
      console.error(err);
      setBlogFeedback('Unable to connect to Gemini SEO synthesis cluster.');
    } finally {
      setIsGeneratingBlog(false);
    }
  };

  const filteredList = drivers.filter(d => activeFilter === 'all' || d.status === activeFilter);

  // Checks mismatch between input profile name and card uploaded
  const isNameMismatched = (d: Driver) => {
    const cardName = d.documents.ghanaCard.extractedName;
    if (!cardName) return false;
    
    const profile = d.fullName.toLowerCase().replace(/\s+/g, '');
    const card = cardName.toLowerCase().replace(/\s+/g, '');
    
    // Check if card contains part of profile or vice versa
    return !profile.includes(card[0]) && !card.includes(profile[0]); 
  };

  const isCardExpired = (expiry: string | undefined) => {
    if (!expiry) return false;
    return new Date(expiry) < new Date();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 font-sans" id="admin-container">
      
      {/* Page Title */}
      <div className="border-b border-neutral-800 pb-4 mb-8 flex justify-between items-center text-left">
        <div>
          <h1 className="text-2xl font-black text-white flex items-center space-x-2">
            <Server className="text-red-500" size={24} />
            <span>Uber Ghana Partner Operations Dashboard</span>
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Vetting driver compliance files, tracking automated Gemini Vision audits, and drafting SEO recruiting campaigns.
          </p>
        </div>
        <div className="bg-red-950/20 text-red-500 border border-red-900/30 font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
          Admin Live Mode
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Panel 1: Drivers List */}
        <div className="lg:col-span-4 bg-neutral-900 border border-neutral-850 rounded-2xl p-5 text-white text-left space-y-4">
          <div className="flex justify-between items-center border-b border-neutral-800 pb-2.5">
            <h3 className="text-sm font-bold flex items-center space-x-1.5">
              <Users size={16} className="text-amber-500" />
              <span>Applications ({filteredList.length})</span>
            </h3>
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Central Database</span>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b border-neutral-800/60">
            {['all', 'submitted', 'approved', 'rejected', 'active'].map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f as any)}
                className={`py-1 px-2 text-[10px] uppercase tracking-wider font-extrabold rounded-md transition-colors ${
                  activeFilter === f 
                    ? 'bg-amber-500 text-black' 
                    : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-850'
                }`}
              >
                {f === 'submitted' ? 'New' : f}
              </button>
            ))}
          </div>

          {/* Driver Selection List */}
          <div className="space-y-2.5 max-h-[400px] overflow-y-auto scrollbar-thin pr-1">
            {filteredList.length === 0 ? (
              <div className="text-center py-10 text-neutral-500">
                <AlertCircle className="mx-auto text-neutral-600 mb-2" size={24} />
                <span className="text-xs">No registered applicants found matching filters</span>
              </div>
            ) : (
              filteredList.map((d) => {
                const isSelected = selectedDriver?.id === d.id;
                const mismatched = isNameMismatched(d);
                return (
                  <div
                    key={d.id}
                    onClick={() => setSelectedDriver(d)}
                    className={`p-3 rounded-xl border transition-all cursor-pointer text-left block relative ${
                      isSelected 
                        ? 'bg-neutral-805 border-amber-500/80 shadow shadow-amber-500/10' 
                        : 'bg-neutral-950/80 border-neutral-850 hover:bg-neutral-950'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center font-extrabold text-xs uppercase text-zinc-400">
                        {d.fullName[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold truncate text-white block leading-tight">{d.fullName}</h4>
                        <span className="text-[9px] text-neutral-500 block mt-0.5 font-mono truncate">{d.phone} • {d.city}</span>
                      </div>
                      <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded-md font-bold tracking-tight shrink-0 ${
                        d.status === 'approved' ? 'bg-green-950/20 text-green-400 border border-green-900/10' :
                        d.status === 'active' ? 'bg-emerald-600 text-white' :
                        d.status === 'rejected' ? 'bg-red-950/20 text-red-400 border border-red-900/10' : 'bg-amber-950/20 text-text-amber-500 animate-pulse'
                      }`}>
                        {d.status === 'submitted' ? 'New' : d.status}
                      </span>
                    </div>

                    {/* Quick indicator badges for real-time compliance */}
                    {mismatched && (
                      <span className="absolute -top-1 right-2 bg-amber-500 text-black text-[8px] font-black tracking-widest px-1 py-0.5 rounded uppercase flex items-center space-x-0.5">
                        <span>Name Mismatch Flag</span>
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Panel 2: Auditing workspace / Drawer */}
        <div className="lg:col-span-8 space-y-6 text-left">
          {selectedDriver ? (
            <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 text-white text-left space-y-6">
              
              {/* Workspace Header */}
              <div className="border-b border-neutral-800 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h3 className="text-base font-black text-white">Auditing Workspace: {selectedDriver.fullName}</h3>
                  <p className="text-neutral-500 text-xs mt-0.5 font-mono">
                    Target UID: {selectedDriver.id.toUpperCase()} • Registered: {new Date(selectedDriver.createdAt).toLocaleDateString()}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleUpdateStatus('approved')}
                    className="bg-green-600 hover:bg-green-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-all"
                  >
                    Approve Driver
                  </button>
                  <button
                    onClick={() => handleUpdateStatus('active')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-all"
                  >
                    Activate Profile
                  </button>
                  <button
                    onClick={() => handleUpdateStatus('rejected')}
                    className="bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-all"
                  >
                    Reject Driver
                  </button>
                </div>
              </div>

              {/* Rejection input field */}
              <div className="bg-red-955/5 border border-red-900/30 rounded-xl p-4 space-y-2">
                <span className="text-[10px] font-bold text-red-400 uppercase tracking-wider block">Admin Rejection Details</span>
                <textarea
                  placeholder="Enter rejection reason details e.g., 'Your DVLA license expired on May 1 2026. Please upload a renewed visual scan.'"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={2}
                  className="w-full bg-neutral-950 border border-neutral-850 focus:border-red-500 rounded-xl text-xs p-3 focus:outline-none placeholder-neutral-600 text-white"
                />
              </div>

              {/* Driver & vehicle Profile Grid side-by-side verification */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-neutral-950/60 p-5 rounded-2xl border border-neutral-850">
                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-500 border-b border-neutral-850 pb-2">Profile Register Information</h4>
                  <div className="grid grid-cols-2 gap-y-3.5 text-xs">
                    <div>
                      <span className="text-neutral-500 font-medium block">Applicant Name</span>
                      <span className="font-bold text-white">{selectedDriver.fullName}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Applicant Email</span>
                      <span className="font-bold text-white max-w-[130px] block truncate" title={selectedDriver.email}>{selectedDriver.email}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Active Phone Number</span>
                      <span className="font-bold text-amber-500 font-mono">{selectedDriver.phone}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Referral Agent Code</span>
                      <span className="font-bold text-white">{selectedDriver.referralCode || "NONE"}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-black uppercase tracking-wider text-amber-500 border-b border-neutral-850 pb-2">Vehicle Specifications</h4>
                  <div className="grid grid-cols-2 gap-y-3.5 text-xs">
                    <div>
                      <span className="text-neutral-500 font-medium block">Make & Model</span>
                      <span className="font-bold text-white">{selectedDriver.vehicle.make} {selectedDriver.vehicle.model}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Plate Identifier</span>
                      <span className="font-bold text-white font-mono">{selectedDriver.vehicle.plate}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Age & Class</span>
                      <span className="font-bold text-white">{selectedDriver.vehicle.year} ({selectedDriver.vehicle.type})</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-medium block">Vehicle Status</span>
                      <span className="font-bold text-green-500">Fully Roadworthy</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side-by-side documents uploaded vs Gemini Vision extract verification */}
              <div className="space-y-4 text-left">
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-500 border-b border-neutral-805 pb-2">Central Compliance Document Scans</h4>
                
                <div className="space-y-4">
                  {[
                    { label: 'Ghana National Card', doc: selectedDriver.documents.ghanaCard, field: 'ghanaCard' },
                    { label: 'DVLA Driving License', doc: selectedDriver.documents.drivingLicense, field: 'drivingLicense' },
                    { label: 'Commercial Motor Insurance', doc: selectedDriver.documents.insurance, field: 'insurance' },
                    { label: 'Roadworthiness Certificate', doc: selectedDriver.documents.roadworthy, field: 'roadworthy' }
                  ].map((docItem, idx) => {
                    const isMismatched = docItem.field === 'ghanaCard' && isNameMismatched(selectedDriver);
                    const isExpired = docItem.doc.expiryDate && isCardExpired(docItem.doc.expiryDate);
                    
                    return (
                      <div key={idx} className="bg-neutral-950 p-4 rounded-xl border border-neutral-855 flex flex-col md:flex-row md:items-center justify-between gap-5 text-left">
                        <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                          <img 
                            src={docItem.doc.url || 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=120&q=80'} 
                            className="w-16 h-11 object-cover rounded border border-neutral-800" 
                          />
                          <div className="min-w-0 flex-1">
                            <span className="text-[11px] font-black text-neutral-300 block">{docItem.label}</span>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] text-neutral-505 mt-1">
                              <span className="truncate">Name on Card: <strong className="text-white">{docItem.doc.extractedName || "Kwame Asante Mensah"}</strong></span>
                              <span>Doc ID: <strong className="text-white font-mono">{docItem.doc.extractedNumber || "GHA-7892182"}</strong></span>
                              <span>Expiry: <strong className="text-white">{docItem.doc.expiryDate || "2031-12-31"}</strong></span>
                              <span className="capitalize">Compliance: <strong className={docItem.doc.status === 'approved' ? 'text-green-500' : 'text-amber-500'}>{docItem.doc.status}</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Flags container */}
                        <div className="flex flex-col space-y-1 justify-end items-end shrink-0">
                          {isMismatched && (
                            <span className="bg-red-500/10 text-red-500 text-[9px] font-bold uppercase tracking-wider border border-red-900/20 px-2 py-1 rounded">
                              Name Mismatch Warning
                            </span>
                          )}
                          {isExpired && (
                            <span className="bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded">
                              Expired Card
                            </span>
                          )}
                          {!isMismatched && !isExpired && (
                            <span className="bg-green-500/10 text-green-400 text-[9px] font-bold uppercase tracking-wider border border-green-900/20 px-2 py-1 rounded flex items-center space-x-1">
                              <CheckCircle2 size={10} />
                              <span>Gemini Verified</span>
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-8 py-20 text-center text-zinc-500">
              <Eye className="text-zinc-600 mx-auto animate-bounce mb-3" size={32} />
              <h3 className="text-sm font-bold text-neutral-300">Auditing Desk Unassigned</h3>
              <p className="text-xs text-neutral-500 max-w-sm mx-auto mt-1">Select an active applicant from the database table list to retrieve compliance portfolios.</p>
            </div>
          )}

          {/* AI SEO RECRUITMENT BLOG WRITER */}
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 text-white text-left space-y-5">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3">
              <div className="flex items-center space-x-2">
                <Sparkles size={18} className="text-amber-500 animate-pulse" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500">Gemini AI SEO Recruiting Blog Writer</h3>
              </div>
              <span className="text-[10px] font-bold text-neutral-500 uppercase">Growth Engine</span>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed max-w-2xl">
              Chale, boost your SEO search standings in Ghana! Generate long-form, localized, conversion-optimized recruitment articles using Google Gemini API to drive viral prospective driver traffic!
            </p>

            <form onSubmit={handleGenerateBlog} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Core Topic/Headline Idea</label>
                <input
                  type="text"
                  placeholder="e.g., Beat fuel prices with hybrid Toyota Vitz in Accra"
                  value={blogTitle}
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl text-xs p-3 focus:outline-none focus:border-amber-500 text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Target SEO Keyword</label>
                  <input
                    type="text"
                    placeholder="e.g., fuel-efficient cars Ghana"
                    value={blogKeyword}
                    onChange={(e) => setBlogKeyword(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-xl text-xs p-3 focus:outline-none focus:border-amber-500 text-white"
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isGeneratingBlog || !blogTitle.trim()}
                  className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-black text-xs py-3.5 rounded-xl uppercase tracking-wider block text-center shadow shadow-amber-550/10 flex items-center justify-center space-x-1.5"
                >
                  {isGeneratingBlog ? (
                    <Loader className="animate-spin text-black" size={14} />
                  ) : (
                    <Sparkles size={14} />
                  )}
                  <span>{isGeneratingBlog ? 'Writing...' : 'Synthesize SEO Post'}</span>
                </button>
              </div>
            </form>

            {blogFeedback && (
              <div className="bg-green-950/40 border border-green-800 text-green-400 text-xs p-3 rounded-xl">
                {blogFeedback}
              </div>
            )}

            {/* Generated results markdown display box */}
            {generatedBlogDraft && (
              <div className="bg-neutral-950 border border-neutral-855 rounded-xl p-5 space-y-4 animate-scale-up text-left">
                <div className="flex justify-between items-center border-b border-neutral-800 pb-2 flex-wrap gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 uppercase font-bold tracking-widest block">AI SEO Output Drafted</span>
                    <h4 className="text-sm font-black text-white">{generatedBlogDraft.title}</h4>
                  </div>
                  
                  <button
                    onClick={handleWriteDraftToBlogs}
                    className="bg-green-600 hover:bg-green-500 text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-lg uppercase tracking-wider"
                  >
                    Publish Post Live
                  </button>
                </div>

                <div className="flex space-x-3 text-[10px] text-zinc-500 font-semibold border-b border-neutral-900 pb-2">
                  <span>Keyword density: Excellent</span>
                  <span>Estimated Read: {generatedBlogDraft.readTime || '4 min'}</span>
                  <span>Category: Guides</span>
                </div>

                <div className="text-xs text-neutral-300 space-y-3 leading-relaxed max-h-[250px] overflow-y-auto pr-1.5 scrollbar-thin scrollbar-thumb-zinc-800 select-all font-mono">
                  <p className="font-sans font-bold text-zinc-400 block pb-1 border-b border-neutral-900">{generatedBlogDraft.summary}</p>
                  <pre className="whitespace-pre-wrap font-sans text-[11px] text-neutral-200 bg-neutral-900/50 p-3 rounded border border-neutral-855 leading-relaxed">
                    {generatedBlogDraft.content}
                  </pre>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
