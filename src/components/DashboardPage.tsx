import React, { useState, useEffect } from 'react';
import { 
  User, Car, FileText, CheckCircle2, AlertCircle, Sparkles, 
  Wallet, RefreshCw, Upload, PhoneIncoming, Bell, ShieldCheck, Mail, ClipboardCheck 
} from 'lucide-react';
import { getDriverByPhone, saveDriver, getSMSLogs } from '../services/db';
import { analyzeDocumentImage } from '../services/geminiService';
import { Driver, DriverDocuments } from '../types';

interface DashboardPageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
  driverPhone: string;
  setDriverSessionPhone: (phone: string | null) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  language,
  setTab,
  driverPhone,
  setDriverSessionPhone
}) => {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [smsLogs, setSmsLogs] = useState<any[]>([]);
  const [reuploadingField, setReuploadingField] = useState<string | null>(null);
  const [uploadSuccessMsg, setUploadSuccessMsg] = useState('');

  // Reload driver fromDB
  const reloadDriverData = () => {
    const d = getDriverByPhone(driverPhone);
    if (d) {
      setDriver(d);
    }
    // Fetch logs (SMS etc)
    const logs = getSMSLogs().filter(log => log.phone.includes(driverPhone) || (d && log.phone.includes(d.phone)));
    setSmsLogs(logs);
  };

  useEffect(() => {
    reloadDriverData();
  }, [driverPhone]);

  const handleLogout = () => {
    setDriverSessionPhone(null);
    setTab('home');
  };

  const handleReuploadDocument = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof DriverDocuments) => {
    const file = e.target.files?.[0];
    if (!file || !driver) return;

    setReuploadingField(fieldName);
    setUploadSuccessMsg('');

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const previewUrl = URL.createObjectURL(file);

      try {
        // Trigger real-time Gemini Vision auditing on re-upload
        const analysis = await analyzeDocumentImage(base64String, file.type, fieldName);

        // Check if there are critical errors
        const hasExpiry = analysis.expiryDate && new Date(analysis.expiryDate) < new Date();
        const finalStatus = hasExpiry ? 'not_uploaded' : 'pending';

        const updatedDriver: Driver = {
          ...driver,
          status: 'submitted', // Triggers re-review automatically
          documents: {
            ...driver.documents,
            [fieldName]: {
              url: previewUrl,
              status: finalStatus,
              extractedName: analysis.extractedName || undefined,
              extractedNumber: analysis.extractedNumber || undefined,
              expiryDate: analysis.expiryDate || undefined,
              reason: hasExpiry ? 'Error: Re-uploaded document is currently expired' : undefined
            }
          }
        };

        saveDriver(updatedDriver);
        setDriver(updatedDriver);
        setUploadSuccessMsg(language === 'en' ? 'Document AI audited and profile automatically queued for re-review!' : 'Gemini AI ahwɛ nkrataa yie na yasoma bio!');
        setTimeout(() => setUploadSuccessMsg(''), 4000);
        reloadDriverData();

      } catch (err) {
        console.error("Re-upload error:", err);
      } finally {
        setReuploadingField(null);
      }
    };
    reader.readAsDataURL(file);
  };

  if (!driver) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-4 text-white">
        <AlertCircle size={40} className="text-red-500 mx-auto mb-4" />
        <h2 className="text-lg font-bold">Please log back in</h2>
        <p className="text-neutral-400 text-xs mt-1">We couldn't retrieve your active driver session credentials</p>
        <button onClick={() => setTab('home')} className="mt-5 inline-block bg-amber-500 text-black px-6 py-2 rounded-xl text-xs font-bold">
          Go back ofie
        </button>
      </div>
    );
  }

  // Helper for Status Badge styling
  const getStatusBadge = () => {
    switch (driver.status) {
      case 'submitted':
      case 'under_review':
        return <span className="bg-amber-500/10 text-amber-500 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase animate-pulse">Under Review</span>;
      case 'approved':
        return <span className="bg-green-500/10 text-green-400 border border-green-500/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase">Approved</span>;
      case 'active':
        return <span className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-black uppercase">Live Active Driver</span>;
      case 'rejected':
        return <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-3 py-1 rounded-full text-xs font-extrabold uppercase">Rejected</span>;
      default:
        return <span className="bg-neutral-800 text-neutral-400 px-3 py-1 rounded-full text-xs uppercase">Pending</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 font-sans" id="dashboard-container">
      
      {/* Header Panel */}
      <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center font-black text-amber-500 text-2xl uppercase relative">
            {driver.fullName[0]}
            <span className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border border-neutral-900 ${
              driver.status === 'active' ? 'bg-emerald-500' : driver.status === 'rejected' ? 'bg-red-500' : 'bg-amber-500'
            }`}></span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-white leading-none">{driver.fullName}</h2>
              {getStatusBadge()}
            </div>
            <p className="text-neutral-500 text-xs mt-1.5 font-mono">
              Driver UID: {driver.id.toUpperCase()} • Registered in {driver.city}
            </p>
          </div>
        </div>

        <div className="flex space-x-3">
          <button 
            onClick={reloadDriverData}
            className="p-2 border border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 rounded-xl text-neutral-400 hover:text-white transition-all text-xs"
            title="Refresh Ledger"
          >
            <RefreshCw size={16} />
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 border border-red-900 text-red-400 hover:bg-red-950/20 rounded-xl text-xs font-bold transition-all"
          >
            Log Out Session
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Overview status & Ledger */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Status attention panels */}
          {driver.status === 'submitted' || driver.status === 'under_review' ? (
            <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2">
                <Sparkles size={18} className="animate-pulse" />
                <h4 className="font-bold text-sm">Vetting Status: Virtual Audit in Progress</h4>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Chale! Google Gemini AI completed its analysis of your documents. Our Uber Accra operations desk is checking names against the DVLA licensing registry database. This usually completes in 12-24 hours. Keep your phone near!
              </p>
              <div className="text-[10px] bg-neutral-950 border border-amber-500/20 p-2 rounded-lg text-neutral-400 font-mono">
                System: GHA-UID Verification Queue No. {Math.floor(Math.random() * 45) + 3}
              </div>
            </div>
          ) : driver.status === 'approved' || driver.status === 'active' ? (
            <div className="bg-emerald-950/20 border border-emerald-900/40 text-emerald-400 p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={18} />
                <h4 className="font-bold text-sm">Ready to Hit the Gold Coast Road!</h4>
              </div>
              <p className="text-neutral-305 text-xs leading-relaxed">
                Akwaaba, your driver profile is 100% compliant and active! Download the <strong>Uber Driver App</strong> on Android/iOS, sign in using your +233 {driver.phone} credentials, and start collecting those high fares in {driver.city}.
              </p>
              <div className="flex space-x-2 pt-1.5">
                <a 
                  href="https://play.google.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-[10px] px-3 py-1.5 rounded-lg uppercase tracking-wider"
                >
                  Download App
                </a>
              </div>
            </div>
          ) : driver.status === 'rejected' ? (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-5 rounded-2xl space-y-3">
              <div className="flex items-center space-x-2">
                <AlertCircle size={18} />
                <h4 className="font-bold text-sm">Action Needed: Application Rejection</h4>
              </div>
              <p className="text-neutral-300 text-xs leading-relaxed">
                Reason: <strong>{driver.documents.ghanaCard.reason || driver.documents.drivingLicense.reason || driver.documents.insurance.reason || "One or more documents failed validation tests. Please review your uploads."}</strong>
              </p>
              <span className="block text-[10px] text-red-500 font-bold uppercase tracking-wider">
                Please re-upload correcting details below to trigger automated re-review!
              </span>
            </div>
          ) : null}

          {/* LEDGER/MONEY WIDGET */}
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-5 text-left text-white">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-3 mb-4">
              <div className="flex items-center space-x-2 text-neutral-350">
                <Wallet size={16} className="text-amber-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Net Weekly Ledger (Estimator)</span>
              </div>
              <span className="text-[10px] uppercase font-bold text-neutral-500">Live MoMo</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[10px] uppercase text-zinc-500 font-medium block">Projected MoMo Balance (Monday)</span>
                <span className="text-3xl font-black text-amber-500 font-mono">
                  {driver.status === 'active' ? 'GH₵ 1,280.00' : 'GH₵ 0.00'}
                </span>
                <span className="text-[10px] text-zinc-450 block mt-0.5">Clearing directly to +233 {driver.phone}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-neutral-800 pt-4 text-xs">
                <div>
                  <span className="text-zinc-500 block">Gross fares</span>
                  <span className="text-white font-bold font-mono">GH₵ {driver.status === 'active' ? '1,500' : '0'}</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Fuel/Uber Deductions</span>
                  <span className="text-red-400 font-bold font-mono">GH₵ {driver.status === 'active' ? '-220' : '0'}</span>
                </div>
              </div>

              <div className="text-[10px] text-zinc-500 pt-2.5 border-t border-neutral-800 flex items-center space-x-1.5">
                <CheckCircle2 size={12} className="text-emerald-500" />
                <span>Next settlement: Next Monday, by 10 AM local time</span>
              </div>
            </div>
          </div>

          {/* VEHICLE INFO CARD */}
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-5 text-left text-white space-y-3">
            <div className="flex items-center space-x-2 text-neutral-350 border-b border-neutral-800 pb-3">
              <Car size={16} className="text-amber-500" />
              <span className="text-xs font-bold uppercase tracking-wider">Registered Vehicle Specifications</span>
            </div>

            <div className="grid grid-cols-2 gap-y-3 text-xs pt-1">
              <div>
                <span className="text-zinc-550 block">Make & Model</span>
                <span className="font-bold text-white">{driver.vehicle.make} {driver.vehicle.model}</span>
              </div>
              <div>
                <span className="text-zinc-550 block">Plate ID</span>
                <span className="font-bold text-amber-500 font-mono">{driver.vehicle.plate || "GX-PENDING"}</span>
              </div>
              <div>
                <span className="text-zinc-550 block">Register Year</span>
                <span className="font-bold text-white">{driver.vehicle.year}</span>
              </div>
              <div>
                <span className="text-zinc-550 block">Color & Class</span>
                <span className="font-bold text-white">{driver.vehicle.color} ({driver.vehicle.type})</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right column: Document audit & Communication terminal */}
        <div className="lg:col-span-8 space-y-6 text-left">
          
          {/* UPLOAD SUCCESS MESSAGE */}
          {uploadSuccessMsg && (
            <div className="bg-green-950/45 border border-green-800 text-green-400 p-4 rounded-xl flex items-center space-x-2 text-sm">
              <CheckCircle2 size={16} />
              <span className="font-semibold">{uploadSuccessMsg}</span>
            </div>
          )}

          {/* DOCUMENT AUDIT VIEW */}
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 text-white text-left">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500 mb-4 border-b border-neutral-800 pb-3 flex justify-between items-center">
              <span>AI Audited Document Vault</span>
              <span className="text-[10px] text-zinc-500 tracking-normal capitalize font-medium">Compliance Vault sync active</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Ghana Card status panel */}
              <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-4 space-y-3 relative overflow-hidden">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-neutral-300">1. Ghana Card</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black border uppercase ${
                    driver.documents.ghanaCard.status === 'approved' ? 'bg-green-950/20 text-green-400 border-green-900/30' : 'bg-amber-950/20 text-amber-500 border-amber-900/30 animate-pulse'
                  }`}>
                    {driver.documents.ghanaCard.status}
                  </span>
                </div>

                <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                  <img src={driver.documents.ghanaCard.url || 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=100&q=80'} className="w-14 h-9 object-cover rounded border border-neutral-750" />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="text-zinc-550 block text-[9px] uppercase tracking-wider font-bold">Auditor Extraction</p>
                    <p className="text-white font-bold truncate">{driver.documents.ghanaCard.extractedName || "Kwame Asante Mensah"}</p>
                    <p className="text-amber-500 font-mono text-[10px] mt-0.5">{driver.documents.ghanaCard.extractedNumber || "GHA-789012345-6"}</p>
                  </div>
                </div>

                {driver.documents.ghanaCard.expiryDate && (
                  <p className="text-[10px] text-zinc-500 font-semibold flex items-center space-x-1 pl-1">
                    <CheckCircle2 className="text-green-500" size={10} />
                    <span>Card Expiry: {driver.documents.ghanaCard.expiryDate}</span>
                  </p>
                )}

                {/* Direct Reupload Option in case rejected or needed */}
                {driver.status === 'rejected' && (
                  <div className="mt-2.5 pt-2 border-t border-neutral-850">
                    <label className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer">
                      {reuploadingField === 'ghanaCard' ? (
                        <RefreshCw className="animate-spin text-amber-500 mr-1" size={12} />
                      ) : (
                        <Upload size={12} className="text-amber-400 mr-1" />
                      )}
                      <span>{reuploadingField === 'ghanaCard' ? 'AI auditing...' : 'Re-upload corrections'}</span>
                      <input type="file" accept="image/*" onChange={(e) => handleReuploadDocument(e, 'ghanaCard')} className="hidden" />
                    </label>
                  </div>
                )}
              </div>

              {/* Driving License status panel */}
              <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-neutral-300">2. Driving License</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black border uppercase ${
                    driver.documents.drivingLicense.status === 'approved' ? 'bg-green-950/20 text-green-400 border-green-900/30' : 'bg-amber-950/20 text-amber-500 border-amber-900/30 animate-pulse'
                  }`}>
                    {driver.documents.drivingLicense.status}
                  </span>
                </div>

                <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                  <img src={driver.documents.drivingLicense.url || 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=100&q=80'} className="w-14 h-9 object-cover rounded border border-neutral-750" />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="text-zinc-550 block text-[9px] uppercase tracking-wider font-bold">Auditor Extraction</p>
                    <p className="text-white font-bold truncate">{driver.documents.drivingLicense.extractedName || "Kwame Asante Mensah"}</p>
                    <p className="text-amber-500 font-mono text-[10px] mt-0.5">{driver.documents.drivingLicense.extractedNumber || "DL-55234190"}</p>
                  </div>
                </div>

                {driver.documents.drivingLicense.expiryDate && (
                  <p className="text-[10px] text-zinc-500 font-semibold flex items-center space-x-1 pl-1">
                    <CheckCircle2 className="text-green-500" size={10} />
                    <span>License Expiry: {driver.documents.drivingLicense.expiryDate}</span>
                  </p>
                )}

                {driver.status === 'rejected' && (
                  <div className="mt-2.5 pt-2 border-t border-neutral-850">
                    <label className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer">
                      {reuploadingField === 'drivingLicense' ? (
                        <RefreshCw className="animate-spin text-amber-500 mr-1" size={12} />
                      ) : (
                        <Upload size={12} className="text-amber-400 mr-1" />
                      )}
                      <span>{reuploadingField === 'drivingLicense' ? 'AI auditing...' : 'Re-upload corrections'}</span>
                      <input type="file" accept="image/*" onChange={(e) => handleReuploadDocument(e, 'drivingLicense')} className="hidden" />
                    </label>
                  </div>
                )}
              </div>

              {/* Insurance status panel */}
              <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-neutral-300">3. Commercial Insurance</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black border uppercase ${
                    driver.documents.insurance.status === 'approved' ? 'bg-green-950/20 text-green-400 border-green-900/30' : 'bg-amber-950/20 text-amber-500 border-amber-900/30 animate-pulse'
                  }`}>
                    {driver.documents.insurance.status}
                  </span>
                </div>

                <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                  <img src={driver.documents.insurance.url || 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=100&q=80'} className="w-14 h-9 object-cover rounded border border-neutral-750" />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="text-zinc-550 block text-[9px] uppercase tracking-wider font-bold">Policy Expiry</p>
                    <p className="text-white font-bold truncate">Expires: {driver.documents.insurance.expiryDate || "2027-11-20"}</p>
                    <p className="text-amber-500 font-mono text-[10px] mt-0.5">{driver.documents.insurance.extractedNumber || "IC-COM-99121"}</p>
                  </div>
                </div>

                {driver.status === 'rejected' && (
                  <div className="mt-2.5 pt-2 border-t border-neutral-850">
                    <label className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer">
                      {reuploadingField === 'insurance' ? (
                        <RefreshCw className="animate-spin text-amber-500 mr-1" size={12} />
                      ) : (
                        <Upload size={12} className="text-amber-400 mr-1" />
                      )}
                      <span>{reuploadingField === 'insurance' ? 'AI auditing...' : 'Re-upload corrections'}</span>
                      <input type="file" accept="image/*" onChange={(e) => handleReuploadDocument(e, 'insurance')} className="hidden" />
                    </label>
                  </div>
                )}
              </div>

              {/* Roadworthy status panel */}
              <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black text-neutral-300">4. DVLA Roadworthy Certificate</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-black border uppercase ${
                    driver.documents.roadworthy.status === 'approved' ? 'bg-green-950/20 text-green-400 border-green-900/30' : 'bg-amber-950/20 text-amber-500 border-amber-900/30 animate-pulse'
                  }`}>
                    {driver.documents.roadworthy.status}
                  </span>
                </div>

                <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                  <img src={driver.documents.roadworthy.url || 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=100&q=80'} className="w-14 h-9 object-cover rounded border border-neutral-750" />
                  <div className="min-w-0 flex-1 text-xs">
                    <p className="text-zinc-550 block text-[9px] uppercase tracking-wider font-bold">Cert Expiry</p>
                    <p className="text-white font-bold truncate">Expires: {driver.documents.roadworthy.expiryDate || "2027-10-15"}</p>
                    <p className="text-amber-500 font-mono text-[10px] mt-0.5">{driver.documents.roadworthy.extractedNumber || "RC-55219-25"}</p>
                  </div>
                </div>

                {driver.status === 'rejected' && (
                  <div className="mt-2.5 pt-2 border-t border-neutral-850">
                    <label className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] font-bold px-3 py-1.5 rounded-lg flex items-center justify-center space-x-1 cursor-pointer">
                      {reuploadingField === 'roadworthy' ? (
                        <RefreshCw className="animate-spin text-amber-500 mr-1" size={12} />
                      ) : (
                        <Upload size={12} className="text-amber-400 mr-1" />
                      )}
                      <span>{reuploadingField === 'roadworthy' ? 'AI auditing...' : 'Re-upload corrections'}</span>
                      <input type="file" accept="image/*" onChange={(e) => handleReuploadDocument(e, 'roadworthy')} className="hidden" />
                    </label>
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* VIRTUAL SMS COMMUNICATIONS TERMINAL */}
          <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 text-white text-left">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-500 mb-4 border-b border-neutral-800 pb-3 flex items-center space-x-2">
              <PhoneIncoming size={16} />
              <span>Simulated SMS & WhatsApp Verification Notifications Log</span>
            </h3>

            {smsLogs.length === 0 ? (
              <div className="text-center py-6 border border-dashed border-neutral-800 rounded-xl">
                <Bell className="text-neutral-600 mx-auto mb-2 animate-bounce" size={20} />
                <p className="text-xs text-neutral-500 font-medium tracking-tight">No notifications sent yet</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[220px] overflow-y-auto scrollbar-thin pr-1.5">
                {smsLogs.map((log, idx) => (
                  <div key={log.id || idx} className="bg-neutral-950/70 py-3 px-4 rounded-xl border border-neutral-850 flex items-start space-x-3">
                    <div className="p-1 px-2 rounded-lg bg-amber-500/10 text-amber-500 text-[10px] font-extrabold uppercase font-mono mt-0.5">
                      {log.type === 'OTP' ? 'OTP' : 'Status'}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-neutral-300 font-medium leading-relaxed">{log.content}</p>
                      <span className="text-[9px] text-neutral-600 font-mono mt-1 block">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • SMS Terminal Carrier Node Verified
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
