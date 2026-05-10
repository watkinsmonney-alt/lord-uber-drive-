import React, { useState } from 'react';
import { User, Car, FileText, CheckCircle2, ShieldCheck, AlertCircle, HelpCircle } from 'lucide-react';

interface RequirementsPageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
}

export const RequirementsPage: React.FC<RequirementsPageProps> = ({ language, setTab }) => {
  const [activeSegment, setActiveSegment] = useState<'driver' | 'vehicle' | 'documents'>('driver');

  const segments = [
    { id: 'driver', label: language === 'en' ? "Driver Requirements" : "Driver Nkyerɛwee", icon: User },
    { id: 'vehicle', label: language === 'en' ? "Vehicle Specifications" : "Car Nkyerɛwee", icon: Car },
    { id: 'documents', label: language === 'en' ? "Document Checklist" : "Documents Checklist", icon: FileText }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans" id="requirements-page">
      
      {/* Page Header */}
      <div className="text-center space-y-3 mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 tracking-tight leading-none">
          {language === 'en' ? 'Uber Ghana Requirements Checklist' : 'Hwehwɛdeɛ mu nkyerɛwee'}
        </h1>
        <p className="text-neutral-500 text-xs sm:text-sm max-w-2xl mx-auto">
          {language === 'en'
            ? "Ensure both you and your vehicle comply with DVLA and Uber Ghana standards to bypass any operational delays during review."
            : "Siesie wo car ne wo ho nkyerɛwee na woatumi anya kwan fɛfɛɛfɛ koraa wɔ DVLA ne Uber Ghana standards mu."}
        </p>
      </div>

      {/* Segment Navigation */}
      <div className="flex border-b border-neutral-200 mb-8 max-w-lg mx-auto bg-neutral-100 p-1 rounded-xl">
        {segments.map((seg) => {
          const Icon = seg.icon;
          const isSelected = activeSegment === seg.id;
          return (
            <button
              key={seg.id}
              onClick={() => setActiveSegment(seg.id as any)}
              className={`flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isSelected
                  ? 'bg-amber-500 text-black shadow-md'
                  : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
              }`}
            >
              <Icon size={14} />
              <span>{seg.label}</span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Detail Body */}
        <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          
          {/* Driver Block */}
          {activeSegment === 'driver' && (
            <div className="space-y-6 animate-fade-in" id="req-driver-segment">
              <h3 className="text-xl font-bold text-neutral-950 tracking-tight border-b border-neutral-100 pb-3">
                {language === 'en' ? 'Driver Prerequsites (DVLA Standards)' : 'Kwan mmoa nso driver (DVLA)'}
              </h3>
              
              <ul className="space-y-4">
                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Age Limitation</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      You must be 21 years of age or older to register.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">DVLA Driver's License</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Must hold a valid, unexpired Class B or higher Ghanaian Driving License. Temporal licenses or learner tags are strictly rejected.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Identity Identification</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      A valid Ghana Card with registered bio-identity matches. The name on your Ghana Card must exactly match your driver's license.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Background Check Consent</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Willingness to undergo biometric and criminal record screenings conducted by Uber operations partners.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Smartphone Ownership</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      An Android/iOS device with working GPS location sensors, active internet data capacity, and an active Ghanaian phone number format.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          )}

          {/* Vehicle Block */}
          {activeSegment === 'vehicle' && (
            <div className="space-y-6 animate-fade-in" id="req-vehicle-segment">
              <h3 className="text-xl font-bold text-neutral-950 tracking-tight border-b border-neutral-100 pb-3">
                {language === 'en' ? 'Uber Vehicle Specifications (Ghana Markets)' : 'Uber Car Specifications dyie'}
              </h3>
              
              <ul className="space-y-4">
                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Vehicle Age / Model Year</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Must be 2015/2016 model or newer in Accra-Metropolis, and 2014 or newer in Kumasi or Takoradi markets.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">4-Door Layout Config</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Must feature 4 functional passenger doors. 2-door coupes, commercial pickups, or delivery cargo vans are ineligible for passenger ridehaul.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Working Air Conditioning (CFC-free)</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Rider feedback strongly favors active climate control. Fully operational AC is mandatory.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Solid Bodywork & Interior</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      No structural body damages, missing hubcaps, loose cables, or torn upholstery. Vehicles undergo inspection during hub onboarding.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          )}

          {/* Documents Block */}
          {activeSegment === 'documents' && (
            <div className="space-y-6 animate-fade-in" id="req-documents-segment">
              <h3 className="text-xl font-bold text-neutral-950 tracking-tight border-b border-neutral-100 pb-3">
                {language === 'en' ? 'Active Compliance Document Checklist' : 'Documents a wobeyi koraa'}
              </h3>
              
              <ul className="space-y-4">
                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">The Ghana Card</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Government issued identity card issued by National Identification Authority (NIA). Clear crop showing front and back.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">DVLA Driver's License</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Front side showing clear license holder photo, Class B or higher designation, and DVLA validation markers.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">Comprehensive Car Insurance Certificate</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Must clearly list vehicle plate registration, year, make and model. Specifically must validate passenger commercial rides or hackney cover.
                    </p>
                  </div>
                </li>

                <li className="flex space-x-3 items-start">
                  <CheckCircle2 className="text-amber-500 shrink-0 mt-1" size={16} />
                  <div>
                    <strong className="text-neutral-950 text-sm sm:text-base">DVLA Roadworthiness Certificate</strong>
                    <p className="text-xs sm:text-sm text-neutral-550 leading-relaxed">
                      Official DVLA safety inspection sticker, clear readable dates. Close-to-expiration certificates trigger warnings.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          )}

        </div>

        {/* Right Info pane */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Card 1: AI scans warning */}
          <div className="bg-amber-500 text-black rounded-2xl p-6 space-y-4 border border-amber-600">
            <div className="flex items-center space-x-2">
              <ShieldCheck size={20} className="text-neutral-950 fill-current" />
              <h4 className="text-sm font-bold uppercase tracking-wider">{language === 'en' ? 'Smart Verification Active' : 'AI Onboarding adwuma'}</h4>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed">
              {language === 'en'
                ? "Our sign-up process has Gemini Vision AI enabled. Upload clear, non-glare photos of your documents. The AI reads names and expirations instantly to save you typing!"
                : "Yɛka wo Ghana card mfonini a, yɛn AI no bɛscan na bue wo profile fɛfɛɛfɛ koraa. Eye na epae mmerɛ!"}
            </p>
          </div>

          {/* Card 2: Help Hotline */}
          <div className="bg-neutral-900 text-white rounded-2xl p-6 border border-neutral-800 space-y-3">
            <span className="text-[10px] text-amber-500 font-bold uppercase font-mono block">Support desk</span>
            <h4 className="text-sm font-bold">{language === 'en' ? 'Need help checking models?' : 'Car model kyerɛ asɛm?'}</h4>
            <p className="text-neutral-400 text-xs leading-relaxed">
              Are you unsure if your hatchback or salon car meets the eligibility cutoff? Direct your car brand to Kofi chatbot at the bottom-right corner for immediate response!
            </p>
            <button
              onClick={() => setTab('signup')}
              className="w-full bg-amber-500 text-black py-2 rounded-lg text-xs font-bold hover:bg-amber-400 transition-colors"
            >
              Start Application Page
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
