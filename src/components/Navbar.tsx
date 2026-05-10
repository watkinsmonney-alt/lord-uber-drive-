import React, { useState } from 'react';
import { Menu, X, Landmark, Globe, CheckCircle2, UserCircle, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  language: 'en' | 'tw';
  setLanguage: (lang: 'en' | 'tw') => void;
  driverSessionPhone: string;
  setDriverSessionPhone: (phone: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setTab,
  language,
  setLanguage,
  driverSessionPhone,
  setDriverSessionPhone
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statusSearch, setStatusSearch] = useState('');
  const [statusError, setStatusError] = useState('');

  const handleStatusSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusSearch.trim()) return;

    // Normalise searches
    const query = statusSearch.trim();
    const drivers = JSON.parse(localStorage.getItem('drivers') || '[]');
    const found = drivers.find((d: any) => 
      d.phone.includes(query) || d.email.toLowerCase() === query.toLowerCase()
    );

    if (found) {
      setDriverSessionPhone(found.phone);
      setTab('dashboard');
      setStatusSearch('');
      setStatusError('');
      setMobileMenuOpen(false);
    } else {
      setStatusError(language === 'en' ? 'Driver not found' : 'Yennya driver biara');
      setTimeout(() => setStatusError(''), 4000);
    }
  };

  const navItems = [
    { id: 'home', label: language === 'en' ? 'Home' : 'Ofie' },
    { id: 'calculator', label: language === 'en' ? 'Earnings' : 'Sika Akonta' },
    { id: 'requirements', label: language === 'en' ? 'Requirements' : 'Hwehwedeɛ' },
    { id: 'faq', label: language === 'en' ? 'FAQ' : 'Nsɛmmisa' },
    { id: 'blog', label: language === 'en' ? 'Blog' : 'Akyerɛw' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-neutral-950 text-white border-b border-neutral-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            onClick={() => { setTab('home'); setMobileMenuOpen(false); }}
            className="flex items-center space-x-2 cursor-pointer group"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center font-black text-black text-xl tracking-tighter transform group-hover:scale-105 transition-transform">
              U
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight">Uber</span>
              <span className="font-mono text-xs text-amber-500 pl-1 font-semibold uppercase">Ghana Onboarding</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setTab(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentTab === item.id
                    ? 'text-amber-500 font-semibold bg-neutral-900 border-b-2 border-amber-500'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* User & Lang Actions (Desktop) */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Quick Status Lookup */}
            <form onSubmit={handleStatusSearch} className="relative flex items-center">
              <input
                type="text"
                placeholder={language === 'en' ? "Phone or email status..." : "Hwe wo ho nkyerɛwee..."}
                value={statusSearch}
                onChange={(e) => setStatusSearch(e.target.value)}
                className="bg-neutral-900 text-xs px-3 py-1.5 rounded-lg border border-neutral-700 focus:outline-none focus:border-amber-500 w-36 lg:w-44 placeholder-neutral-500 text-white"
              />
              <button 
                type="submit" 
                className="absolute right-2 text-neutral-400 hover:text-amber-500"
              >
                🔎
              </button>
              {statusError && (
                <div className="absolute top-10 right-0 bg-red-900 text-white text-[10px] px-2 py-1 rounded shadow-md flex items-center space-x-1 animate-bounce z-50">
                  <ShieldAlert size={12} />
                  <span>{statusError}</span>
                </div>
              )}
            </form>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'tw' : 'en')}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-semibold hover:border-neutral-600 transition-all text-neutral-200"
              title="Change Language"
            >
              <Globe size={14} className="text-amber-500 animate-spin-slow" />
              <span>{language === 'en' ? 'Twi' : 'English'}</span>
            </button>

            {/* Driver Session / Action buttons */}
            {driverSessionPhone ? (
              <button
                onClick={() => setTab('dashboard')}
                className="flex items-center space-x-1 bg-amber-500 text-black font-semibold text-xs px-3 py-1.5 rounded-lg hover:bg-amber-400 transition-colors"
              >
                <UserCircle size={14} />
                <span>Dashboard</span>
              </button>
            ) : (
              <button
                onClick={() => setTab('signup')}
                className="bg-amber-500 text-black font-bold text-xs px-4 py-2 rounded-lg hover:bg-amber-400 font-sans shadow-md transform hover:-translate-y-0.5 active:translate-y-0 transition-all"
                id="btn-nav-signup"
              >
                {language === 'en' ? 'Apply to Drive' : 'Yɛ driver koraa'}
              </button>
            )}

            {/* Admin Switcher */}
            <button
              onClick={() => setTab('admin')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border ${
                currentTab === 'admin'
                  ? 'border-red-500 text-red-400 bg-red-950/20'
                  : 'border-neutral-800 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              Portal admin
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Mobile language toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'tw' : 'en')}
              className="p-1 px-2 rounded bg-neutral-900 text-xs font-semibold hover:bg-neutral-800 text-neutral-300"
            >
              {language === 'en' ? 'Twi' : 'Eng'}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neutral-400 hover:text-white hover:bg-neutral-905 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-neutral-950 border-t border-neutral-800 px-2 pt-2 pb-4 space-y-2 animate-fade-in">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setTab(item.id); setMobileMenuOpen(false); }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentTab === item.id
                    ? 'text-amber-500 bg-neutral-900 font-bold'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 pb-2 border-t border-neutral-800">
            {/* Status search on mobile */}
            <form onSubmit={handleStatusSearch} className="px-3 mb-3 relative">
              <input
                type="text"
                placeholder={language === 'en' ? "Status search (phone/email)..." : "Hwe wo ho nkyerɛwee..."}
                value={statusSearch}
                onChange={(e) => setStatusSearch(e.target.value)}
                className="w-full bg-neutral-900 text-sm px-3 py-2 rounded-lg border border-neutral-700 focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500"
              />
              <button type="submit" className="absolute right-6 top-2.5 text-neutral-400">
                🔎
              </button>
            </form>

            <div className="flex flex-col space-y-2 px-3">
              {driverSessionPhone ? (
                <button
                  onClick={() => { setTab('dashboard'); setMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center space-x-2 bg-amber-500 text-black font-bold py-2 rounded-md"
                >
                  <UserCircle size={16} />
                  <span>My Dashboard</span>
                </button>
              ) : (
                <button
                  onClick={() => { setTab('signup'); setMobileMenuOpen(false); }}
                  className="w-full text-center bg-amber-500 text-black font-bold py-2 rounded-md shadow-md"
                >
                  {language === 'en' ? 'Apply to Drive' : 'Yɛ driver koraa'}
                </button>
              )}

              <button
                onClick={() => { setTab('admin'); setMobileMenuOpen(false); }}
                className="w-full text-center border border-neutral-800 text-neutral-400 font-semibold py-2 rounded-md bg-neutral-900"
              >
                Portal admin
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
