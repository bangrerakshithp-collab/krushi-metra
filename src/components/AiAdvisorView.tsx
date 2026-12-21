import React, { useState } from 'react';
import { Bot, Send, User, Sparkles, Sprout, HelpCircle, Volume2 } from 'lucide-react';
import { ChatMessage, FarmerProfile } from '../types';
import { t } from '../data/translations';

interface AiAdvisorViewProps {
  lang: 'en' | 'kn';
  profile: FarmerProfile;
}

export const AiAdvisorView: React.FC<AiAdvisorViewProps> = ({ lang, profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      text: lang === 'kn'
        ? `ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಕಿಸಾನ್ AI ಸಹಾಯಕ. ${profile.district} ಜಿಲ್ಲೆಯಲ್ಲಿ ನಿಮ್ಮ ${profile.crop.split('/')[0]} ಬೆಳೆಗಾಗಿ ಯಾವ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು ಅಥವಾ ಕೃಷಿ ಸಲಹೆ ಬೇಕು? ನಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನ ಲಾಗಿನ್, ಸಬ್ಸಿಡಿಗಳು ಅಥವಾ ದಾಖಲೆಗಳ ಬಗ್ಗೆಯೂ ನೀವು ನನ್ನನ್ನು ಕೇಳಬಹುದು.`
        : `Hello! I am your Kisan AI Assistant. What questions do you have about farming, subsidies, or our Kisan Sahayak web application for your ${profile.crop.split('/')[0]} crops in ${profile.district}?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const dict = t[lang];

  const presetQuestions = lang === 'kn' ? [
    'ಕಿಸಾನ್ ಸಹಾಯಕ ವೆಬ್ ಆಪ್ ಬಗ್ಗೆ ವಿವರಣೆ ನೀಡಿ',
    'ರೈತ ಸಿರಿ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?',
    'ಲಾಗಿನ್ ಮಾಡಲು ಯಾವ ಆಯ್ಕೆಗಳಿವೆ?',
    'ಮೈಸೂರು ಭಾಗದಲ್ಲಿ ರಾಗಿ ಬೆಳೆಗೆ ಉತ್ತಮ ಸಲಹೆ ನೀಡಿ'
  ] : [
    'Explain the Kisan Sahayak web application features',
    'How do I apply for Raitha Siri millet incentive?',
    'What are the login options available in the app?',
    'Best fertilizer schedule for Ragi in Karnataka?'
  ];

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'kn' ? 'kn-IN' : 'en-IN';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query, language: lang, profile })
      });
      const data = await res.json();

      const replyText = data.reply || (lang === 'kn' ? 'ಕ್ಷಮಿಸಿ, ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ.' : 'Sorry, I could not process your query.');
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: replyText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
      speakMessage(replyText);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: lang === 'kn' ? 'ಸರ್ವರ್ ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Server error. Please try again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn max-w-4xl mx-auto">
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-md flex items-center justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-800 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Powered by Gemini AI</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">{dict.aiChatTitle}</h2>
          <p className="text-xs sm:text-sm text-emerald-100">{dict.aiChatSubtitle}</p>
        </div>
        <div className="hidden sm:flex w-16 h-16 bg-emerald-800 text-amber-300 rounded-2xl items-center justify-center shadow-inner border border-emerald-600">
          <Bot className="w-9 h-9" />
        </div>
      </div>

      {/* Preset Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {presetQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-xl text-xs font-semibold whitespace-nowrap transition shadow-sm"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Box */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[500px]">
        {/* Messages Container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => {
            const isAi = msg.sender === 'ai';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${isAi ? '' : 'flex-row-reverse space-x-reverse'}`}
              >
                <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                  isAi ? 'bg-emerald-700 text-amber-300 shadow-sm' : 'bg-amber-500 text-slate-900 font-bold'
                }`}>
                  {isAi ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                </div>

                <div className={`max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                  isAi ? 'bg-slate-50 text-slate-800 border border-slate-200' : 'bg-emerald-700 text-white shadow-sm'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  {isAi && (
                    <button
                      onClick={() => speakMessage(msg.text)}
                      className="mt-2.5 flex items-center space-x-1 text-[11px] text-emerald-800 bg-emerald-100 hover:bg-emerald-200 px-2.5 py-1 rounded-lg font-bold transition"
                      title="Read Aloud / ಧ್ವನಿ ಆಲಿಸಿ"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                      <span>{lang === 'kn' ? 'ಧ್ವನಿ ಆಲಿಸಿ (Listen)' : 'Read Aloud'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-2xl bg-emerald-700 text-amber-300 flex items-center justify-center animate-pulse">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-500 flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                <span className="ml-1">{lang === 'kn' ? 'ಚಿಂತಿಸುತ್ತಿದೆ...' : 'Kisan AI is thinking...'}</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={dict.askAiPlaceholder}
            className="flex-1 px-4 py-3 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="px-5 py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-bold shadow transition flex items-center space-x-1"
          >
            <span>{dict.send}</span>
            <Send className="w-4 h-4 text-amber-300 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
