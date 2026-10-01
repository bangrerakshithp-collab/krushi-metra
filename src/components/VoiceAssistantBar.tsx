import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Sparkles, Send, Globe, MessageSquare } from 'lucide-react';
import { t } from '../data/translations';

interface VoiceAssistantBarProps {
  lang: 'en' | 'kn';
  activeTab: string;
}

export const VoiceAssistantBar: React.FC<VoiceAssistantBarProps> = ({ lang, activeTab }) => {
  const [voiceOn, setVoiceOn] = useState(false);
  const [selectedLang, setSelectedLang] = useState<string>(lang === 'kn' ? 'kn-IN' : 'en-US');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const dict = t[lang];

  const indianLanguages = [
    { code: 'kn-IN', name: 'ಕನ್ನಡ (Kannada)' },
    { code: 'hi-IN', name: 'हिन्दी (Hindi)' },
    { code: 'te-IN', name: 'తెలుగు (Telugu)' },
    { code: 'ta-IN', name: 'தமிழ் (Tamil)' },
    { code: 'mr-IN', name: 'मराठी (Marathi)' },
    { code: 'en-US', name: 'English' }
  ];

  const speakText = (text: string, langCode: string) => {
    if (!voiceOn) return;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = langCode;
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAskAI = async (e?: React.FormEvent, customQ?: string) => {
    if (e) e.preventDefault();
    const query = customQ || question;
    if (!query.trim()) return;

    setLoading(true);
    setAnswer(null);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          language: selectedLang.startsWith('kn') ? 'kn' : 'en',
          profile: { district: 'Mysuru', crop: 'Ragi', landSize: 2.5 }
        })
      });
      const data = await res.json();
      const replyText = data.reply || "I am here to help you!";
      setAnswer(replyText);
      speakText(replyText, selectedLang);
    } catch (err) {
      console.error(err);
      const errText = "Failed to connect to AI advisor. Please try again.";
      setAnswer(errText);
      speakText(errText, selectedLang);
    } finally {
      setLoading(false);
      setQuestion('');
    }
  };

  return (
    <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 shadow-xl border border-emerald-700 space-y-4">
      {/* Top Bar: Title, Voice ON/OFF, and Indian Language Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md ${
            voiceOn ? 'bg-amber-400 text-slate-900 animate-pulse' : 'bg-emerald-700 text-amber-300'
          }`}>
            {voiceOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-extrabold text-base sm:text-lg">
                {lang === 'kn' ? 'ಧ್ವನಿ AI ಸಹಾಯಕ & ಬಹುಭಾಷಾ ಮಾರ್ಗದರ್ಶಿ' : 'Interactive AI Voice & Multilingual Assistant'}
              </h3>
              <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                voiceOn ? 'bg-amber-400 text-slate-900' : 'bg-emerald-800 text-emerald-200'
              }`}>
                {voiceOn ? 'LIVE VOICE ON' : 'VOICE OFF'}
              </span>
            </div>
            <p className="text-xs text-emerald-100">
              {lang === 'kn'
                ? 'ಯಾವುದೇ ಕೃಷಿ ಅಥವಾ ಯೋಜನೆ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳಿ, AI ಧ್ವನಿಯ ಮೂಲಕ ಉತ್ತರ ನೀಡುತ್ತದೆ.'
                : 'Ask any farming or scheme question. AI will reply back to you in voice.'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
          {/* Indian Language Selector */}
          <div className="flex items-center space-x-1.5 bg-emerald-800/90 px-3 py-2 rounded-xl border border-emerald-600">
            <Globe className="w-4 h-4 text-amber-300 shrink-0" />
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="bg-transparent text-xs font-bold text-amber-200 outline-none cursor-pointer"
            >
              {indianLanguages.map(l => (
                <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          {/* Voice On/Off Toggle Button */}
          <button
            onClick={() => {
              const nextState = !voiceOn;
              setVoiceOn(nextState);
              if (nextState) {
                speakText("Voice Assistant is now ON. How can I help you today?", selectedLang);
              } else if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
            }}
            className={`px-4 py-2.5 rounded-xl font-extrabold text-xs shadow transition flex items-center space-x-1.5 ${
              voiceOn
                ? 'bg-amber-400 hover:bg-amber-500 text-slate-900'
                : 'bg-emerald-700 hover:bg-emerald-800 text-white border border-emerald-600'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>{voiceOn ? 'Voice ON' : 'Voice OFF'}</span>
          </button>
        </div>
      </div>

      {/* Interactive Question Input */}
      <form onSubmit={handleAskAI} className="flex items-center space-x-2 bg-emerald-950/60 p-2 rounded-2xl border border-emerald-700">
        <MessageSquare className="w-5 h-5 text-amber-300 ml-2 shrink-0" />
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={lang === 'kn' ? 'ಇಲ್ಲಿ ಪ್ರಶ್ನೆ ಕೇಳಿ (ಉದಾ: ರೈತ ಸಿರಿ ಸಬ್ಸಿಡಿ ಪಡೆಯುವುದು ಹೇಗೆ?)...' : 'Ask any question (e.g. How to apply for Raitha Siri)...'}
          className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder-emerald-300/60 px-2 py-2 outline-none"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          className="px-4 py-2 bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-900 rounded-xl font-extrabold text-xs flex items-center space-x-1 shadow transition"
        >
          <span>{loading ? '...' : (lang === 'kn' ? 'ಕೇಳಿ' : 'Ask AI')}</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* AI Reply Box */}
      {answer && (
        <div className="p-4 bg-emerald-950/90 rounded-2xl border border-amber-400/50 text-xs sm:text-sm text-emerald-100 space-y-2 animate-fadeIn">
          <div className="flex items-center justify-between text-[10px] text-amber-300 font-bold uppercase tracking-wider">
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Voice Reply ({selectedLang})</span>
            </span>
            <button
              onClick={() => speakText(answer, selectedLang)}
              className="bg-emerald-800 hover:bg-emerald-700 text-amber-200 px-2 py-0.5 rounded flex items-center space-x-1"
            >
              <Volume2 className="w-3 h-3" />
              <span>Replay Voice</span>
            </button>
          </div>
          <p className="leading-relaxed">{answer}</p>
        </div>
      )}

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2 pt-1">
        <span className="text-[10px] text-emerald-300 self-center font-semibold">Quick Ask:</span>
        {[
          { en: 'PM-KUSUM Subsidy', kn: 'PM-KUSUM ಸೋಲಾರ್ ಪಂಪ್' },
          { en: 'Raitha Siri Details', kn: 'ರೈತ ಸಿರಿ ಮಾಹಿತಿ' },
          { en: 'Crop Insurance Deadline', kn: 'ಬೆಳೆ ವಿಮೆ ಕೊನೆಯ ದಿನಾಂಕ' }
        ].map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleAskAI(undefined, lang === 'kn' ? p.kn : p.en)}
            className="text-[10px] bg-emerald-800/80 hover:bg-emerald-700 text-amber-200 px-2.5 py-1 rounded-lg border border-emerald-600 transition"
          >
            {lang === 'kn' ? p.kn : p.en}
          </button>
        ))}
      </div>
    </div>
  );
};
