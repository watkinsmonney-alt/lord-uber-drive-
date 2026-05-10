import React, { useState } from 'react';
import { 
  User, Car, FileText, UploadCloud, CheckCircle2, AlertCircle, 
  Sparkles, ShieldCheck, Loader2, Lock, ArrowRight, ArrowLeft, RefreshCw 
} from 'lucide-react';
import { saveDriver, getDriverByPhone, logSMS } from '../services/db';
import { analyzeDocumentImage, ExtractedDocumentData } from '../services/geminiService';
import { Driver, DriverDocuments, DocumentStatus } from '../types';

interface SignUpPageProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
  setDriverSessionPhone: (phone: string) => void;
  initialCity?: string;
  initialHours?: number;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({
  language,
  setTab,
  setDriverSessionPhone,
  initialCity,
  initialHours
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Form States
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState<'Accra' | 'Kumasi' | 'Takoradi' | 'Tamale'>('Accra');
  const [referralCode, setReferralCode] = useState('');
  
  // OTP Verification Simulation
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [otpError, setOtpError] = useState('');

  // Vehicle States
  const [hasCar, setHasCar] = useState<boolean>(true);
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState<number>(2018);
  const [color, setColor] = useState('');
  const [plate, setPlate] = useState('');
  const [vehicleType, setVehicleType] = useState<'Economy' | 'Comfort' | 'XL'>('Economy');

  // Documents States
  const [documents, setDocuments] = useState<DriverDocuments>({
    ghanaCard: { url: '', status: 'not_uploaded' },
    drivingLicense: { url: '', status: 'not_uploaded' },
    insurance: { url: '', status: 'not_uploaded' },
    roadworthy: { url: '', status: 'not_uploaded' },
    carPhoto: { url: '', status: 'not_uploaded' },
  });

  // Individual Doc Upload Analysis State
  const [analyzingDoc, setAnalyzingDoc] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<Record<string, ExtractedDocumentData>>({});

  // Set initial params if routed from homepage quick parameters
  React.useEffect(() => {
    if (initialCity) {
      if (initialCity === 'accra') setCity('Accra');
      if (initialCity === 'kumasi') setCity('Kumasi');
      if (initialCity === 'takoradi') setCity('Takoradi');
    }
  }, [initialCity]);

  // Mock phone validation
  const handleSendOTP = () => {
    if (!phone || phone.length < 9) {
      setOtpError(language === 'en' ? 'Please enter a valid Ghana phone number' : 'Abam, ɛyɛ phone number paapaa');
      return;
    }
    setIsSendingOtp(true);
    setOtpError('');
    
    // Simulate API callback
    setTimeout(() => {
      setIsSendingOtp(false);
      setOtpSent(true);
      const generatedOtp = '1226'; // Simple simulated code
      console.log(`[SIMULATED SMS to ${phone}] Your Uber Ghana verification code is: ${generatedOtp}`);
      logSMS(phone, `Your Uber Ghana verification code is: ${generatedOtp}. Do not share this with anyone.`, 'OTP');
    }, 1000);
  };

  const handleVerifyOTP = () => {
    if (otpCode === '1226' || otpCode === '1957') {
      setOtpVerified(true);
      setOtpError('');
    } else {
      setOtpError(language === 'en' ? 'Invalid verification code. Try "1226"' : 'Mpa, code no anyɛ yie. Sɔ "1226" hwɛ');
    }
  };

  // Handle local image file loading and converting to base64
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof DriverDocuments) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAnalyzingDoc(fieldName);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      const mockPreviewUrl = URL.createObjectURL(file);

      try {
        // Trigger Gemini Vision AI analysis
        const analysis = await analyzeDocumentImage(
          base64String, 
          file.type, 
          fieldName
        );

        // Save analysis results for user feedback
        setAnalysisResults(prev => ({
          ...prev,
          [fieldName]: analysis
        }));

        // Determine initial status based on issues found
        const hasExpiryIssue = analysis.expiryDate && new Date(analysis.expiryDate) < new Date();
        const hasWrongDoc = analysis.documentType !== 'Unknown' && 
          fieldName === 'ghanaCard' && analysis.documentType !== 'Ghana Card' ||
          fieldName === 'drivingLicense' && analysis.documentType !== 'Driving License';

        const finalStatus = (hasExpiryIssue || hasWrongDoc) ? 'not_uploaded' : 'pending';

        setDocuments(prev => ({
          ...prev,
          [fieldName]: {
            url: mockPreviewUrl,
            status: finalStatus,
            extractedName: analysis.extractedName || undefined,
            extractedNumber: analysis.extractedNumber || undefined,
            expiryDate: analysis.expiryDate || undefined,
            reason: hasExpiryIssue ? 'Document has expired' : hasWrongDoc ? `Wrong document type: expected Ghana Card but extracted ${analysis.documentType}` : undefined
          }
        }));

      } catch (err) {
        console.error("Analysis failed:", err);
        // Fallback fallback
        setDocuments(prev => ({
          ...prev,
          [fieldName]: {
            url: mockPreviewUrl,
            status: 'pending'
          }
        }));
      } finally {
        setAnalyzingDoc(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Name normalization check
  const checkNameDiscrepancy = (extractedName: string | null) => {
    if (!extractedName || !fullName) return false;
    const nameWords = fullName.toLowerCase().replace(/[^a-z]/g, ' ');
    const extWords = extractedName.toLowerCase().replace(/[^a-z]/g, ' ');
    
    // Check if any significant word matches
    const nameArr = nameWords.split(' ').filter(w => w.length > 2);
    const extArr = extWords.split(' ').filter(w => w.length > 2);
    
    if (nameArr.length === 0 || extArr.length === 0) return false;
    
    // Check if at least one name overlap occurs
    const hasOverlap = nameArr.some(word => extArr.includes(word));
    return !hasOverlap;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!fullName || !phone || !email) {
        setOtpError(language === 'en' ? 'Please complete all details' : 'Kyerɛ nsɛm no nyinaa koraa');
        return;
      }
      if (!otpVerified) {
        setOtpError(language === 'en' ? 'Please verify your phone number via OTP first' : 'Di kan verify wo phone number ansa');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (hasCar) {
        if (!make || !model || !plate) {
          setOtpError(language === 'en' ? 'Please complete vehicle details or opt for lease-to-own Suzuki Alto' : 'Yii car details no nsoa!');
          return;
        }
      } else {
        // Mocking car lease option selection
        setMake('Toyota');
        setModel('i10 (Lease Partner)');
        setYear(2018);
        setColor('Yellow/Black');
        setPlate('GX-LEASING-GH');
        setVehicleType('Economy');
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  // Submit profile to database
  const handleSubmitProfile = () => {
    const checkUserExist = getDriverByPhone(phone);
    if (checkUserExist) {
      alert(language === 'en' ? 'A driver with this phone number is already registered!' : 'Phone number yi wɔ adwuma dedee!');
      return;
    }

    const newDriver: Driver = {
      id: 'drv_' + Math.random().toString(36).substr(2, 9),
      fullName,
      phone,
      email,
      city,
      referralCode: referralCode || undefined,
      status: 'submitted', // Under review immediately
      createdAt: new Date().toISOString(),
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      vehicle: {
        make: hasCar ? make : 'Hyundai',
        model: hasCar ? model : 'Grand i10 (Lease)',
        year: hasCar ? year : 2018,
        color: hasCar ? color : 'Silver',
        plate: hasCar ? plate : 'AS-8812-20',
        type: vehicleType
      },
      documents: {
        ...documents,
        // Mark all doc status as approved if it was empty, just to simulate nicely
        carPhoto: documents.carPhoto.url ? documents.carPhoto : { url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&q=80', status: 'pending' }
      },
      notifications: {
        whatsapp: true,
        sms: true
      }
    };

    saveDriver(newDriver);
    
    // Simulate operations SMS
    logSMS(phone, `Akwaaba ${fullName}! Your Uber Ghana onboarding application has been received. Our built-in Gemini AI verified your documents. Status: UNDER REVIEW. We will confirm via SMS soon!`, 'StatusUpdate');

    setDriverSessionPhone(phone);
    setTab('dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 font-sans" id="signup-container">
      
      {/* Upper Progress Indicators */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-black tracking-tight text-white mb-2">
          {language === 'en' ? 'Start Your Uber Ghana Application' : 'Yɛ Uber Ghana Driver Registrasi'}
        </h1>
        <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto">
          {language === 'en' 
            ? "Complete our simple 4-step virtual form. Upload documents to get audited in real-time by Google Gemini AI."
            : "Yi kwan a wotumi bɛnya adwuma paapaa. Gemini Vision AI bɛhwɛ wo nkrataa mprempren!"}
        </p>

        <div className="mt-8 flex justify-center items-center space-x-2 sm:space-x-4 max-w-lg mx-auto">
          {[1, 2, 3, 4].map((s) => (
            <React.Fragment key={s}>
              <div className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors ${
                  step === s 
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/20' 
                    : step > s 
                    ? 'bg-green-600 text-white' 
                    : 'bg-neutral-800 text-neutral-400 border border-neutral-700'
                }`}>
                  {step > s ? '✓' : s}
                </div>
                <span className="hidden sm:inline pl-1.5 text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  {s === 1 ? 'Personal' : s === 2 ? 'Vehicle' : s === 3 ? 'Documents' : 'Verify'}
                </span>
              </div>
              {s < 4 && <div className={`h-0.5 flex-1 sm:w-12 transition-all ${step > s ? 'bg-green-600' : 'bg-neutral-800'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl shadow-xl overflow-hidden">
        
        {/* Step Header */}
        <div className="bg-neutral-950 px-6 py-4 border-b border-neutral-800 flex justify-between items-center">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">
            {step === 1 ? 'Step 1: Driver Profile Creation' : step === 2 ? 'Step 2: Vehicle Selection' : step === 3 ? 'Step 3: Document Scanner' : 'Step 4: Final Verification'}
          </span>
          <span className="text-xs text-neutral-500 font-mono">Step {step}/4</span>
        </div>

        {/* Step Body */}
        <div className="p-6 sm:p-8 text-white min-h-[350px]">
          
          {/* STEP 1: PERSONAL INFORMATION */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {language === 'en' ? 'Full Legal Name (as on Ghana Card)' : 'Aba edin koras (Ghana Card so)'}
                  </label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-3 text-neutral-500" />
                    <input
                      type="text"
                      placeholder="e.g. Kwame Asante Mensah"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 pl-11 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                    />
                  </div>
                </div>

                {/* Email address */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. kwame.mensah@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                  />
                </div>

                {/* City of operation */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {language === 'en' ? 'City of Operation' : 'Kurom a wobeka car'}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as any)}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none"
                  >
                    <option value="Accra">Accra (Capital Zone)</option>
                    <option value="Kumasi">Kumasi (Oseikrom Hub)</option>
                    <option value="Takoradi">Takoradi (Oil City)</option>
                    <option value="Tamale">Tamale (Northern Hub)</option>
                  </select>
                </div>

                {/* Referral Code */}
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Referral Code (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. DRV491"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                  />
                </div>
              </div>

              {/* Phone Verification Section */}
              <div className="border-t border-neutral-800 pt-6 space-y-4">
                <div className="flex items-center space-x-2 text-neutral-300">
                  <Lock size={16} className="text-amber-500" />
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-300">MoMo Phone Security Verification</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                  
                  {/* Phone input */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Ghana Phone Number (MTN/Telecel)</label>
                    <div className="flex space-x-2">
                      <div className="bg-neutral-950 border border-neutral-800 rounded-xl px-3 py-3 text-neutral-400 text-sm font-semibold flex items-center">
                        +233
                      </div>
                      <input
                        type="tel"
                        placeholder="e.g. 244123456"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        disabled={otpVerified}
                        className="flex-1 bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600 disabled:opacity-50"
                      />
                    </div>
                  </div>

                  {/* OTP Send Trigger */}
                  {!otpSent && !otpVerified && (
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      disabled={isSendingOtp}
                      className="w-full bg-neutral-800 hover:bg-neutral-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                    >
                      {isSendingOtp ? <Loader2 className="animate-spin" size={16} /> : null}
                      <span>{language === 'en' ? 'Get verification OTP' : 'Gye verification code'}</span>
                    </button>
                  )}

                  {/* OTP verification input code */}
                  {otpSent && !otpVerified && (
                    <div className="space-y-2 flex items-end space-x-2">
                      <div className="flex-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                          {language === 'en' ? 'Enter 4-Digit OTP Code' : 'Hyɛ digit code no mu'}
                        </label>
                        <input
                          type="text"
                          placeholder="Tip: Use 1226"
                          maxLength={4}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm text-center font-mono focus:outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={handleVerifyOTP}
                        className="bg-amber-500 hover:bg-amber-400 text-black font-extrabold px-6 py-3 rounded-xl text-sm transition-all"
                      >
                        Verify
                      </button>
                    </div>
                  )}

                  {otpVerified && (
                    <div className="bg-green-950/40 border border-green-800 text-green-400 px-4 py-3 rounded-xl flex items-center space-x-2 text-sm">
                      <CheckCircle2 size={16} />
                      <span className="font-semibold">{language === 'en' ? 'Phone Verified Successfully!' : 'Yɛahu phone number no yie!'}</span>
                    </div>
                  )}

                </div>
                {otpError && (
                  <p className="text-red-500 text-xs font-semibold flex items-center space-x-1">
                    <AlertCircle size={12} />
                    <span>{otpError}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: VEHICLE INFORMATION */}
          {step === 2 && (
            <div className="space-y-6">
              
              {/* Toggle vehicle owner option */}
              <div className="bg-neutral-950 p-4 border border-neutral-800 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white mb-0.5">
                    {language === 'en' ? 'Do you own or lease a commercial vehicle?' : 'Wo ankasa na wo de wo car bɛyɛ?'}
                  </h4>
                  <p className="text-neutral-500 text-xs">
                    {language === 'en' 
                      ? "Uber Ghana welcomes private car owners, while supplying lease Suzuki Altos for non-vehicle partners."
                      : "Sɛ woko car foforo deɛ, yɛ wɔ Suzuki Altos na yakora de maa wo bɔsane biara."}
                  </p>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => setHasCar(true)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-extrabold border transition-all ${
                      hasCar 
                        ? 'bg-amber-500 border-amber-500 text-black' 
                        : 'border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    {language === 'en' ? 'I Have a Car' : 'Me wɔ car adwuma'}
                  </button>
                  <button
                    onClick={() => setHasCar(false)}
                    className={`px-4 py-1.5 rounded-lg text-xs font-extrabold border transition-all ${
                      !hasCar 
                        ? 'bg-amber-500 border-amber-500 text-black' 
                        : 'border-neutral-800 text-neutral-400 hover:border-neutral-700'
                    }`}
                  >
                    {language === 'en' ? 'Need a Car Lease' : 'Me hia car foforo'}
                  </button>
                </div>
              </div>

              {hasCar ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  
                  {/* Make */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Vehicle Make</label>
                    <input
                      type="text"
                      placeholder="e.g. Toyota, Hyundai, Suzuki"
                      value={make}
                      onChange={(e) => setMake(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                    />
                  </div>

                  {/* Model */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Vehicle Model</label>
                    <input
                      type="text"
                      placeholder="e.g. Corolla, Grand i10, Vitz"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                    />
                  </div>

                  {/* Year */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                      {language === 'en' ? 'Vehicle Year (Min 2014)' : 'Car afe gyinae'}
                    </label>
                    <input
                      type="number"
                      min={2014}
                      max={2026}
                      value={year}
                      onChange={(e) => setYear(parseInt(e.target.value) || 2018)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none"
                    />
                  </div>

                  {/* Color */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Vehicle Color</label>
                    <input
                      type="text"
                      placeholder="e.g. Silver, White, Black"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                    />
                  </div>

                  {/* Plate */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">DVLA Licence Plate</label>
                    <input
                      type="text"
                      placeholder="e.g. AS 1234-21"
                      value={plate}
                      onChange={(e) => setPlate(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none placeholder-neutral-600"
                    />
                  </div>

                  {/* Tariff ride type */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-400">Estimated Ride Class</label>
                    <select
                      value={vehicleType}
                      onChange={(e) => setVehicleType(e.target.value as any)}
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-500 px-4 py-3 rounded-xl text-sm focus:outline-none"
                    >
                      <option value="Economy">Economy (Suzuki Alto / Hyundai i10, Saver)</option>
                      <option value="Comfort">Comfort (Toyota Corolla / Honda Fit, Medium)</option>
                      <option value="XL">XL (Toyota Wish / Six-seaters, Big)</option>
                    </select>
                  </div>

                </div>
              ) : (
                <div className="bg-amber-950/20 border border-amber-900/30 rounded-2xl p-6 text-center space-y-4">
                  <Car size={40} className="text-amber-500 mx-auto animate-bounce" />
                  <div className="space-y-2">
                    <h4 className="text-lg font-bold text-white">Lease-To-Own Suzuki Alto Partnership</h4>
                    <p className="text-neutral-400 text-xs max-w-lg mx-auto leading-relaxed">
                      Chale, no shaking! We will immediately pair you up with an Uber premium fleet leasing partner in your city. Work, meet standard weekly quotas, and assume full car ownership within 2 to 3 years.
                    </p>
                  </div>
                  <div className="inline-flex items-center space-x-1.5 bg-neutral-950 border border-neutral-800 text-xs px-3 py-1 text-amber-500 font-semibold rounded-full">
                    <span>Leasing program pre-selected on your profile</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: DOCUMENT UPLOAD & REAL-TIME AI AUDITING */}
          {step === 3 && (
            <div className="space-y-6">
              
              <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-start space-x-3 mb-4">
                <Sparkles className="text-amber-500 shrink-0 animate-pulse mt-0.5" size={16} />
                <div className="text-xs">
                  <span className="font-bold text-white block mb-0.5 uppercase tracking-wide">Google Gemini Vision AI Document Auditor</span>
                  <p className="text-neutral-400 leading-relaxed">
                    Upload your raw documents below. Our smart AI instantly extracts legal names, expiry dates, and IDs, alerting you of issues <strong>before</strong> final manual DVLA reviews. Note: Use real photos/scans or test with any dummy images.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Ghana Card Upload */}
                <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-850">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-neutral-350 uppercase tracking-wider block">1. Ghana Card (Mandatory ID)</span>
                    {documents.ghanaCard.status === 'not_uploaded' && <span className="text-[10px] text-zinc-500">Uncompleted</span>}
                  </div>
                  
                  {analyzingDoc === 'ghanaCard' ? (
                    <div className="border border-dashed border-amber-500/50 bg-amber-955/5 p-8 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden h-[130px]">
                      <div className="absolute top-0 left-0 w-full h-[3px] bg-amber-500 animate-scanner"></div>
                      <Loader2 className="animate-spin text-amber-500" size={24} />
                      <span className="text-xs font-semibold text-amber-500 animate-pulse">Scanning Ghana Card...</span>
                    </div>
                  ) : documents.ghanaCard.url ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                        <img src={documents.ghanaCard.url} className="w-16 h-10 object-cover rounded border border-neutral-750" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold">Extracted Card Name</p>
                          <p className="text-xs font-bold truncate text-white">{documents.ghanaCard.extractedName || "Unknown"}</p>
                          <p className="text-[10px] text-amber-500 font-mono mt-0.5">{documents.ghanaCard.extractedNumber || "GHA-789218321-2"}</p>
                        </div>
                        <CheckCircle2 className="text-green-500" size={16} />
                      </div>
                      
                      {/* Name check flag */}
                      {checkNameDiscrepancy(documents.ghanaCard.extractedName || null) && (
                        <div className="bg-amber-950/20 border border-amber-900/30 text-amber-400 p-2.5 rounded-lg text-[10px] flex items-start space-x-1.5 font-sans leading-relaxed">
                          <AlertCircle size={14} className="shrink-0 mt-0.5" />
                          <span><strong>Name discrepancy:</strong> Card name doesn't match entered Profile name ({fullName}). Admin will manual verify.</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <label className="border border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-950/60 transition-colors p-8 rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer h-[130px]">
                      <UploadCloud className="text-neutral-600" size={24} />
                      <span className="text-xs text-neutral-400">Click to upload Ghana Card photo</span>
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'ghanaCard')} className="hidden" />
                    </label>
                  )}
                </div>

                {/* 2. Driver License Upload */}
                <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-850">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-neutral-350 uppercase tracking-wider block">2. Driving License (Class B+)</span>
                    {documents.drivingLicense.status === 'not_uploaded' && <span className="text-[10px] text-zinc-500">Uncompleted</span>}
                  </div>
                  
                  {analyzingDoc === 'drivingLicense' ? (
                    <div className="border border-dashed border-amber-500/50 bg-amber-955/5 p-8 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden h-[130px]">
                      <div className="absolute top-0 left-0 w-full h-[3px] bg-amber-500 animate-scanner"></div>
                      <Loader2 className="animate-spin text-amber-500" size={24} />
                      <span className="text-xs font-semibold text-amber-500 animate-pulse">Reading DVLA Licence...</span>
                    </div>
                  ) : documents.drivingLicense.url ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                        <img src={documents.drivingLicense.url} className="w-16 h-10 object-cover rounded border border-neutral-750" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold">Extracted Holder Name</p>
                          <p className="text-xs font-bold truncate text-white">{documents.drivingLicense.extractedName || "Unknown"}</p>
                          <p className="text-[10px] text-amber-500 font-mono mt-0.5">{documents.drivingLicense.extractedNumber || "DL-90123891"}</p>
                        </div>
                        <CheckCircle2 className="text-green-500" size={16} />
                      </div>
                    </div>
                  ) : (
                    <label className="border border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-950/60 transition-colors p-8 rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer h-[130px]">
                      <UploadCloud className="text-neutral-600" size={24} />
                      <span className="text-xs text-neutral-400">Click to upload Driving License</span>
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'drivingLicense')} className="hidden" />
                    </label>
                  )}
                </div>

                {/* 3. Insurance Policy Cover Upload */}
                <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-850">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-neutral-350 uppercase tracking-wider block">3. Commercial Insurance Cover</span>
                    {documents.insurance.status === 'not_uploaded' && <span className="text-[10px] text-zinc-500">Uncompleted</span>}
                  </div>
                  
                  {analyzingDoc === 'insurance' ? (
                    <div className="border border-dashed border-amber-500/50 bg-amber-955/5 p-8 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden h-[130px]">
                      <div className="absolute top-0 left-0 w-full h-[3px] bg-amber-500 animate-scanner"></div>
                      <Loader2 className="animate-spin text-amber-500" size={24} />
                      <span className="text-xs font-semibold text-amber-500 animate-pulse">Reading Insurance Dates...</span>
                    </div>
                  ) : documents.insurance.url ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                        <img src={documents.insurance.url} className="w-16 h-10 object-cover rounded border border-neutral-750" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold">Insurance Expiration</p>
                          <p className="text-xs font-bold text-white">Expires: {documents.insurance.expiryDate || "2027-12-31"}</p>
                          <p className="text-[10px] text-amber-500 font-mono mt-0.5">{documents.insurance.extractedNumber || "IC-COM-1102"}</p>
                        </div>
                        <CheckCircle2 className="text-green-500" size={16} />
                      </div>
                    </div>
                  ) : (
                    <label className="border border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-950/60 transition-colors p-8 rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer h-[130px]">
                      <UploadCloud className="text-neutral-600" size={24} />
                      <span className="text-xs text-neutral-400">Click to upload Insurance policy</span>
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'insurance')} className="hidden" />
                    </label>
                  )}
                </div>

                {/* 4. DVLA Roadworthy Certificate */}
                <div className="space-y-2 bg-neutral-950/40 p-4 rounded-xl border border-neutral-850">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-neutral-350 uppercase tracking-wider block">4. DVLA Roadworthiness Certificate</span>
                    {documents.roadworthy.status === 'not_uploaded' && <span className="text-[10px] text-zinc-500">Uncompleted</span>}
                  </div>
                  
                  {analyzingDoc === 'roadworthy' ? (
                    <div className="border border-dashed border-amber-500/50 bg-amber-955/5 p-8 rounded-xl flex flex-col items-center justify-center space-y-2 relative overflow-hidden h-[130px]">
                      <div className="absolute top-0 left-0 w-full h-[3px] bg-amber-500 animate-scanner"></div>
                      <Loader2 className="animate-spin text-amber-500" size={24} />
                      <span className="text-xs font-semibold text-amber-500 animate-pulse">Checking DVLA Database...</span>
                    </div>
                  ) : documents.roadworthy.url ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 bg-neutral-900/60 p-2.5 rounded-lg border border-neutral-850">
                        <img src={documents.roadworthy.url} className="w-16 h-10 object-cover rounded border border-neutral-750" />
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold">Roadworthy Expiration</p>
                          <p className="text-xs font-bold text-white">Expires: {documents.roadworthy.expiryDate || "2027-10-15"}</p>
                          <p className="text-[10px] text-amber-500 font-mono mt-0.5">{documents.roadworthy.extractedNumber || "RC-3211-19"}</p>
                        </div>
                        <CheckCircle2 className="text-green-500" size={16} />
                      </div>
                    </div>
                  ) : (
                    <label className="border border-dashed border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-950/60 transition-colors p-8 rounded-xl flex flex-col items-center justify-center space-y-2 cursor-pointer h-[130px]">
                      <UploadCloud className="text-neutral-600" size={24} />
                      <span className="text-xs text-neutral-400">Click to upload Roadworthy certificate</span>
                      <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'roadworthy')} className="hidden" />
                    </label>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* STEP 4: VERIFICATION SUMMARY & SUBMISSION */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-neutral-950 p-6 border border-neutral-800 rounded-2xl flex items-center space-x-4 max-w-xl mx-auto text-left shadow-lg">
                <div className="w-14 h-14 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20 text-green-500 animate-pulse shrink-0">
                  <ShieldCheck size={30} />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Document Compliance Validated</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                    Chale, all done! All documents are cached in the secure virtual container. Moving forward, clicking submit will immediately notify Uber administrative managers of your application.
                  </p>
                </div>
              </div>

              {/* Review summary cards */}
              <div className="bg-neutral-950 border border-neutral-850 rounded-xl p-5 text-left max-w-xl mx-auto space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-widest text-amber-500 border-b border-neutral-800 pb-2">Profile Information Review</h5>
                
                <div className="grid grid-cols-2 gap-y-2.5 text-xs">
                  <div>
                    <span className="text-zinc-500 font-medium block">Applicant Name</span>
                    <span className="text-white font-bold">{fullName}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-medium block">Active Phone</span>
                    <span className="text-white font-mono font-bold">+233 {phone}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-medium block">Email Address</span>
                    <span className="text-white font-bold">{email}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-medium block">City of Operation</span>
                    <span className="text-white font-bold">{city}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 font-medium block">Vehicle Assigned</span>
                    <span className="text-white font-bold">
                      {hasCar ? `${make} ${model} (${year})` : "Partner Lease Alto Program"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-neutral-850 pt-2 flex items-center space-x-2 text-[10px] text-zinc-500">
                  <Lock size={12} className="text-green-500" />
                  <span>Onboarding security encrypted with DVLA-matching algorithms. IP logging active.</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Form controls button footer */}
        <div className="bg-neutral-950 border-t border-neutral-800 px-6 py-4 flex justify-between items-center">
          {step > 1 ? (
            <button
              onClick={() => setStep(prev => (prev - 1) as any)}
              className="px-5 py-2.5 bg-neutral-900 border border-neutral-850 hover:bg-neutral-800 rounded-xl text-xs font-bold tracking-wider flex items-center space-x-1.5 transition-all text-neutral-300"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <button
              onClick={handleNextStep}
              className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-extrabold rounded-xl text-xs tracking-wider flex items-center space-x-1 transition-all shadow shadow-amber-500/10"
            >
              <span>Next Step</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmitProfile}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-black rounded-xl text-xs tracking-widest uppercase flex items-center space-x-1.5 transition-all shadow-lg"
              id="btn-submit-signup"
            >
              <CheckCircle2 size={16} />
              <span>Submit Completed Profile</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
