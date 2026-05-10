import React, { useState } from 'react';
import { ArrowRight, Wallet, Calendar, ShieldCheck, Star, Sparkles, AlertCircle, FileText, ChevronRight, HelpCircle } from 'lucide-react';

interface HomepageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
  setQuickCalculatorParams?: (city: string, hours: number) => void;
}

export const Homepage: React.FC<HomepageProps> = ({ language, setTab, setQuickCalculatorParams }) => {
  const [quickCity, setQuickCity] = useState<'accra' | 'kumasi' | 'takoradi'>('accra');
  const [quickHours, setQuickHours] = useState<number>(8);

  const cityRates: Record<string, number> = {
    accra: 38,
    kumasi: 32,
    takoradi: 28
  };

  const getWeeklyEarnings = () => {
    // 6 days a week, hourly average gross
    return quickCity === 'accra' ? quickHours * 38 * 6 : quickCity === 'kumasi' ? quickHours * 32 * 6 : quickHours * 28 * 6;
  };

  const handleApplyNow = () => {
    if (setQuickCalculatorParams) {
      setQuickCalculatorParams(quickCity, quickHours);
    }
    setTab('signup');
  };

  // Driver testimonial mock
  const testimonials = [
    {
      name: 'Kojo Mensah',
      city: language === 'en' ? 'Accra Central' : 'Nkran',
      duration: '2 years driving',
      quote: language === 'en' 
        ? "Driving comfort class with Uber allowed me to pay off my car lease 6 months early! Weekly mobile money pay on Monday is extremely reliable."
        : "Uber car kwan no de mmoa kɛseɛ koraa! Sika no firi Monday koraa mmerɛ ase, na me MoMo di hyia mu akyerɛ. Medaase!",
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      earnings: 'GH₵ 4,200/mo'
    },
    {
      name: 'Alima Mahama',
      city: 'Kumasi',
      duration: '1 year driving',
      quote: language === 'en'
        ? "I lease-to-own my Suzuki Alto. Driving online during afternoon traffic near KNUST and Kejetia yields continuous requests. I determine my own hours!"
        : " Suzuki Alto car na mede hyɛ Uber online asere. Me ankasa na me hyehyɛ me mmerɛ. Sika yɛ paapaa koraa!",
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
      earnings: 'GH₵ 3,100/mo'
    },
    {
      name: 'Prince Boateng',
      city: 'Takoradi',
      duration: '8 months driving',
      quote: language === 'en'
        ? "The sign-up was completely free, and the built-in AI read my Ghana card instantly. By targeting oil worker hotel pickups, my earnings are great."
        : "Yɛanyɛ sika koraa ansa yɛbuee driver profile. AI no so me Ghana card mprempren ara. T’di Uber yɛ dɛ kɛseɛ!",
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      earnings: 'GH₵ 3,800/mo'
    }
  ];

  return (
    <div className="font-sans text-neutral-800 bg-neutral-50" id="homepage-container">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-neutral-950 text-white py-20 px-4 sm:px-6 lg:px-8 border-b border-neutral-800">
        <div className="absolute inset-0 opacity-15">
          {/* Subtle grid pattern / decoration line */}
          <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1.2px,transparent_1.2px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left: Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-amber-500/20">
              <Sparkles size={12} className="animate-pulse" />
              <span>{language === 'en' ? 'Uber Ghana Registration 2026' : 'Uber Ghana Akwanbue 2026'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-sans">
              {language === 'en' ? 'Drive. Earn.' : 'Ka Car. Nya Sika.'}
              <span className="block text-amber-500">
                {language === 'en' ? 'Thrive in Ghana.' : 'Kuta Bi Bi Obiara.'}
              </span>
            </h1>

            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-xl">
              {language === 'en' 
                ? "Turn your car or driving skills into a stable, high-paying career. Partner with Uber and claim control over your hours. Payouts every Monday straight to your Mobile Money wallet!"
                : "Fa wo car na ka kwan we so firi Monday kɔ asere. Sika boro wo MoMo mu Monday biara koraa. Biribiara yɛ fɛ!"}
            </p>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 border-y border-neutral-800 py-4 max-w-lg text-left">
              <div>
                <span className="block text-xl font-bold text-amber-500 font-mono">GH₵ 4,500+</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{language === 'en' ? 'Average Monthly Gross' : 'Sika gyinae Bosome'}</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-mono">15,000+</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{language === 'en' ? 'Active Ride Partners' : 'Drivers a wɔwɔ kwan'}</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-mono">0 GH₵</span>
                <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{language === 'en' ? 'Free Signup Fee' : 'SignUp registration biara'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => setTab('signup')}
                className="bg-amber-500 text-black font-extrabold text-sm px-8 py-4 rounded-xl hover:bg-amber-400 transition-all flex items-center justify-center space-x-2 shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
                id="btn-hero-signup"
              >
                <span>{language === 'en' ? 'Start Registering in 5 Mins' : 'Bia kwan no mprempren'}</span>
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setTab('calculator')}
                className="bg-neutral-900 border border-neutral-700 text-neutral-200 hover:text-white hover:bg-neutral-850 py-4 px-6 rounded-xl text-sm font-bold transition-all text-center"
              >
                {language === 'en' ? 'Check Earnings Rates' : 'Hwɛ sika mmrɛ'}
              </button>
            </div>
          </div>

          {/* Hero Right: Conversion Slider Card */}
          <div className="lg:col-span-5">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl relative">
              <span className="absolute -top-3 -right-3 bg-red-500 text-white font-extrabold text-[10px] uppercase px-2.5 py-1 rounded-full shadow-md tracking-wider flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
                <span>{language === 'en' ? 'Busy Week' : 'Kwan pii yi'}</span>
              </span>

              <h3 className="text-white text-lg font-bold tracking-tight mb-1">
                {language === 'en' ? 'Quick Income Estimator' : 'Sika Akonta teaser'}
              </h3>
              <p className="text-neutral-500 text-xs mb-6">
                {language === 'en' ? 'Slide shift hours to preview earnings potential:' : 'Mmerɛ kyerɛ sika a metumi anya:'}
              </p>

              {/* City selector inside */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                {(['accra', 'kumasi', 'takoradi'] as const).map((ct) => (
                  <button
                    key={ct}
                    onClick={() => setQuickCity(ct)}
                    className={`text-xs py-2 rounded-lg font-semibold border transition-all uppercase ${
                      quickCity === ct
                        ? 'border-amber-500 bg-amber-500/10 text-amber-500'
                        : 'border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-850'
                    }`}
                  >
                    {ct}
                  </button>
                ))}
              </div>

              {/* Hours Slider */}
              <div className="space-y-3 mb-6 bg-neutral-950 p-4 rounded-xl border border-neutral-850">
                <div className="flex justify-between text-xs text-neutral-400 font-medium">
                  <span>{language === 'en' ? 'Hours / day:' : 'Dɔnhwere bosome:'}</span>
                  <span className="text-amber-500 font-bold font-mono">{quickHours} hrs ({quickHours * 6} hrs/wk)</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="12"
                  value={quickHours}
                  onChange={(e) => setInputValue => setQuickHours(parseInt(e.target.value))}
                  className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Weekly Earnings Display */}
              <div className="text-center bg-neutral-950/60 rounded-xl p-4 border border-neutral-850 mb-6">
                <span className="text-[10px] text-neutral-500 uppercase font-semibold tracking-widest block mb-1">
                  {language === 'en' ? 'Estimated Weekly Gross' : 'Koma mu akonta sika sɔ'}
                </span>
                <span className="text-3xl sm:text-4xl font-extrabold text-amber-500 tracking-tight font-mono">
                  GH₵ {getWeeklyEarnings().toLocaleString()}
                </span>
                <span className="text-[11px] text-neutral-500 block mt-1">
                  ~ GH₵ {(getWeeklyEarnings() * 4).toLocaleString()} / month gross
                </span>
              </div>

              <button
                onClick={handleApplyNow}
                className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-sm py-3.5 rounded-xl transition-all flex items-center justify-center space-x-2"
              >
                <span>{language === 'en' ? 'Apply Now in 3 Simple Steps' : 'Gye yi kura we mprempren'}</span>
                <ArrowRight size={14} />
              </button>
              
              <div className="text-center mt-3">
                <span className="text-[10px] text-neutral-650 italic">
                  *Estimates calculated using 2026 peak demand average rates in {quickCity.toUpperCase()}.
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. SOCIAL PROOF LOGO BAR */}
      <section className="bg-neutral-900 border-b border-neutral-800 py-5 text-white text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="flex text-amber-400">
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
              <Star size={14} fill="currentColor" />
            </div>
            <span className="font-semibold text-neutral-300">
              {language === 'en' ? 'Rated 4.8/5 by over 10,000 drivers in Ghana' : 'Drivers boro 10,000 na akyerɛ dɛ kɛseɛ'}
            </span>
          </div>

          <div className="flex items-center space-x-6 text-[11px] text-neutral-450 tracking-wide font-mono uppercase bg-neutral-950 p-2 rounded-lg border border-neutral-850">
            <span>• ACCRA HUB</span>
            <span>• KUMASI STATION</span>
            <span>• WR DIASPORA</span>
            <span>• TAMALE METROPOLIS</span>
          </div>
        </div>
      </section>

      {/* 3. CORE BENEFITS */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-none">
            {language === 'en' ? 'Be Your Own Boss.' : 'Yɛ W\'ankasa wo wura.'}
            <span className="block text-amber-600">{language === 'en' ? 'Set Your Own Drive Hours.' : 'Kyerɛ wo sika akwan.'}</span>
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed">
            {language === 'en'
              ? "Why do thousands of drivers in Accra and Kumasi choose driving with Uber as their primary career or weekend side hustle? We prioritize driver success."
              : "Nsɛm pii bi nti na Ghana adriver mmarima ne mmaa kuta Uber mu: sika fɛe, flexible gyinae ne ahobammɔ."}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Flex hours */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-shadow space-y-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 tracking-tight">
              {language === 'en' ? 'Flexible Hours' : 'Mmerɛ a mopɛ'}
            </h3>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? "Drive only when it fits your schedule. Morning peaks, late nights, or weekend intervals. Turn the app on or off instantly."
                : "Ka car mmerɛ biara mopɛ. Sukuu akyi, adwuma akyi, anaa anɔpa pii mmerɛ. Wo na wobue gyina."}
            </p>
          </div>

          {/* Card 2: Speed Payouts */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-shadow space-y-4">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
              <Wallet size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 tracking-tight">
              {language === 'en' ? 'Reliable Weekly Payouts' : 'MoMo payout Monday'}
            </h3>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? "Get paid every Monday via MTN Mobile Money, Telecel Cash, or direct bank transfer. Your cash fares are pocketed instantly."
                : "Anya sika kɛseɛ Monday biara direct wo MoMo mu anaa bank. Cash a riders de ma wo no, yesie kura no mprempren ara."}
            </p>
          </div>

          {/* Card 3: Safety */}
          <div className="bg-white border border-neutral-200 rounded-2xl p-8 hover:shadow-xl transition-shadow space-y-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900 tracking-tight">
              {language === 'en' ? 'In-App Safety Shield' : 'Ahobammɔ gyina'}
            </h3>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? "Emergency buttons, GPS-tracked trip logs, verified rider identities, and 24/7 dedicated local support center keeping you safe on regional highways."
                : "Ahobammɔ bue wɔ car no mu mmerɛ nyinaa. Driver support desk bue mmerɛ nyinaa ma ahobammɔ de mpa."}
            </p>
          </div>

        </div>
      </section>

      {/* 4. VISUAL PIPELINE "HOW IT WORKS" */}
      <section className="bg-neutral-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <h2 className="text-3xl font-black tracking-tight text-white">
              {language === 'en' ? 'Start Earning in 3 Steps' : 'Nye sika wɔ nti mmiɛnsa pɛ'}
            </h2>
            <p className="text-neutral-400 text-xs sm:text-sm">
              {language === 'en' ? "Our online onboarding system leverages advanced Gemini intelligence to approve you in record speed." : "Kofi AI bɛboa wo na woatumi anya kwan mamprempa."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            
            {/* Step 1 */}
            <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 space-y-4 relative">
              <div className="absolute top-4 right-4 text-5xl font-mono text-amber-500/20 font-black">01</div>
              <div className="w-10 h-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold font-mono">1</div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">{language === 'en' ? 'Online Sign Up' : 'Kyere kwan no'}</h3>
              <p className="text-neutral-450 text-xs sm:text-sm leading-relaxed">
                {language === 'en' 
                  ? "Enter your personal/vehicle details in our online application portal. It only takes 5 minutes!"
                  : "Mmere 5 pɛ we hyɛ we ho abrabɔ mmoa kwan. Kyerɛw sika nkyerɛwee."}
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 space-y-4 relative">
              <div className="absolute top-4 right-4 text-5xl font-mono text-amber-500/20 font-black">02</div>
              <div className="w-10 h-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold font-mono">2</div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">{language === 'en' ? 'Gemini Scan Upload' : 'Document Verification'}</h3>
              <p className="text-neutral-450 text-xs sm:text-sm leading-relaxed">
                {language === 'en'
                  ? "Upload photos of your Ghana Card and Driver license. Our integrated Gemini AI reads information instantly to verify readability."
                  : "Upload wo Ghana Card ne Driver's license mfonini. Yɛn AI no bɛscan na siesie kwan no."}
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-neutral-950 p-8 rounded-2xl border border-neutral-800 space-y-4 relative">
              <div className="absolute top-4 right-4 text-5xl font-mono text-amber-500/20 font-black">03</div>
              <div className="w-10 h-10 rounded-full bg-amber-500 text-black flex items-center justify-center font-bold font-mono">3</div>
              <h3 className="text-lg font-bold text-white uppercase tracking-tight">{language === 'en' ? 'Get Verified & Drive' : 'Yɛ bue na Di sika'}</h3>
              <p className="text-neutral-450 text-xs sm:text-sm leading-relaxed">
                {language === 'en'
                  ? "Receive a verification SMS, activate your driver account, download the official app and accept your very first passenger ride request!"
                  : "Anya SMS bue no, download official app no, eye ride a dikan na kye sika mprempren!"}
              </p>
            </div>

          </div>

          <div className="text-center">
            <button
              onClick={() => setTab('signup')}
              className="bg-amber-500 text-neutral-950 hover:bg-amber-400 font-extrabold px-8 py-3.5 rounded-xl uppercase tracking-wider text-xs shadow-md transition-all inline-flex items-center space-x-2"
            >
              <span>{language === 'en' ? 'Launch My Application' : 'Hyɛ akwanbue ase'}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. ELIGIBILITY / REQUIREMENTS WRAPUP */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl font-extrabold text-neutral-950 tracking-tight leading-none">
              {language === 'en' ? 'Uber Vehicle Eligibility Ghana 2026' : 'Car biara tumi ho we Uber mu?'}
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? "Ride quality is essential to maintain passenger rating averages. If your vehicle matches these prerequisites, it qualifies for active registration."
                : "Yɛ bɔ mmɔden sɛ riders biara benya car asomdwoo kwan. Se car no hyia we a, wo kwan bue da hɔ."}
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-neutral-200">
                <ShieldCheck className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950 text-sm block">{language === 'en' ? 'Age of Vehicle:' : 'Car no mfeɛ'}</strong>
                  <span className="text-xs text-neutral-550">
                    {language === 'en' ? '2015/2016 model year or newer (Accra) / 2014 or newer (Kumasi).' : '2015 model anaa de boro saa (Accra), 2014 (Kumasi).'}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-neutral-200">
                <ShieldCheck className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950 text-sm block">{language === 'en' ? 'Layout Constraints:' : 'Car layouts'}</strong>
                  <span className="text-xs text-neutral-550">
                    {language === 'en' ? '4 doors minimum. No hatchbacks under 1.0L engine size (except specified fuel-efficient economy vehicles).' : 'Nka-fo kɛseɛ 4-door, AC a ɛyɛ adwuma pa.'}
                  </span>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white p-4 rounded-xl border border-neutral-200">
                <ShieldCheck className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-neutral-950 text-sm block">{language === 'en' ? 'License & Inspection:' : 'Hwɛhwɛdeɛ mu koroyɛ'}</strong>
                  <span className="text-xs text-neutral-550">
                    {language === 'en' ? 'DVLA Roadworthiness certificate, valid comprehensive insurance, bodywork in solid condition.' : 'Roadworthy, valid comprehensive insurance, ne body a eyi firi mpo.'}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <button
                onClick={() => setTab('requirements')}
                className="text-amber-600 hover:text-amber-700 font-bold text-xs sm:text-sm inline-flex items-center space-x-1"
              >
                <span>{language === 'en' ? 'View Exhaustive Requirements List' : 'Hwehwɛ car prerequisites nyinaa we ha'}</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Right illustration card */}
          <div className="lg:col-span-6 bg-amber-500 rounded-3xl p-8 text-neutral-950 space-y-6 relative overflow-hidden">
            <div className="absolute -bottom-10 -right-10 opacity-10 bg-black rounded-full w-80 h-80"></div>
            
            <div className="space-y-2">
              <span className="bg-black text-amber-500 font-bold uppercase tracking-wider text-[10px] px-3 py-1 rounded-full">
                {language === 'en' ? 'Driver Alert' : 'Adriver mmoa'}
              </span>
              <h3 className="text-2xl font-black tracking-tight leading-tight">
                {language === 'en' ? 'Ready to drive but do not own a vehicle?' : 'Wo pɛ kwan na wo nni car koraa?'}
              </h3>
              <p className="text-neutral-900 text-xs sm:text-sm leading-relaxed">
                {language === 'en'
                  ? "We can connect approved drivers with authorized fleet partners offering hire-purchase, weekly lease, or split-earnings options in Accra."
                  : "Mmoa wo hɔ! Yɛbɛka wo abom ne car owners a wɔpɛ drivers koraa na week-by-week lease anaa work-and-pay ayɛ mmerɛ. Apply first to activate your profile!"}
              </p>
            </div>

            <div className="bg-neutral-950 text-white rounded-2xl p-4 flex items-center justify-between border border-amber-400">
              <div className="flex items-center space-x-2">
                <AlertCircle className="text-amber-500" size={16} />
                <span className="text-xs font-semibold">{language === 'en' ? 'Fleet Matching active' : 'Fleet match bue da hɔ'}</span>
              </div>
              <button
                onClick={() => setTab('signup')}
                className="bg-amber-500 text-black font-extrabold text-[10px] px-3 py-1.5 rounded-lg hover:bg-amber-400 transition-colors uppercase"
              >
                {language === 'en' ? 'Find Partner' : 'Apply Mmre'}
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. TESTIMONIAL STORIES */}
      <section className="bg-neutral-100 py-20 px-4 sm:px-6 lg:px-8 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <h2 className="text-3xl font-extrabold text-neutral-950 tracking-tight">
              {language === 'en' ? 'Top Ghanaian Driver Stories' : 'Ɛdoɔ a yɛayɛ driver daa'}
            </h2>
            <p className="text-neutral-500 text-xs sm:text-sm">
              {language === 'en' ? "Meet some of our successful partners active on roads of Accra, Kumasi and Takoradi today." : "Anigyee nsɛm boro some drivers are driving across regions."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <div key={idx} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm space-y-4 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex text-amber-500">
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                    <Star size={12} fill="currentColor" />
                  </div>
                  <p className="text-neutral-600 text-xs sm:text-sm italic leading-relaxed">
                    &quot;{test.quote}&quot;
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-neutral-100 pt-4 mt-6">
                  <div className="flex items-center space-x-3">
                    <img
                      src={test.img}
                      alt={test.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-neutral-900">{test.name}</h4>
                      <span className="text-[10px] text-neutral-400 block">{test.city} • {test.duration}</span>
                    </div>
                  </div>
                  
                  <div className="bg-green-100 text-green-800 text-[10px] font-bold py-1 px-2.5 rounded-full uppercase tracking-wider">
                    {test.earnings}
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. HIGH-CONVERTING FINAL CALL TO ACTION */}
      <section className="py-20 bg-neutral-950 text-white text-center px-4 sm:px-6 lg:px-8 border-t border-neutral-800 relative z-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center space-x-1.5 bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-500/20">
            <Sparkles size={12} />
            <span>{language === 'en' ? 'Limited positions available' : 'Mmerɛ kyerɛ sika kɛseɛ'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none">
            {language === 'en' ? 'What are you waiting for, Chale?' : 'Eyi hwehwɛ du koraa, Chale?'}
            <span className="block text-amber-500">{language === 'en' ? 'Start driving and earning today.' : 'Gyina kwan na we sika.'}</span>
          </h2>

          <p className="text-neutral-405 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto">
            {language === 'en'
              ? "All registrations done online are 100% free with premium onboarding assistance. Get verified within 48 hours and launch immediately."
              : "Akwanbue portal bue ma biribiara yɛ fɛ. SignUp register mfonini mma kɔ, ma yɛnye sika mprempren!"}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center">
            <button
              onClick={() => setTab('signup')}
              className="bg-amber-500 text-black font-extrabold text-sm px-8 py-4 rounded-xl hover:bg-amber-400 transition-colors shadow-lg flex items-center justify-center space-x-2"
              id="btn-footer-signup"
            >
              <span>{language === 'en' ? 'Apply to drive in Accra / Kumasi' : 'Bia kwan no mprempren'}</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => setTab('faq')}
              className="bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white py-4 px-6 rounded-xl text-sm font-bold transition-colors"
            >
              {language === 'en' ? 'Frequently Asked Questions' : 'Hwɛ nsɛmmisa biara'}
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
