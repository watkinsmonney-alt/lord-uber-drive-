import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Sparkles, Volume2, Globe, ArrowRight } from 'lucide-react';
import { chatWithDriver } from '../services/geminiService';

interface AIChatbotProps {
  language: 'en' | 'tw';
  setTab: (tab: string) => void;
}

interface Message {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ language, setTab }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [audioFeedback, setAudioFeedback] = useState(false);
  const [chatLanguage, setChatLanguage] = useState<'en' | 'tw'>(language);

  const containerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompt chips for quick user conversions
  const promptChips = {
    en: [
      "How much can I earn weekly?",
      "What are the document requirements?",
      "Can I drive a borrowed car?",
      "How fast is approval?"
    ],
    tw: [
      "Ghana sika dodoɔ a mɛnya?",
      "Hwɛhwɛdeɛ mu nkyerɛwee?",
      "Metumi de obi car aka?",
      "Dɛn na me hia na mamba?"
    ]
  };

  useEffect(() => {
    // Scroll to bottom when messages update
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    // Hide notification tooltip after 8 seconds
    const timer = setTimeout(() => setShowTooltip(false), 8050);
    return () => clearTimeout(timer);
  }, []);

  // Update chat language state if the parent language shifts
  useEffect(() => {
    setChatLanguage(language);
  }, [language]);

  // Send an initiating welcome message or handle language switches
  useEffect(() => {
    if (isOpen) {
      const welcomeMsg = chatLanguage === 'en'
        ? "Akwaaba! I am Kofi, your Uber Ghana Copilot. Ask me anything about earnings, documents, vehicle age, or payouts in English or Twi! Let's get you set up to earn big. 🚀"
        : "Akwaaba! Me din de Kofi, wo Uber Ghana mmoafo. Bisa me sika firi, car ho nkyerɛwee, anaa Monday MoMo payout biara wɔ Borɔfo anaa Twi mu! Yɛnkuta mu 🚀";
      
      // If we are switching, insert a friendly notice instead of erasing full history
      if (messages.length > 0) {
        setMessages(prev => [
          ...prev, 
          { 
            role: 'model', 
            parts: [{ 
              text: chatLanguage === 'en' 
                ? "Switching language to English 🇬🇧. Let's continue, Chale!" 
                : "Yɛnsesa nkɔ Twi kasa mu 🇬🇭. Bisa Kofi biribiara, no shaking!" 
            }] 
          }
        ]);
      } else {
        setMessages([{ role: 'model', parts: [{ text: welcomeMsg }] }]);
      }
    }
  }, [isOpen, chatLanguage]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg = text.trim();
    setInputValue('');
    const newMessages = [...messages, { role: 'user' as const, parts: [{ text: userMsg }] }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const gHistory = newMessages.slice(0, -1).map(m => ({
        role: m.role,
        parts: [{ text: m.parts[0].text }]
      }));
      
      const response = await chatWithDriver(gHistory, userMsg, chatLanguage);
      setMessages([...newMessages, { role: 'model', parts: [{ text: response }] }]);
    } catch (err) {
      console.error(err);
      const errResponse = chatLanguage === 'en'
        ? "Chale, I experienced a tiny connection network wobble. Ask again or check your internet!"
        : "Ah, network mmoafo kɔɔ baabi kuku. Chale, bisa me bio!";
      setMessages([...newMessages, { role: 'model', parts: [{ text: errResponse }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <div id="ai-chatbot-widget" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Welcome Notification Tooltip */}
      {showTooltip && !isOpen && (
        <div className="mb-3 mr-1 bg-neutral-900 border border-amber-500 text-white rounded-xl p-3 shadow-2xl max-w-xs animate-bounce text-xs font-sans relative text-left">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute top-1 right-1 text-neutral-400 hover:text-white"
          >
            <X size={12} />
          </button>
          <div className="flex items-center space-x-1 font-bold text-amber-500 mb-1">
            <Sparkles size={12} />
            <span>Kofi (Uber Ghana Agent) is online</span>
          </div>
          <p className="text-neutral-300">
            {language === 'en' 
              ? "Ask me how much you can earn in Accra/Kumasi today!"
              : "Bisa me sika akonta a wotumy nya Accra anaa Kumasi!"}
          </p>
          <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-neutral-900 border-r border-b border-amber-500 rotate-45"></div>
        </div>
      )}

      {/* Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => { setIsOpen(true); setShowTooltip(false); }}
          className="w-14 h-14 bg-amber-500 text-black rounded-full flex items-center justify-center shadow-xl hover:bg-amber-400 hover:scale-105 active:scale-95 transition-all text-xl"
          id="btn-chatbot-launcher"
        >
          <div className="relative">
            <MessageSquare size={26} className="text-black" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </div>
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div
          ref={containerRef}
          className="bg-neutral-950 border border-neutral-800 rounded-2xl shadow-2xl w-[92vw] sm:w-[400px] h-[550px] max-h-[85vh] flex flex-col overflow-hidden text-white font-sans animate-scale-up"
        >
          {/* Box Header */}
          <div className="bg-neutral-900 px-4 py-3 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center font-bold text-neutral-950 relative">
                K
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-neutral-950"></span>
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold tracking-tight">Kofi Onboarding Copilot</h4>
                <div className="flex items-center space-x-1 text-[10px] text-amber-500 font-semibold">
                  <Sparkles size={10} />
                  <span>Powered by Gemini API</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-neutral-400">
              {/* English & Twi Switch Pills */}
              <div className="flex items-center bg-neutral-950 p-0.5 rounded-lg border border-neutral-800 text-[9px] font-black">
                <button 
                  onClick={() => setChatLanguage('en')} 
                  className={`px-1.5 py-0.5 rounded transition-colors ${chatLanguage === 'en' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setChatLanguage('tw')} 
                  className={`px-1.5 py-0.5 rounded transition-colors ${chatLanguage === 'tw' ? 'bg-amber-500 text-black' : 'text-neutral-400 hover:text-white'}`}
                >
                  TWI
                </button>
              </div>

              <button
                onClick={() => setAudioFeedback(!audioFeedback)}
                className={`p-1 rounded-md transition-colors ${audioFeedback ? 'text-amber-500 bg-neutral-800' : 'hover:bg-neutral-800 text-neutral-400'}`}
                title="Simulate Voice"
              >
                <Volume2 size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-neutral-800 rounded-md hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Soundwave Simulation Indicator */}
          {audioFeedback && (
            <div className="bg-amber-950/20 px-4 py-1.5 border-b border-amber-900/30 flex items-center justify-between text-[10px] text-amber-400">
              <span>Voice Assist active (Micro-Soundwave simulation)</span>
              <div className="flex space-x-0.5 items-center">
                <span className="w-0.5 h-3 bg-amber-400 animate-pulse"></span>
                <span className="w-0.5 h-4 bg-amber-400 animate-pulse"></span>
                <span className="w-0.5 h-2 bg-amber-400 animate-pulse"></span>
                <span className="w-0.5 h-5 bg-amber-400 animate-pulse"></span>
              </div>
            </div>
          )}

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg, idx) => {
              const isOwner = msg.role === 'user';
              return (
                <div
                  key={idx}
                  className={`flex ${isOwner ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm text-left ${
                    isOwner 
                      ? 'bg-amber-500 text-black font-medium rounded-tr-none'
                      : 'bg-neutral-900 text-neutral-100 rounded-tl-none border border-neutral-800'
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              );
            })}

            {/* Thinking / Loading Skeleton */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-900 text-neutral-300 rounded-2xl rounded-tl-none px-4 py-3 text-sm border border-neutral-800 flex items-center space-x-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-100"></span>
                  <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce delay-200"></span>
                  <span className="text-[10px] text-neutral-500 pl-1">Kofi is typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick chips (Only show early in the chat or as suggestions) */}
          <div className="px-4 py-2 bg-neutral-900/30 border-t border-neutral-900 overflow-x-auto whitespace-nowrap flex space-x-2 scrollbar-none">
            {promptChips[chatLanguage].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="inline-block bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 text-xs px-3 py-1.5 rounded-full transition-colors font-medium active:scale-95"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Control Input */}
          <div className="p-3 border-t border-neutral-800 bg-neutral-900 flex items-center space-x-2">
            <input
              type="text"
              placeholder={chatLanguage === 'en' ? "Ask in English or Twi..." : "Bisa m'asɛm biara..."}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              className="flex-1 bg-neutral-950 text-sm px-4 py-2.5 rounded-xl border border-neutral-800 focus:outline-none focus:border-amber-500 text-white placeholder-neutral-500"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim() || isLoading}
              className={`p-2.5 rounded-xl flex items-center justify-center transition-colors ${
                inputValue.trim() && !isLoading
                  ? 'bg-amber-500 text-black hover:bg-amber-400'
                  : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
              }`}
            >
              <Send size={16} />
            </button>
          </div>

          {/* Conversion Action Footer */}
          <div className="bg-neutral-950 py-1.5 border-t border-neutral-900 text-center">
            <button
              onClick={() => { setTab('signup'); setIsOpen(false); }}
              className="inline-flex items-center text-[10px] text-amber-500 font-bold tracking-wider uppercase hover:underline"
            >
              <span>{chatLanguage === 'en' ? 'Start Application Form' : 'Sua na Hyɛ Onboardingase'}</span>
              <ArrowRight size={10} className="ml-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
