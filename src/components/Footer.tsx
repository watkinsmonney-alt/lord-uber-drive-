import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, ExternalLink, ShieldCheck, HelpCircle } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, setTab }) => {
  const [showWSIM, setShowWSIM] = useState(false);

  const handleWhatsAppTrigger = () => {
    setShowWSIM(true);
    setTimeout(() => setShowWSIM(false), 5005);
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 font-sans border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand pitch */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 font-black text-black flex items-center justify-center text-lg">
                U
              </div>
              <span className="font-bold text-white text-md tracking-tight">Uber Ghana Onboarding Portal</span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-500">
              {language === 'en' 
                ? "A dedicated conversion and verification platform designed to accelerate registration for drivers in Accra, Kumasi, Takoradi, and Tamale."
                : "Portal titiriw a yɛayɛ mmoa kɛseɛ ama drivers wɔ Accra, Kumasi ne Takoradi anya mmerɛwerɛ akwan koraa kɔ Uber mu."}
            </p>
            <div className="flex items-center space-x-2 text-[11px] text-neutral-500 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800 w-fit">
              <ShieldCheck size={14} className="text-amber-500" />
              <span>{language === 'en' ? 'DVLA Compliant Verification' : 'DVLA kwan mmoa nkyerɛ'}</span>
            </div>
          </div>

          {/* Col 2: Hub Locations */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-amber-500 pl-2">
              Onboarding Hubs
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start space-x-2">
                <MapPin size={12} className="text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-neutral-300">Accra Support Center:</strong>
                  <p className="text-neutral-500">Ring Road Central, National Museum Block, Accra</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={12} className="text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <strong className="text-neutral-300">Kumasi GLOW Hub:</strong>
                  <p className="text-neutral-500">Adum Business District, Old Post Office Road, Kumasi</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Actions */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-amber-500 pl-2">
              Onboarding Links
            </h4>
            <div className="text-xs grid grid-cols-2 gap-2">
              <button onClick={() => setTab('home')} className="hover:text-amber-400 text-left">Home</button>
              <button onClick={() => setTab('calculator')} className="hover:text-amber-400 text-left">Calculator</button>
              <button onClick={() => setTab('requirements')} className="hover:text-amber-400 text-left">Requirements</button>
              <button onClick={() => setTab('faq')} className="hover:text-amber-400 text-left">FAQ</button>
              <button onClick={() => setTab('blog')} className="hover:text-amber-400 text-left">Blog Hub</button>
              <button onClick={() => setTab('signup')} className="hover:text-amber-400 text-left text-amber-500 font-semibold">Start Now</button>
            </div>
          </div>

          {/* Col 4: Support & Instant Call */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-widest border-l-2 border-amber-500 pl-2">
              Support Core
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center space-x-2">
                <Phone size={12} className="text-amber-500" />
                <span className="text-neutral-300">Hubtel Assist: +233 30 700 0555</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={12} className="text-amber-500" />
                <span className="text-neutral-300">onboarding@uber.com.gh</span>
              </div>
              
              {/* WhatsApp Call to action */}
              <button
                onClick={handleWhatsAppTrigger}
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-3 rounded-lg flex items-center justify-center space-x-2 transition-all transform active:scale-95 text-xs"
              >
                <MessageSquare size={14} />
                <span>Chat via WhatsApp Support</span>
              </button>
            </div>
          </div>

        </div>

        {/* Separator */}
        <div className="border-t border-neutral-800 my-8"></div>

        {/* Legal Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-600">
          <div>
            <span>&copy; {new Date().getFullYear()} Uber Ghana Driver Onboarding Portal. All rights reserved.</span>
            <span className="block sm:inline sm:ml-4">
              Authorized partner system powered by Google Gemini AI and Secure Storage.
            </span>
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <a href="https://www.uber.com/gh/en/drive/" target="_blank" rel="noreferrer" className="hover:text-neutral-400 flex items-center">
              <span>Official Uber Ghana</span>
              <ExternalLink size={10} className="ml-1" />
            </a>
            <button onClick={() => setTab('admin')} className="hover:text-amber-400 text-neutral-500 font-semibold">
              Admin Area
            </button>
          </div>
        </div>
      </div>

      {/* WhatsApp Dialog Simulator popup */}
      {showWSIM && (
        <div className="fixed bottom-24 right-6 bg-[#075e54] text-white p-4 rounded-2xl shadow-2xl max-w-xs z-50 animate-scale-up font-sans border border-green-700">
          <div className="flex items-center space-x-2 mb-2 border-b border-green-800 pb-2">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold">W</div>
            <div>
              <h5 className="text-xs font-bold">Uber Ghana WhatsApp Desk</h5>
              <span className="text-[9px] text-[#25d366]">Online • Typically replies instantly</span>
            </div>
          </div>
          <p className="text-[11px] leading-relaxed mb-3">
            {language === 'en'
              ? "Akwaaba! Need help setting up your driver profile? Drop us a 'Hello Uber' message and our regional lead will reply in English or Twi!"
              : "Akwaaba! Wo hia mmoa na woatumi agye wo driver profile ato hɔ? Kyerɛw yɛn 'Hello Uber' mprempren ara na yɛaboa wo!"}
          </p>
          <div className="flex justify-between items-center bg-[#128c7e] rounded-lg p-2 text-[10px] font-bold cursor-pointer hover:bg-green-500 transition-colors">
            <span>SEND: &quot;Hello Uber, I want to drive&quot;</span>
            <span>📱</span>
          </div>
        </div>
      )}
    </footer>
  );
};
