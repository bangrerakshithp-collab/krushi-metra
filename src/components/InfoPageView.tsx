import React from 'react';
import { Sprout, ShieldCheck, FileText, Bot, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

interface InfoPageViewProps {
  lang: 'en' | 'kn';
  onProceedToLogin: () => void;
}

export const InfoPageView: React.FC<InfoPageViewProps> = ({ lang, onProceedToLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-950 text-white flex flex-col justify-between p-6 sm:p-12">
      {/* Top Header */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center border-2 border-amber-400 shadow-lg">
            <Sprout className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-amber-300">
              {lang === 'kn' ? 'ಕಿಸಾನ್ ಸಹಾಯಕ' : 'Kisan Sahayak'}
            </h1>
            <p className="text-xs text-emerald-200">
              {lang === 'kn' ? 'ಕರ್ನಾಟಕ ರೈತ ಸೌಲಭ್ಯ ಪೋರ್ಟಲ್' : 'Karnataka Farmer Portal'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Info Content */}
      <div className="max-w-4xl mx-auto text-center space-y-6 my-auto py-8">
        <div className="inline-flex items-center space-x-2 bg-emerald-700/80 px-4 py-1.5 rounded-full text-xs font-bold text-amber-300 border border-emerald-500">
          <SparklesIcon className="w-4 h-4 text-amber-400" />
          <span>{lang === 'kn' ? 'ಅಧಿಕೃತ ಕೃಷಿ ಸೌಲಭ್ಯ ಹಾಗೂ ಮಾರ್ಗದರ್ಶಿ' : 'Official Agricultural Scheme & Guidance Platform'}</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
          {lang === 'kn'
            ? 'ಕರ್ನಾಟಕದ ರೈತರಿಗಾಗಿ ಸಂಪೂರ್ಣ ಡಿಜಿಟಲ್ ಸಹಾಯಕ'
            : 'Your Complete Digital Companion for Farming & Government Subsidies'}
        </h2>

        <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto leading-relaxed">
          {lang === 'kn'
            ? 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್, ರೈತ ಸಿರಿ, ಬೆಳೆ ವಿಮೆ ಮತ್ತು ಎಲ್ಲಾ ಕೃಷಿ ಸಬ್ಸಿಡಿಗಳನ್ನು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಪರಿಶೀಲಿಸಿ, ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಮತ್ತು AI ಚಾಟ್ ಬೋರ್ಡ್ ಸಹಾಯ ಪಡೆಯಿರಿ.'
            : 'Discover, check eligibility, and apply for PM-KISAN, Raitha Siri, crop insurance, and state subsidies. Get instant assistance on the AI Chat board.'}
        </p>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 text-left">
          <div className="bg-emerald-800/60 p-5 rounded-2xl border border-emerald-600/60 space-y-2">
            <div className="w-10 h-10 bg-amber-400 text-slate-900 rounded-xl flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-amber-200">
              {lang === 'kn' ? 'ಸುಲಭ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ' : 'Easy Eligibility Checker'}
            </h3>
            <p className="text-xs text-emerald-100">
              {lang === 'kn' ? 'ನಿಮ್ಮ ಜಮೀನು ಮತ್ತು ಬೆಳೆಯ ಆಧಾರದ ಮೇಲೆ ಸಬ್ಸಿಡಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.' : 'Check scheme qualification instantly based on your land and crop profile.'}
            </p>
          </div>

          <div className="bg-emerald-800/60 p-5 rounded-2xl border border-emerald-600/60 space-y-2">
            <div className="w-10 h-10 bg-amber-400 text-slate-900 rounded-xl flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-amber-200">
              {lang === 'kn' ? 'AI ಚಾಟ್ ಬೋರ್ಡ್' : 'AI Chat Board'}
            </h3>
            <p className="text-xs text-emerald-100">
              {lang === 'kn' ? 'ಕೃಷಿ ಹಾಗೂ ರೋಗ ನಿಯಂತ್ರಣದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.' : 'Ask farming queries and receive answers on the AI chat board.'}
            </p>
          </div>

          <div className="bg-emerald-800/60 p-5 rounded-2xl border border-emerald-600/60 space-y-2">
            <div className="w-10 h-10 bg-amber-400 text-slate-900 rounded-xl flex items-center justify-center font-bold">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-amber-200">
              {lang === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (Apply Now)' : 'Apply Now Hub'}
            </h3>
            <p className="text-xs text-emerald-100">
              {lang === 'kn' ? 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ನೇರ ಲಿಂಕ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' : 'Directly access secure official application portals with 1-click.'}
            </p>
          </div>
        </div>

        <div className="pt-8">
          <button
            onClick={onProceedToLogin}
            className="px-8 py-4 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-2xl font-black text-base shadow-2xl transition flex items-center justify-center space-x-3 mx-auto border-2 border-amber-300"
          >
            <span>{lang === 'kn' ? 'ಲಾಗಿನ್ / ಮುಂದುವರಿಯಿರಿ (Login & Start)' : 'Proceed to Login & Start'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="text-center text-xs text-emerald-300 pt-6 border-t border-emerald-800/60">
        <p>© 2026 Kisan Sahayak — Government of Karnataka & India Agriculture Initiative</p>
      </div>
    </div>
  );
};
function SparklesIcon(props: any) {
  return (
    <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}
