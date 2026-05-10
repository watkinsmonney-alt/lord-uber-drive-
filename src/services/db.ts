import { Driver, BlogPost, FAQItem, SMSLog } from '../types';

// Default Blog Posts geared for driver success in Ghana (SEO-optimized)
const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog1',
    title: 'How to Become an Uber Driver in Ghana in 2026: The Step-by-Step Guide',
    slug: 'how-to-become-uber-driver-ghana',
    summary: 'Everything you need to know to launch your Uber career in Accra, Kumasi, or Takoradi this year. Requirements, registration processes, and tips.',
    content: `### 🚗 Getting Started with Uber in Ghana

The gig economy in Ghana is booming, and driving with Uber yields some of the most flexible and rewarding earnings available today. Whether you are in **Accra**, **Kumasi**, or **Takoradi**, turning your car into an income-generating tool is easier than you think. This comprehensive guide walks you through the entire onboarding pipeline.

#### 📝 Requirements Check
Before you register, verify you meet the absolute minimum requirements:
1. **Age**: You must be 21 years or older.
2. **Driver's License**: A valid DVLA license (Class B or higher).
3. **Identification**: A valid Ghana Card (mandatory for identity verification in Ghana).
4. **Vehicle**: Must be a 2015 or newer model, have 4 doors, working air conditioning, and be registered with DVLA.
5. **Background Check**: A clean criminal record and driving history.

---

### 📊 Necessary Documents Checklist

Ensure you have clear digital scans or photos of the following:
* **The Ghana Card** (Front and Back)
* **DVLA Driver's License**
* **Vehicle Roadworthiness Certificate** (DVLA)
* **Comprehensive Motor Insurance** (specifically commercial/ridehaul cover)
* **A Professional Driver Profile Photo** (white background, smiling)

---

### 💰 Earning Potential
An average active Uber driver in Accra working 40 hours a week can earn between **GH₵ 3,200 and GH₵ 5,500 per month** before expenses. In peak periods like Christmas/New Year and major festivals, earnings can spike up to 40% due to surge pricing in high-demand zones like Airport Residential, East Legon, and Osu.

---

### 🔑 3 Steps to Register Today
1. **Sign Up on our Portal**: Upload your personal, vehicle, and document details.
2. **AI Verification**: Our system immediately processes your documents via Google Gemini Vision to alert you of any expiration or layout issues.
3. **Face-to-Face Onboarding**: Once approved, undergo a quick vehicle safety check and active your driver app!`,
    readTime: '5 min read',
    author: 'Daniel Osei (Uber Accra operations)',
    category: 'Guides',
    published: true,
    createdAt: '2026-05-01T10:00:00Z'
  },
  {
    id: 'blog2',
    title: 'Top 5 Fuel-Efficient Cars for Uber in Ghana Under GH₵ 90,000',
    slug: 'best-fuel-efficient-cars-uber-ghana',
    summary: 'Fuel economy is your ticket to higher profit margins. Check out our curated list of cars perfect for economy driving in traffic hotspots.',
    content: `### ⛽ Beat Fuel Pricing: Premium Ride Choices

With fuel pricing fluctuations at Ghanaian fuel pumps (Goil, Star Oil, Shell), your car's fuel economy is the single biggest factor determining your net earnings. In heavy gridlock along the Spintex Road or the Kumasi-Kejetia stretch, standard engines can eat up over 40% of your earnings.

Here are the top fuel-efficient cars that passenger riders love, which fit Uber Economy or Comfort, and cost under **GH₵ 90,000** on the used car market:

#### 1. Toyota Vitz / Yaris (1.0L - 1.3L)
* **Fuel Consumption**: Excellent (18-22 km/L)
* **Why drivers love it**: Extremely cost-efficient, cheap spare parts readily available at Abossey Okai (Accra) or Kumasi Magazine. It enjoys great resale value.
* **Eligible service**: Uber Economy

#### 2. Hyundai i10 / Grand i10 (1.1L - 1.25L)
* **Fuel Consumption**: Very Good (16-19 km/L)
* **Why drivers love it**: Spacious hatchback interior that passengers surprise-appreciate. The automatic transmission is ultra-convenient for Accra's heavy peak traffic.
* **Eligible service**: Uber Economy

#### 3. Honda Fit / Jazz (1.3L Hybrid)
* **Fuel Consumption**: Outstading (20-25 km/L)
* **Why drivers love it**: High-grade cabin feel, massive cargo space when back seats fold down, and hybrid fuel technology that sips fuel during stop-and-go gridlock.
* **Eligible service**: Uber Comfort / Economy

#### 4. Kia Picanto (1.0L - 1.2L)
* **Fuel Consumption**: Solid (15-18 km/L)
* **Why drivers love it**: Easy to maneuver, parking friendly in dense commercial zones, and very robust suspension built for Ghanaian roads.

#### 5. Suzuki Alto (0.8L - 1.0L)
* **Fuel Consumption**: Extreme saver (22-26 km/L)
* **Why drivers love it**: The ultimate option for pure side-hustlers who want minimal operational running costs. Fits budget-conscious commuter demand.`,
    readTime: '4 min read',
    author: 'Kofi Larbi (Automotive Analyst)',
    category: 'Vehicles',
    published: true,
    createdAt: '2026-05-05T14:30:00Z'
  },
  {
    id: 'blog3',
    title: 'Maximizing Your Uber Earnings in Accra: Hotspots & Peak Times',
    slug: 'maximizing-uber-earnings-accra-hotspots',
    summary: 'Skip the aimless cruising. Find out where and when to position yourself to secure back-to-back high-rate trips every single day.',
    content: `### 📈 Travel Smart: High-Volume Earning Strategies

Experienced drivers do not work harder; they work smarter. Knowing the rhythm of Accra's transport demand will make the difference between a GH₵ 100 day and a GH₵ 500 day.

#### 📍 Accra Demand Hotspots
To get continuous ride requests, target these premium demand hubs:
* **The Airport Zone**: Arrivals at Kotoka International Airport (KIA) yield long-distance, high-fare comfort/XL rides.
* **Osu (Oxford Street)**: High tourist and night-life traffic. Peak demand from Thursday evening to Sunday morning.
* **East Legon & Shiashie**: Upscale neighborhood commuters heading to central business areas in the mornings.
* **Cantonments & Labone**: High embassy and business professional concentration seeking reliable premium comfort rides.
* **GIMPA, Legon, and UPSA Campuses**: Student traffic during afternoons and weekends.

#### ⏰ Recommended Shift Structures
* **Morning Peak (5:00 AM - 9:30 AM)**: Focus on moving commuters from residential zones (Adenta, Spintex, Dome, Kasoa) to the Central Business District (Ridge, Accra Central, Ministry area).
* **Evening Peak (4:30 PM - 8:30 PM)**: Position near Ridge, Airport City, and Osu offices targeting workers returning home.
* **Weekend Late-Nights (10:00 PM - 3:00 AM)**: Night-owls and party-goers heading home from Osu, Labone, and East Legon club spots. Surges are common here!`,
    readTime: '6 min read',
    author: 'Emmanuel Mensah (Elite Uber Partner)',
    category: 'Earnings',
    published: true,
    createdAt: '2026-05-08T09:15:00Z'
  }
];

// Default FAQ items
const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq1',
    category: 'getting-started',
    order: 1,
    question: 'How do I start driving with Uber in Ghana?',
    answer: 'Simply click "Sign Up" on our home screen. Complete the 3-step personal and vehicle profile questionnaire. Upload clear images of your Ghana Card, Driver\'s License, Insurance, and roadworthy documents. Once our operations team reviews and approves your submission within 48 hours, you can download the Uber Driver app and hit the road!'
  },
  {
    id: 'faq2',
    category: 'vehicles',
    order: 2,
    question: 'What are the vehicle age requirements for Uber Ghana?',
    answer: 'Standard vehicles must be 2015/2016 or newer in Accra, and 2014 or newer in Kumasi. The vehicle must be a 4-door layout, have fully operational air conditioning (AC), and pass local roadworthiness safety inspections.'
  },
  {
    id: 'faq3',
    category: 'earnings',
    order: 3,
    question: 'How and when do I get paid?',
    answer: 'Uber drivers in Ghana receive their earnings weekly on Mondays directly into their designated Ghanaian bank accounts or mobile money (MTN MoMo, Telecel Cash, AT Money) wallets. Cash trips are collected instantly from the rider, and Uber tallies and reconciles this cash against your card transactions at the end of the week.'
  },
  {
    id: 'faq4',
    category: 'documents',
    order: 4,
    question: 'Can I register someone else\'s car to drive?',
    answer: 'Yes! You can register a vehicle owned by a relative or fleet partner. However, you must upload the valid Roadworthiness Certificate and Motor Insurance policy in compliance with DVLA rules. Additionally, a formal lease or driver agreement from the vehicle owner is recommended.'
  },
  {
    id: 'faq5',
    category: 'getting-started',
    order: 5,
    question: 'Is there a signup or registration fee?',
    answer: 'No, sign up is absolutely free. There are no hidden fees or up-front payments required of new drivers to join. Beware of operators asking for mobile-money transfers for fast-tracking approvals; Uber never requests payments for registration.'
  },
  {
    id: 'faq6',
    category: 'account',
    order: 6,
    question: 'Do I need my own smartphone?',
    answer: 'Yes, you need an Android smartphone (running Android 8.0 or newer) or an Apple iPhone (running iOS 14.0 or newer) with a reliable GPS sensor, internet data capacity, and an active Ghana SIM card to manage your riders.'
  }
];

// Seed Drivers to populate our system
const SEED_DRIVERS: Driver[] = [
  {
    id: 'drv_acc01',
    fullName: 'Kwame Asante',
    phone: '+233244123456',
    email: 'kwame.asante@gmail.com',
    city: 'Accra',
    referralCode: 'DRV001',
    status: 'under_review',
    createdAt: '2026-05-09T08:00:00Z',
    avatarUrl: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150&auto=format&fit=crop&q=80',
    vehicle: {
      make: 'Toyota',
      model: 'Corolla',
      year: 2018,
      color: 'Silver',
      plate: 'GW 1234-20',
      type: 'Comfort'
    },
    documents: {
      ghanaCard: {
        url: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400&q=80',
        status: 'approved',
        extractedName: 'Kwame Asante',
        extractedNumber: 'GHA-789012345-6',
        expiryDate: '2030-05-20'
      },
      drivingLicense: {
        url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400&q=80',
        status: 'pending',
        extractedName: 'Kwame Asante',
        extractedNumber: 'DL-55234190'
      },
      insurance: {
        url: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=400&q=80',
        status: 'approved'
      },
      roadworthy: {
        url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80',
        status: 'approved'
      },
      carPhoto: {
        url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&q=80',
        status: 'pending'
      }
    },
    notifications: {
      whatsapp: true,
      sms: true
    }
  },
  {
    id: 'drv_kum02',
    fullName: 'Abena Serwaah Osei',
    phone: '+233555987654',
    email: 'abena.osei92@yahoo.com',
    city: 'Kumasi',
    referralCode: 'DRV332',
    status: 'approved',
    createdAt: '2026-05-08T11:45:00Z',
    avatarUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&auto=format&fit=crop&q=80',
    vehicle: {
      make: 'Hyundai',
      model: 'Grand i10',
      year: 2017,
      color: 'Blue',
      plate: 'AS 5678-19',
      type: 'Economy'
    },
    documents: {
      ghanaCard: {
        url: 'https://images.unsplash.com/photo-1606166325012-00de51d67067?w=400&q=80',
        status: 'approved',
        extractedName: 'Abena Serwaah Osei',
        extractedNumber: 'GHA-123456789-0',
        expiryDate: '2029-11-14'
      },
      drivingLicense: {
        url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400&q=80',
        status: 'approved',
        extractedName: 'Abena Serwaah Osei',
        extractedNumber: 'DL-99882212'
      },
      insurance: {
        url: 'https://images.unsplash.com/photo-1525498128493-380d1990a112?w=400&q=80',
        status: 'approved'
      },
      roadworthy: {
        url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80',
        status: 'approved'
      },
      carPhoto: {
        url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&q=80',
        status: 'approved'
      }
    },
    notifications: {
      whatsapp: true,
      sms: true
    }
  },
  {
    id: 'drv_tak03',
    fullName: 'Emmanuel Mensah',
    phone: '+233200765432',
    email: 'emma.mensah@outlook.com',
    city: 'Takoradi',
    referralCode: '',
    status: 'rejected',
    createdAt: '2026-05-07T15:20:00Z',
    avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
    vehicle: {
      make: 'Kia',
      model: 'Picanto',
      year: 2013,
      color: 'White',
      plate: 'WR 4412-15',
      type: 'Economy'
    },
    documents: {
      ghanaCard: {
        url: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400&q=80',
        status: 'approved',
        extractedName: 'Emmanuel Mensah',
        extractedNumber: 'GHA-441235671-9',
        expiryDate: '2031-10-02'
      },
      drivingLicense: {
        url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=400&q=80',
        status: 'approved',
        extractedName: 'Emmanuel Mensah',
        extractedNumber: 'DL-11335492'
      },
      insurance: {
        url: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?w=400&q=80',
        status: 'rejected',
        reason: 'The uploaded insurance cover has expired (Expiry date: May 1 2026).'
      },
      roadworthy: {
        url: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80',
        status: 'approved'
      },
      carPhoto: {
        url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400&q=80',
        status: 'approved'
      }
    },
    notifications: {
      whatsapp: false,
      sms: true
    }
  }
];

export const initializeDatabase = () => {
  if (!localStorage.getItem('drivers')) {
    localStorage.setItem('drivers', JSON.stringify(SEED_DRIVERS));
  }
  if (!localStorage.getItem('blogs')) {
    localStorage.setItem('blogs', JSON.stringify(DEFAULT_BLOGS));
  }
  if (!localStorage.getItem('faqs')) {
    localStorage.setItem('faqs', JSON.stringify(DEFAULT_FAQS));
  }
  if (!localStorage.getItem('smsLogs')) {
    localStorage.setItem('smsLogs', JSON.stringify([]));
  }
};

// Driver Operations
export const getDrivers = (): Driver[] => {
  initializeDatabase();
  const drivers = localStorage.getItem('drivers');
  return drivers ? JSON.parse(drivers) : [];
};

export const getDriverById = (id: string): Driver | undefined => {
  return getDrivers().find(d => d.id === id);
};

export const getDriverByPhone = (phone: string): Driver | undefined => {
  const normPhone = phone.replace(/\s+/g, '');
  return getDrivers().find(d => d.phone.replace(/\s+/g, '') === normPhone);
};

export const saveDriver = (driver: Driver) => {
  const drivers = getDrivers();
  const idx = drivers.findIndex(d => d.id === driver.id);
  if (idx > -1) {
    drivers[idx] = driver;
  } else {
    drivers.push(driver);
  }
  localStorage.setItem('drivers', JSON.stringify(drivers));
};

export const updateDriverStatus = (id: string, status: Driver['status'], reason?: string) => {
  const driver = getDriverById(id);
  if (driver) {
    driver.status = status;
    if (reason) {
      // Apply reason to relevant pending or rejected documents if needed
      // Find any rejected or pending, and mark status
    }
    saveDriver(driver);
    
    // Simulate SMS notification
    let smsText = '';
    if (status === 'under_review') {
      smsText = `Akwaaba ${driver.fullName}! Your Uber Ghana driver profile is now under review. We will verify your credentials within 24-48 hours. Stay tuned!`;
    } else if (status === 'approved') {
      smsText = `🎉 Congratulations ${driver.fullName}! Your application to drive with Uber has been APPROVED. Download the Uber Driver app to start earning today.`;
    } else if (status === 'rejected') {
      smsText = `Hi ${driver.fullName}, your Uber application requires attention. Reason: ${reason || 'Invalid documents.'} Please log back into the portal below and update your uploads.`;
    } else if (status === 'active') {
      smsText = `Hi ${driver.fullName}, your Uber account is now ACTIVE and live. Great driving ahead!`;
    }
    
    if (smsText) {
      logSMS(driver.phone, smsText, 'StatusUpdate');
    }
  }
};

// SMS / Whatsapp logging
export const getSMSLogs = (): SMSLog[] => {
  initializeDatabase();
  const logs = localStorage.getItem('smsLogs');
  return logs ? JSON.parse(logs) : [];
};

export const logSMS = (phone: string, content: string, type: SMSLog['type']) => {
  const logs = getSMSLogs();
  const newLog: SMSLog = {
    id: 'sms_' + Math.random().toString(36).substr(2, 9),
    phone,
    content,
    timestamp: new Date().toISOString(),
    type
  };
  logs.unshift(newLog);
  localStorage.setItem('smsLogs', JSON.stringify(logs));
  console.log(`[SIMULATED SMS to ${phone}] ${content}`);
};

// Blog Operations
export const getBlogs = (): BlogPost[] => {
  initializeDatabase();
  const blogs = localStorage.getItem('blogs');
  return blogs ? JSON.parse(blogs) : [];
};

export const getBlogBySlug = (slug: string): BlogPost | undefined => {
  return getBlogs().find(b => b.slug === slug);
};

export const saveBlog = (blog: BlogPost) => {
  const blogs = getBlogs();
  const idx = blogs.findIndex(b => b.id === blog.id);
  if (idx > -1) {
    blogs[idx] = blog;
  } else {
    blogs.unshift(blog);
  }
  localStorage.setItem('blogs', JSON.stringify(blogs));
};

// FAQ Operations
export const getFAQs = (): FAQItem[] => {
  initializeDatabase();
  const faqs = localStorage.getItem('faqs');
  return faqs ? JSON.parse(faqs) : [];
};

export const saveFAQ = (faq: FAQItem) => {
  const faqs = getFAQs();
  const idx = faqs.findIndex(f => f.id === faq.id);
  if (idx > -1) {
    faqs[idx] = faq;
  } else {
    faqs.push(faq);
  }
  localStorage.setItem('faqs', JSON.stringify(faqs));
};
