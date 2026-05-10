import React, { useState } from 'react';
import { HelpCircle, Search, Sparkles, ChevronDown, ChevronUp, Clock, Info } from 'lucide-react';
import { getFAQs } from '../services/db';
import { GoogleGenAI } from '@google/genai';

interface FAQPageProps {
  language: 'en' | 'tw';
}

export const FAQPage: React.FC<FAQPageProps> = ({ language }) => {
  const faqs = getFAQs();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'getting-started' | 'earnings' | 'vehicles' | 'documents' | 'account'>('all');
  const [expandedFAQId, setExpandedFAQId] = useState<string | null>('faq1');

  // AI Smart answers
  const [aiQuery, setAiQuery] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Normal text search category filters
  const filteredFAQs = faqs.filter((faq) => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAISmartSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    setIsAiLoading(true);
    setAiAnswer('');

    const apiKey = process.env.GEMINI_API_KEY || "";
    const prompt = `You are an expert Uber Ghana recruitment representative answering driver FAQs.
The user is asking this localized question: "${aiQuery}".
Answering directly and succinctly in 2-3 helpful sentences, draw from standard compliance rules:
- Vehicle requirements: 2014/2015 or newer, commercial insurance, DVLA roadworthy.
- Driver requirements: 21+, Ghana Card, Class B/higher DVLA license.
- Payments: Paid every Monday into MTN MoMo, Telecel Cash, or bank.
Be positive and helpful. If relevant, say they can apply directly using our portal's 'Apply to Drive' page!`;

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      // Sandbox fallback
      setTimeout(() => {
        setIsAiLoading(false);
        setAiAnswer(`Chale, driving with Uber is extremely flexible! Regarding your query "${aiQuery}", as long as you are 21 years old, have a valid Ghana Card, and drive a car model of 2014/2015 or newer, you are highly qualified! Payouts run every Monday direct into MTN MoMo or Telecel Cash. Click the 'Apply to Drive' button above to start Registering in 5 minutes!`);
      }, 1500);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { temperature: 0.6 }
      });
      setAiAnswer(response.text || "Your question represents a valid compliance concern. Sign up inside our portal so our regional onboarders can inspect your profile!");
    } catch (err) {
      console.error(err);
      setAiAnswer("Network is slightly busy. Driving is highly flexible and fully accessible. Apply to drive directly within our signup tab so we can assist!");
    } finally {
      setIsAiLoading(false);
    }
  };

  const categories = [
    { id: 'all', label: language === 'en' ? 'All Questions' : 'Nyinaa' },
    { id: 'getting-started', label: language === 'en' ? 'Getting Started' : 'Akwanbue hyɛase' },
    { id: 'earnings', label: language === 'en' ? 'Earnings & Payouts' : 'Sika & Payouts' },
    { id: 'vehicles', label: language === 'en' ? 'Vehicles' : 'Car Ho nsɛm' },
    { id: 'documents', label: language === 'en' ? 'Documents' : 'Nkyerɛwee' },
    { id: 'account', label: language === 'en' ? 'Account & App' : 'Profile ne App' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans" id="faq-page">
      
      {/* Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center space-x-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 px-3 py-1 ml-1 text-xs font-semibold rounded-full">
          <HelpCircle size={14} className="text-amber-500" />
          <span>Driver Support Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-none">
          {language === 'en' ? 'Frequently Asked Questions' : 'Nsɛmmisa a driverstaa bisa'}
        </h1>
        <p className="text-neutral-500 text-xs sm:text-sm max-w-2xl mx-auto">
          {language === 'en'
            ? "Got questions about fuel costs, vehicle leasing, or registration speeds? Browse our library or ask our Gemini Smart Search directly."
            : "Hwɛ nsɛmmisa ho asɛm biara wɔ MoMo sika firi, fuel mmoa, anaa car age ho wɔ ha anaa bisa yɛn Smart Search mprempren."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Smart Search and accordion FAQs */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`text-xs px-3.5 py-2 rounded-full font-bold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-black shadow-sm font-semibold'
                    : 'bg-white border border-neutral-200 text-neutral-600 hover:text-neutral-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Catalog search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 text-neutral-400" size={16} />
            <input
              type="text"
              placeholder="Search static FAQ keywords (e.g., 'momo', 'insurance', 'Alto')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-sm pl-10 pr-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-amber-500 text-neutral-800"
            />
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq) => {
                const isExpanded = expandedFAQId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-white border border-neutral-200 rounded-xl overflow-hidden transition-all shadow-sm"
                  >
                    <button
                      onClick={() => setExpandedFAQId(isExpanded ? null : faq.id)}
                      className="w-full flex items-center justify-between p-4 text-left font-bold text-neutral-900 hover:bg-neutral-50/60 text-xs sm:text-sm"
                    >
                      <span className="pr-4">{faq.question}</span>
                      {isExpanded ? <ChevronUp size={16} className="text-amber-600" /> : <ChevronDown size={16} />}
                    </button>
                    
                    {isExpanded && (
                      <div className="px-4 pb-4 text-xs sm:text-sm text-neutral-600 border-t border-neutral-50 pt-3 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 bg-white border border-neutral-200 rounded-2xl text-neutral-500 text-sm">
                No matching catalog FAQs found. Ask our Gemini Smart Search below!
              </div>
            )}
          </div>

        </div>

        {/* Right Column: AI Smart Search Desk */}
        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-neutral-950 text-white rounded-2xl p-6 shadow-md border border-neutral-800 space-y-4">
            <div className="flex items-center space-x-2 border-b border-neutral-800 pb-3">
              <Sparkles size={18} className="text-amber-500 animate-pulse" />
              <h3 className="text-sm font-bold uppercase tracking-wider font-mono text-amber-500">Gemini AI Smart Ask</h3>
            </div>

            <p className="text-neutral-400 text-xs leading-relaxed">
              Type custom compliance questions. Our AI handles complex inquiries (e.g., &quot;Can I drive with a stamped temporary document?&quot;):
            </p>

            <form onSubmit={handleAISmartSearch} className="space-y-3">
              <textarea
                placeholder="Type your question in Twi or English..."
                rows={3}
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-3 text-xs focus:outline-none focus:border-amber-500 text-white"
              />
              <button
                type="submit"
                disabled={isAiLoading || !aiQuery.trim()}
                className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-extrabold py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1"
              >
                {isAiLoading ? (
                  <span>Thinking...</span>
                ) : (
                  <>
                    <Search size={14} />
                    <span>Ask Gemini Smart System</span>
                  </>
                )}
              </button>
            </form>

            {/* Answer Display */}
            {isAiLoading && (
              <div className="bg-neutral-900 border border-neutral-850 p-4 rounded-xl animate-pulse space-y-2">
                <div className="h-2 bg-neutral-800 rounded w-full"></div>
                <div className="h-2 bg-neutral-800 rounded w-5/6"></div>
                <div className="h-2 bg-neutral-800 rounded w-4/5"></div>
              </div>
            )}

            {!isAiLoading && aiAnswer && (
              <div className="bg-neutral-900/50 border border-amber-500/10 p-4 rounded-xl text-neutral-200 text-xs sm:text-sm leading-relaxed animate-fade-in relative">
                <div className="text-[9px] text-amber-500 font-bold uppercase font-mono mb-1.5 flex items-center space-x-1">
                  <Sparkles size={10} />
                  <span>Gemini Answer</span>
                </div>
                {aiAnswer}
                <div className="absolute top-2 right-2 flex space-x-0.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-neutral-200 p-5 rounded-2xl flex items-start space-x-2.5 text-xs text-neutral-500 leading-relaxed shadow-sm">
            <Info size={16} className="text-amber-500 mt-0.5 shrink-0" />
            <p>
              <strong>Direct Support Center:</strong> If your question remains unresolved, toggle Kofi (on bottom-right) or send an onboarding help text on WhatsApp!
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
