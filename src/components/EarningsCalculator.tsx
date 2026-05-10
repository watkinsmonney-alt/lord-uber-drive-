import React, { useState, useEffect } from 'react';
import { ArrowRight, Calculator, Sparkles, Fuel, Coins, Calendar, Info, RefreshCw } from 'lucide-react';
import { generateEarningsSummary } from '../services/geminiService';

interface EarningsCalculatorProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
  quickParams?: { city: string; hours: number } | null;
  clearQuickParams?: () => void;
}

export const EarningsCalculator: React.FC<EarningsCalculatorProps> = ({
  language,
  setTab,
  quickParams,
  clearQuickParams
}) => {
  const [city, setCity] = useState<'Accra' | 'Kumasi' | 'Takoradi' | 'Tamale'>('Accra');
  const [hours, setHours] = useState<number>(8);
  const [days, setDays] = useState<number>(6);
  const [carType, setCarType] = useState<'Economy' | 'Comfort' | 'XL'>('Economy');
  const [fuelExpense, setFuelExpense] = useState<number>(200); // weekly fuel in GH₵
  
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Apply quick params from homepage if present
  useEffect(() => {
    if (quickParams) {
      if (quickParams.city === 'accra') setCity('Accra');
      if (quickParams.city === 'kumasi') setCity('Kumasi');
      if (quickParams.city === 'takoradi') setCity('Takoradi');
      setHours(quickParams.hours);
      if (clearQuickParams) clearQuickParams();
    }
  }, [quickParams, clearQuickParams]);

  // Hourly base rates in GH₵
  const cityRates: Record<string, number> = {
    Accra: 38,
    Kumasi: 32,
    Takoradi: 28,
    Tamale: 24
  };

  // Car type tariff multiplier
  const carMultipliers: Record<string, number> = {
    Economy: 1.0,
    Comfort: 1.25,
    XL: 1.55
  };

  const calculateGrossWeekly = () => {
    const rate = cityRates[city] || 32;
    const mult = carMultipliers[carType] || 1.0;
    return Math.round(hours * days * rate * mult);
  };

  const grossWeekly = calculateGrossWeekly();
  const netWeekly = Math.max(0, grossWeekly - fuelExpense);
  const grossMonthly = grossWeekly * 4;
  const netMonthly = netWeekly * 4;

  const handleGenerateAISummary = async () => {
    setIsGenerating(true);
    setAiSummary('');
    try {
      const summary = await generateEarningsSummary(
        hours,
        city,
        carType,
        grossWeekly
      );
      setAiSummary(summary);
    } catch (err) {
      console.error(err);
      setAiSummary("Unable to compose summary. Registrations are completely open: sign up to talk to an operational partner.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Automatically trigger AI summary plan on parameter shifts
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      // Regenerate summary
      handleGenerateAISummary();
    }, 1200);
    return () => clearTimeout(delayDebounce);
  }, [city, hours, days, carType]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans" id="calculator-page">
      
      {/* Intro Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center space-x-1.5 bg-amber-100 text-amber-600 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Calculator size={14} />
          <span>Interactive Estimator Tool</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-none">
          {language === 'en' ? 'Calculate Your Uber Ghana Earnings' : 'Sika Akonto kwan'}
        </h1>
        <p className="text-neutral-500 text-xs sm:text-sm max-w-2xl mx-auto">
          {language === 'en'
            ? "Enter your expected driving shifts, select your operational city, and factor in estimated weekly fuel costs to predict your take-home cash."
            : "Hyɛ wo car, kurom dodoɔ ne mmerɛ a wobeyɛ adwuma na akonta sika kɛseɛ no firi adwuma kɔ asere."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Input Sliders */}
        <div className="lg:col-span-7 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-neutral-900 border-b border-neutral-100 pb-3 flex items-center mb-4">
            <span>Configure Shift Parameters</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* City selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">{language === 'en' ? 'Driving City' : 'Kurom'}</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value as any)}
                className="w-full bg-neutral-50 text-sm px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-amber-500 text-neutral-800 font-medium"
              >
                <option value="Accra">Accra (Highest fares)</option>
                <option value="Kumasi">Kumasi (Kejetia peak hub)</option>
                <option value="Takoradi">Takoradi (Steady demands)</option>
                <option value="Tamale">Tamale (Budget saving)</option>
              </select>
            </div>

            {/* Vehicle selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider">{language === 'en' ? 'Uber Ride Class' : 'Car No Class'}</label>
              <select
                value={carType}
                onChange={(e) => setCarType(e.target.value as any)}
                className="w-full bg-neutral-50 text-sm px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-amber-500 text-neutral-800 font-medium"
              >
                <option value="Economy">Economy (Suzuki Alto, Kia Picanto)</option>
                <option value="Comfort">Comfort (Toyota Corolla, Hyundai Accent)</option>
                <option value="XL">XL (6 Seater Passenger Multiples)</option>
              </select>
            </div>

          </div>

          <div className="space-y-6">
            
            {/* Hours Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-neutral-700">
                <span>{language === 'en' ? 'Hours Driven Per Day' : 'Dɔnhwere bosome'}</span>
                <span className="text-amber-600 font-bold font-mono text-sm">{hours} hours / day</span>
              </div>
              <input
                type="range"
                min="1"
                max="14"
                value={hours}
                onChange={(e) => setHours(parseInt(e.target.value))}
                className="w-full h-2 bg-neutral-150 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <span className="text-[10px] text-neutral-600 block italic leading-none">
                *Most active full-timers average 8 to 10 shift hours during business commutes.
              </span>
            </div>

            {/* Days Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold uppercase text-neutral-700">
                <span>{language === 'en' ? 'Days Driven Per Week' : 'Nnawɔtwe mu nnaka'}</span>
                <span className="text-amber-600 font-bold font-mono text-sm">{days} days / week</span>
              </div>
              <input
                type="range"
                min="1"
                max="7"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="w-full h-2 bg-neutral-150 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Simulated Fuel Cost in GH₵ */}
            <div className="space-y-2 bg-amber-500/5 p-4 rounded-xl border border-amber-550/20">
              <div className="flex justify-between text-xs font-bold uppercase text-neutral-700">
                <span className="flex items-center space-x-1">
                  <Fuel size={14} className="text-amber-600" />
                  <span>{language === 'en' ? 'Estimated Weekly Fuel Cost (GH₵)' : 'Weekly Fuel (GH₵)'}</span>
                </span>
                <span className="text-amber-700 font-mono font-bold text-sm">GH₵ {fuelExpense}</span>
              </div>
              <input
                type="range"
                min="50"
                max="1200"
                step="50"
                value={fuelExpense}
                onChange={(e) => setFuelExpense(parseInt(e.target.value))}
                className="w-full h-2 bg-neutral-150 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <span className="text-[10px] text-neutral-450 block italic">
                *Tip: Economy cars (Grand i10, Picanto) average GH₵ 200–350 fuel weekly, Comfort models average GH₵ 350–500.
              </span>
            </div>

          </div>

          <div className="p-4 bg-blue-50 text-blue-900 rounded-xl border border-blue-150 text-xs flex space-x-3 items-start">
            <Info size={16} className="text-blue-600 mt-0.5 shrink-0" />
            <p>
              <strong>Commission Note:</strong> These estimates are compiled based on average gross fares reported in real 2026 local cycles. True outcomes fluctuate according to passenger demand multipliers and active surge patterns.
            </p>
          </div>
        </div>

        {/* Right Column: Earnings Summary Display */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-neutral-900 text-white rounded-2xl p-6 shadow-md border border-neutral-800 space-y-6">
            <h4 className="text-xs font-black uppercase text-amber-500 tracking-wider font-mono">
              Calculation Breakdown
            </h4>

            <div className="space-y-4 divide-y divide-neutral-800">
              
              {/* Est Weekly Gross */}
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-neutral-400 font-medium">{language === 'en' ? 'Estimated Weekly Gross' : 'Koma mu akonta sika sɔ'}</span>
                <span className="font-mono font-bold text-sm text-neutral-200">GH₵ {grossWeekly.toLocaleString()}</span>
              </div>

              {/* Operating Fuel */}
              <div className="flex justify-between items-center py-2 pt-4">
                <span className="text-xs text-neutral-400 font-medium">Estimated Operational Fuel</span>
                <span className="font-mono text-sm text-red-400">- GH₵ {fuelExpense.toLocaleString()}</span>
              </div>

              {/* Net Weekly */}
              <div className="flex justify-between items-center py-3 pt-5">
                <span className="text-sm text-white font-bold">{language === 'en' ? 'Net Weekly Profits' : 'Sika a we nsa beka (Weekly)'}</span>
                <span className="font-mono font-extrabold text-lg text-green-400">GH₵ {netWeekly.toLocaleString()}</span>
              </div>

              {/* Net Monthly Estimate */}
              <div className="text-center pt-6">
                <span className="text-[10px] text-neutral-500 uppercase font-black tracking-widest block mb-1">
                  Estimated Net Monthly Take-home
                </span>
                <span className="text-4xl font-extrabold text-amber-500 tracking-tight font-mono">
                  GH₵ {netMonthly.toLocaleString()}
                </span>
                <span className="text-[11px] text-neutral-500 block">
                  ~ GH₵ {grossMonthly.toLocaleString()} gross monthly billing
                </span>
              </div>

            </div>

            <button
              onClick={() => setTab('signup')}
              className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm py-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-md transform active:scale-95 text-center mt-4"
            >
              <span>{language === 'en' ? 'Register Now to Claim this Income' : 'Bia kwan no mprempren'}</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Gemini AI Custom Onboarding Strategy */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
              <div className="flex items-center space-x-1.5 text-xs font-bold text-neutral-900 uppercase">
                <Sparkles size={16} className="text-amber-500 animate-spin-slow" />
                <span>Kofis Custom Driver Strategy</span>
              </div>
              <button
                onClick={handleGenerateAISummary}
                disabled={isGenerating}
                className="text-[10px] text-neutral-400 hover:text-amber-500 flex items-center space-x-1"
                title="Force Regenerate"
              >
                <RefreshCw size={10} className={isGenerating ? 'animate-spin' : ''} />
                <span>Refresh</span>
              </button>
            </div>

            {isGenerating ? (
              <div className="space-y-3 py-2 animate-pulse">
                <div className="h-3 bg-neutral-200 rounded w-full"></div>
                <div className="h-3 bg-neutral-200 rounded w-5/6"></div>
                <div className="h-3 bg-neutral-200 rounded w-4/5"></div>
                <div className="h-3 bg-neutral-200 rounded w-2/3"></div>
              </div>
            ) : (
              <div className="text-xs sm:text-sm text-neutral-600 leading-relaxed italic">
                {aiSummary || `Slide shift variables to calculate your personalized dynamic business strategy! Kofi will compose Accra/Kumasi transport advice immediately.`}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
