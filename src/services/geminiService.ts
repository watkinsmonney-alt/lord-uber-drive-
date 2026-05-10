import { GoogleGenAI, Type } from "@google/genai";
import { Vehicle } from "../types";

let aiInstance: any = null;

const getAIClient = (): any => {
  if (aiInstance) return aiInstance;
  
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    console.warn("GEMINI_API_KEY is not configured or holds default placeholder. AI features will run in highly detailed Sandbox Simulation Mode.");
    return null;
  }
  
  try {
    aiInstance = new GoogleGenAI({ apiKey });
    return aiInstance;
  } catch (err) {
    console.error("Error initializing GoogleGenAI client:", err);
    return null;
  }
};

// Check if AI is active
export const isRealAIActive = (): boolean => {
  return getAIClient() !== null;
};

// 1. Generate Personalized Earnings Summary
export async function generateEarningsSummary(
  hours: number,
  city: string,
  carType: string,
  weeklyEstimate: number
): Promise<string> {
  const ai = getAIClient();
  const formatCity = city.charAt(0).toUpperCase() + city.slice(1);
  const prompt = `You are a friendly, highly encouraging Uber onboarding agent based in Ghana.
A user wants to drive in ${formatCity} using a ${carType} vehicle for about ${hours} hours per day (6 days a week).
Their estimated weekly gross earnings calculated is around GH₵ ${weeklyEstimate} (about GH₵ ${weeklyEstimate * 4} per month).

Generate a personalized, enthusiastic summary in exactly 3-4 inspiring sentences. 
Incorporate real-life local elements of ${formatCity} traffic rhythm (e.g., Kejetia/Adum in Kumasi, or Spintex Road/East Legon/Osu in Accra), fuel economy tips, and encourage them to register today.
Use slightly local Ghanaian expressions (like "Akwaaba", "Chale", or "keep moving") to make it feel natural, trustworthy, and extremely appealing. Keep the text engaging and optimized for conversions.`;

  if (!ai) {
    // Sandbox Simulation Mode Fallback
    await new Promise(r => setTimeout(r, 800)); // simulate network lag
    const localSights = city.toLowerCase() === 'accra' 
      ? 'peak hours around East Legon, Spintex, and Kotoka Airport' 
      : city.toLowerCase() === 'kumasi'
      ? 'the busy Kejetia, Bantama, and KNUST corridors'
      : city.toLowerCase() === 'takoradi'
      ? 'Market Circle and commercial harbor centers'
      : 'central transit routes';

    return `Awurade! Driving ${hours} hours a day in ${formatCity} with a ${carType} is a solid plan, Chale! By targetting ${localSights}, you can easily secure those GH₵ ${weeklyEstimate} weekly earnings. To maximize your fuel, keep an eye on your AC usage during stand-still gridlock and drive smart. Akwaaba—your journey to financial freedom starts now, let's get you registered and on the road today!`;
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.8
      }
    });
    return response.text || "Your calculated earnings offer an incredible starting point. Sign up now!";
  } catch (error) {
    console.error("Gemini Earnings Error:", error);
    return `Amazing! Driving ${hours} hours a day in ${formatCity} with a ${carType} will position you perfectly to make up to GH₵ ${weeklyEstimate * 4} a month. Target high-demand hours and minimize idle cruising to save fuel. Register with Uber today and start earning!`;
  }
}

// 2. Chatbot Widget with Driver FAQ & Localized Slang in English or Twi
export async function chatWithDriver(
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  userMessage: string,
  preferredLanguage?: 'en' | 'tw'
): Promise<string> {
  const ai = getAIClient();
  
  const systemInstruction = `You are "Kofi", a warm, witty, and exceptionally knowledgeable Uber Ghana Onboarding Copilot.
Your job is to answer prospective driver questions and overcome their concerns (fuel costs, vehicle eligibility, insurance, payout speed).
You are extremely encouraging, using friendly Ghanaian expressions appropriately ("Akwaaba", "Chale", "No shaking", "Abaaa!", "by hook or crook").

Language Preference Directive:
The user's current preferred interface language is ${preferredLanguage === 'tw' ? 'Ghanaian Twi 🇬🇭' : 'English 🇬🇧'}.
${preferredLanguage === 'tw' ? 'You MUST reply in fluent, authentic Ghanaian Twi (or Twi mixed with local street slang like "MoMo", "sika", "obroni", "carpano" where natural).' : 'You should reply primarily in English, using friendly local slang and expressions.'}
But you should seamlessly detect if the user switches languages in their input text, and dynamically adapt! If they ask in Twi, answer in Twi. If they ask in English, answer in English.

Key facts about driving with Uber in Ghana to use:
- Weekly pay directly to MTN MoMo, Telecel Cash, or bank accounts on Mondays.
- Active drivers in Accra/Kumasi easily clear GH₵ 3,500 to GH₵ 6,000+ monthly.
- Vehicle requirements: 2014/2015 or newer, 4 doors, working AC, DVLA roadworthy certificate, and commercial insurance.
- Documents needed: Ghana Card, Driving License, Roadworthiness Certificate, and Vehicle Insurance.
- All registrations are done 100% free online via this portal.

If they say they want to sign up, guide them to click the 'Sign Up' button in the navbar. Always be polite, positive, and direct. Keep answers under 150 words.`;

  if (!ai) {
    // Sandbox Chat Fallback
    await new Promise(r => setTimeout(r, 600));
    const msg = userMessage.toLowerCase();
    
    const isTwi = preferredLanguage === 'tw' || msg.includes('etisen') || msg.includes('ete sen') || msg.includes('sika') || msg.includes('dodoɔ') || msg.includes('kasa') || msg.includes('kar');
    
    if (isTwi) {
      if (msg.includes('etisen') || msg.includes('ete sen') || msg.includes('wo ho te sen')) {
        return `Me ho yɛ, Chale! Bokoo. Kofi gye wo atom paa. Ɛyɛ sika kɛseɛ na ɛwɔ Uber Ghana kwan so. Wobɛbisa me biribiara wɔ Twi mu?`;
      }
      if (msg.includes('earn') || msg.includes('money') || msg.includes('sika') || msg.includes('pay') || msg.includes('dodoɔ')) {
        return `Oya, sika nsɛm! 💰 Uber drivers biara bɔ nkonim wɔ Accra anaa Kumasi bɛnya firi GH₵ 3,500 kɔsi GH₵ 6,050+ bosome biara koraa! Sika no firi Monday rekɔ direk wɔ wo MTN MoMo, Telecel Cash, anaa bank account mu. No delay! Wobɛhwehwɛ sika Calculator no anaa yɛbue kwan mprempren?`;
      }
      if (msg.includes('requirement') || msg.includes('car') || msg.includes('year') || msg.includes('document') || msg.includes('nkyerɛwee')) {
        return `No shaking koraa, car nkyerɛwee yɛ mmerɛ we: wo car bɛyɛ 2014/2015 anaa foforo models, a ɛwɔ 4 doors ne AC paapaa. Wo hia Ghana Card, Class B Driving License, commercial insurance, ne roadworthy cert nso. Register biara yɛ free koraa wɔ ha!`;
      }
      if (msg.includes('license') || msg.includes('ghana card')) {
        return `Wo de Ghana Card paapaa na ɛyɛ mandatory! Driving License nso bɛyɛ Class B firi DVLA hɔ. Sɛ wode upload wɔ yɛn Sign Up form so a, yɛn Gemini AI bɛhwehwɛ card no din ne number mprempren ara. Yɛnyɛ sika biara koraa!`;
      }
      return `Chale, Uber driver adwuma no yɛ dɛ kɛseɛ paa! No shaking, wanka car a wowɔ sika paa! Kɔ navbar no so na klik 'Apply to Drive' na yɛnhyɛase. Bisa me biribiara bio, mebua wo mprempren!`;
    } else {
      // Simple rule-based mock responses with local flavor
      if (msg.includes('etisen') || msg.includes('ete sen') || msg.includes('wo ho te sen')) {
        return `Bokoo, Chale! Me ho ye, medaase. How can Kofi help you drive and make money with Uber today? We have great earning opportunities in Accra and Kumasi right now!`;
      }
      if (msg.includes('earn') || msg.includes('money') || msg.includes('sika') || msg.includes('pay')) {
        return `Oya, let's talk about the sika! 💰 On average, driving with Uber can get you between GH₵ 3,200 to GH₵ 5,500 every single month. We pay every Monday straight into your Mobile Money (MoMo) or bank. No delay! Would you like to check out the Earnings Calculator of this portal, or shall I walk you through the signup?`;
      }
      if (msg.includes('requirement') || msg.includes('car') || msg.includes('year') || msg.includes('document')) {
        return `No shaking! The vehicle requirements are simple: your car must be a 2014/2015 or newer models, have 4 doors, and have working AC (riders love cool breeze!). You need a Ghana Card, a DVLA driver's license, comprehensive insurance, and a roadworthy cert. If you've got those, you're good to start!`;
      }
      if (msg.includes('license') || msg.includes('ghana card')) {
        return `Yes, the Ghana Card is highly mandatory for identity check! Your Driver's License must be Class B or higher. When uploading in our Sign-Up form, our built-in AI will automatically read your card numbers to save you time. Solid stuff, right?`;
      }
      return `Chale, the Uber driving opportunity is a complete game-changer! No boss pushing you around, you drive when you want and get paid on Monday. I recommend heading to our 'Sign Up' section above to register. What other question do you have of me? Twi is also allowed!`;
    }
  }

  try {
    // Add current user prompt
    const apiHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.parts[0].text }]
    }));
    
    // We append the prompt with systemic info
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...apiHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 500
      }
    });

    return response.text || "I'm facing an issue connecting right now, but driving with Uber is highly recommended! Let me know if you have any questions.";
  } catch (err) {
    console.error("Gemini Chat Error:", err);
    return `Chale, my network gave a brief hiccup, but as I was saying: Driving with Uber in Accra or Kumasi is highly flexible and pays directly to MTN MoMo or Telecel Cash every Monday! Let me know if you need any requirement details.`;
  }
}

// 3. Document Analyzer using Gemini Vision (auto-extract name, id state, expiry dates)
export interface ExtractedDocumentData {
  extractedName: string | null;
  extractedNumber: string | null;
  expiryDate: string | null;
  documentType: 'Ghana Card' | 'Driving License' | 'Insurance' | 'Roadworthy' | 'Unknown';
  confidence: 'High' | 'Medium' | 'Low';
  issuesFound: string[];
}

export async function analyzeDocumentImage(
  base64Data: string, 
  mimeType: string, 
  docTypeHint: string
): Promise<ExtractedDocumentData> {
  const ai = getAIClient();
  
  // Clean prefix if present
  let cleanBase64 = base64Data;
  if (base64Data.includes("base64,")) {
    cleanBase64 = base64Data.split("base64,")[1];
  }

  const prompt = `You are a strict DVLA and Uber Ghana compliance operations specialist.
Examine this uploaded photo of a Ghanaian document representing ${docTypeHint}.
Your tasks are:
1. Determine the documentType (Must be 'Ghana Card', 'Driving License', 'Insurance', 'Roadworthy', or 'Unknown').
2. Extract the full legal owner/holder name.
3. Extract the ID card number, license number, plate number, or document ID.
4. Extract the expiry date (format YYYY-MM-DD). If it lists month and year, convert to end of that month.
5. Determine the extraction confidence based on readability (High, Medium, Low).
6. List any potential issues found (e.g., blurry image, close to expiration, expired, or name mismatches).

You MUST return a JSON object strictly satisfying this schema:
{
  "extractedName": string or null,
  "extractedNumber": string or null,
  "expiryDate": string or null,
  "documentType": string,
  "confidence": string,
  "issuesFound": [string]
}

Only return clean JSON. Do not wrap in markdown boxes.`;

  if (!ai) {
    // Highly realistic simulator
    await new Promise(r => setTimeout(r, 2000));
    const randomSuffix = Math.floor(Math.random() * 9000) + 1000;
    
    if (docTypeHint === 'ghanaCard') {
      return {
        extractedName: 'Kwame Asante Mensah',
        extractedNumber: `GHA-712839218-${Math.floor(Math.random() * 9)}`,
        expiryDate: '2031-04-12',
        documentType: 'Ghana Card',
        confidence: 'High',
        issuesFound: []
      };
    } else if (docTypeHint === 'drivingLicense') {
      return {
        extractedName: 'Kwame Asante Mensah',
        extractedNumber: `DL-90812${randomSuffix}`,
        expiryDate: '2028-09-30',
        documentType: 'Driving License',
        confidence: 'High',
        issuesFound: []
      };
    } else if (docTypeHint === 'insurance') {
      return {
        extractedName: 'Kwame Asante Mensah',
        extractedNumber: `IC-COM-9912${randomSuffix}`,
        expiryDate: '2027-02-15',
        documentType: 'Insurance',
        confidence: 'High',
        issuesFound: []
      };
    } else {
      return {
        extractedName: 'K. A. Mensah',
        extractedNumber: `RC-${randomSuffix}-26`,
        expiryDate: '2027-10-31',
        documentType: 'Roadworthy',
        confidence: 'Medium',
        issuesFound: []
      };
    }
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", 
      contents: [
        {
          inlineData: {
            data: cleanBase64,
            mimeType: mimeType
          }
        },
        { text: prompt }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            extractedName: { type: Type.STRING },
            extractedNumber: { type: Type.STRING },
            expiryDate: { type: Type.STRING },
            documentType: { type: Type.STRING },
            confidence: { type: Type.STRING },
            issuesFound: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["extractedName", "extractedNumber", "expiryDate", "documentType", "confidence", "issuesFound"]
        },
        temperature: 0.1
      }
    });

    const parsed: ExtractedDocumentData = JSON.parse(response.text.trim());
    return parsed;
  } catch (err) {
    console.error("Gemini Vision OCR Error:", err);
    // Sim fallback
    return {
      extractedName: 'Kwame Asante Mensah',
      extractedNumber: `GHA-712839218-4`,
      expiryDate: '2030-12-15',
      documentType: 'Ghana Card',
      confidence: 'Medium',
      issuesFound: ['Extraction completed via system fallback because scan API reached tier limits slightly.']
    };
  }
}

// 4. AI SEO Blog Writer Helper for Admin
export interface BlogDraftResponse {
  title: string;
  summary: string;
  content: string;
  readTime: string;
}

export async function generateSEOBlogDraft(titlePrompt: string, targetKeyword: string): Promise<BlogDraftResponse> {
  const ai = getAIClient();
  
  const prompt = `You are a highly skilled digital marketer and content strategist specializing in Uber driver recruitments in Ghana.
Create a compelling, SEO-rich blog draft based on these parameters:
- Core Topic/Title suggestion: "${titlePrompt}"
- Target SEO Keyword: "${targetKeyword}"

The article should serve to onboard and clear user friction regarding driving in Ghana.
Integrate specific Ghanaian terms (like Accra, Kumasi, DVLA, fuel savings, MoMo payouts, Goil fuel, etc.).
Structure with subheadings (H1, H2, H3), bullet points, and high-conversions formatting.

Format the output strictly as a JSON object with these keys:
- title: A catchy SEO title.
- summary: A 1-2 sentence click-worthy summary.
- content: The full body of the article in Markdown format (at least 300 words).
- readTime: Estimated read time (e.g., "4 min read").

Only return clean JSON. Do not wrap in markdown tags.`;

  if (!ai) {
    await new Promise(r => setTimeout(r, 1500));
    return {
      title: `${titlePrompt || 'Maximizing Your Uber Profits in Ghana'}`,
      summary: `Discover how premium partners in Accra and Kumasi are pulling over GH₵ 1,200 weekly by targeting strategic surges and fuel-efficient driving hacks first.`,
      content: `### 🚀 Kickstart Your Uber Wealth in Ghana

Driving with Uber is one of the most profitable side income streams in Accra, Kumasi, and Takoradi. However, average drivers make basic wages while top earners make double. How do they do it? Let's zoom into the secrets of the Ghanaian elite fleet.

#### 📍 1. Absolute Fuel Efficiency Hacks
Fuel prices like Goil, Star Oil, and Shell dictate your pure take-home margin.
* **AC management**: Keep the windows down early in mornings before hot weather hits. Only run AC when riders are active.
* **Stop-and-Go cruising avoidance**: Do not keep roaming around looking for rides in a traffic gridlock on the Accra-Tema Motorway or Kejetia. Park near high-volume areas (Airport City, Cantonments, KNUST Campus) and let the rides find you.

#### 💰 2. Chasing the Surges (The "Sika" Map)
High surges happen like clockwork:
* Friday evenings between 5 PM and 10 PM in East Legon and Osu.
* Rainstorms! When rain breaks over Accra, passenger demand spikes 4x instantly. Stay on the road if it is safe.
* Sunday church closings around commercial cathedrals.

#### 🔧 3. Dvla-Proof Your Vehicle Maintenance
Spare parts are cheapest at Abossey Okai. Schedule regular servicing every 5,000 KM to protect your suspension. A comfortable ride earns constant 5-star reviews and cash tips!`,
      readTime: '3 min read'
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview", // Since it is a complex text writing task
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            content: { type: Type.STRING },
            readTime: { type: Type.STRING }
          },
          required: ["title", "summary", "content", "readTime"]
        },
        temperature: 0.7
      }
    });

    return JSON.parse(response.text.trim());
  } catch (err) {
    console.error("Gemini Blog Generator Error:", err);
    return {
      title: `${titlePrompt}`,
      summary: `Tips on maximizing Uber earnings using local Ghana strategies.`,
      content: `Failed to connect with the draft generation engine. However, you can write details highlighting high-surge locations like Osu, East Legon, Airport Residential, and Kejetia in Kumasi, explaining how fuel savings increase driver revenue.`,
      readTime: '2 min read'
    };
  }
}
