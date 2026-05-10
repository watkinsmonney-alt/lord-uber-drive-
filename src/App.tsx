import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Homepage } from './components/Homepage';
import { EarningsCalculator } from './components/EarningsCalculator';
import { RequirementsPage } from './components/RequirementsPage';
import { FAQPage } from './components/FAQPage';
import { BlogPage } from './components/BlogPage';
import { SignUpPage } from './components/SignUpPage';
import { DashboardPage } from './components/DashboardPage';
import { AdminPage } from './components/AdminPage';
import { Footer } from './components/Footer';
import { AIChatbot } from './components/AIChatbot';
import { initializeDatabase } from './services/db';

export default function App() {
  const [language, setLanguage] = useState<'en' | 'tw'>('en');
  const [tab, setTab] = useState<string>('home');
  const [driverPhone, setDriverSessionPhone] = useState<string>('');

  // Initial params parsed from Homepage for customized calculator routing
  const [quickCalculatorParams, setQuickCalculatorParams] = useState<{ city: string; hours: number } | null>(null);

  // Initialize DB on Startup to populate seed data
  useEffect(() => {
    initializeDatabase();
    
    // Auto restore previous session if stored in localStorage
    const savedDrivers = JSON.parse(localStorage.getItem('drivers') || '[]');
    if (savedDrivers.length > 0) {
      // By default restore the newest registered user as active session for high convenience in demo
      const newest = savedDrivers[savedDrivers.length - 1];
      if (newest && newest.phone) {
        setDriverSessionPhone(newest.phone);
      }
    }
  }, []);

  // Sync quick parameters from Homepage to EarningsCalculator page
  const handlePropagateQuickParams = (city: string, hours: number) => {
    setQuickCalculatorParams({ city, hours });
    setTab('calculator');
  };

  const handleClearQuickParams = () => {
    setQuickCalculatorParams(null);
  };

  const renderActiveTab = () => {
    switch (tab) {
      case 'home':
        return (
          <Homepage 
            language={language} 
            setTab={setTab} 
            setQuickCalculatorParams={handlePropagateQuickParams} 
          />
        );
      case 'calculator':
        return (
          <EarningsCalculator 
            language={language} 
            setTab={setTab} 
            quickParams={quickCalculatorParams}
            clearQuickParams={handleClearQuickParams}
          />
        );
      case 'requirements':
        return (
          <RequirementsPage 
            language={language} 
            setTab={setTab} 
          />
        );
      case 'faq':
        return (
          <FAQPage 
            language={language} 
          />
        );
      case 'blog':
        return (
          <BlogPage 
            language={language} 
            setTab={setTab}
          />
        );
      case 'signup':
        return (
          <SignUpPage 
            language={language} 
            setTab={setTab} 
            setDriverSessionPhone={setDriverSessionPhone}
            initialCity={quickCalculatorParams?.city}
            initialHours={quickCalculatorParams?.hours}
          />
        );
      case 'dashboard':
        return (
          <DashboardPage 
            language={language} 
            setTab={setTab} 
            driverPhone={driverPhone}
            setDriverSessionPhone={setDriverSessionPhone}
          />
        );
      case 'admin':
        return (
          <AdminPage 
            language={language} 
            setTab={setTab} 
          />
        );
      default:
        return (
          <Homepage 
            language={language} 
            setTab={setTab} 
            setQuickCalculatorParams={handlePropagateQuickParams} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col justify-between" id="app-wrapper">
      {/* Dynamic Navigation */}
      <Navbar 
        currentTab={tab} 
        setTab={setTab} 
        language={language} 
        setLanguage={setLanguage} 
        driverSessionPhone={driverPhone}
        setDriverSessionPhone={setDriverSessionPhone}
      />

      {/* Main Page Area */}
      <main className="flex-grow">
        {renderActiveTab()}
      </main>

      {/* Structured Footer */}
      <Footer 
        language={language} 
        setTab={setTab} 
      />

      {/* Smart Bilingual Agent Kofi */}
      <AIChatbot 
        language={language} 
        setTab={setTab} 
      />
    </div>
  );
}
