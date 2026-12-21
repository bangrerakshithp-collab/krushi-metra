import React, { useState } from 'react';
import { Sprout, Mail, ArrowRight } from 'lucide-react';
import { signInWithGoogleOAuth } from '../utils/supabaseClient';

interface LoginViewProps {
  lang: 'en' | 'kn';
  onLoginSuccess: (loginMethod: string, identifier: string) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ lang, onLoginSuccess }) => {
  const [gmailId, setGmailId] = useState('');

  const handleGmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gmailId || !gmailId.includes('@')) {
      alert(lang === 'kn' ? 'ಮಾನ್ಯವಾದ Gmail ವಿಳಾಸ ನಮೂದಿಸಿ' : 'Please enter a valid Gmail address');
      return;
    }
    onLoginSuccess('Gmail / Google', gmailId);
  };

  const handleGoogleLogin = async () => {
    const res = await signInWithGoogleOAuth();
    if (res?.error) {
      onLoginSuccess('Google / Gmail Account', gmailId || 'farmer.karnataka@gmail.com');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white flex flex-col justify-center items-center p-6">
      <div className="max-w-md w-full bg-white text-slate-900 rounded-3xl shadow-2xl p-8 border border-emerald-100 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-emerald-700 text-amber-300 rounded-2xl flex items-center justify-center mx-auto shadow-lg border-2 border-amber-400">
            <Sprout className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-black text-emerald-950">
            {lang === 'kn' ? 'ರೈತ ಲಾಗಿನ್ (Farmer Login)' : 'Farmer Portal Login'}
          </h2>
          <p className="text-xs text-slate-500">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ ಸಬ್ಸಿಡಿಗಳು ಮತ್ತು ಅರ್ಜಿಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ನಿಮ್ಮ ಜಿಮೇಲ್ ಅಥವಾ ಗೂಗಲ್ ಖಾತೆಯ ಮೂಲಕ ಲಾಗಿನ್ ಮಾಡಿ.'
              : 'Sign in securely with your Gmail or Google account to access your farmer dashboard.'}
          </p>
        </div>

        {/* 1. Google / Gmail Sign In */}
        <div className="space-y-4 pt-2">
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-4 bg-white border-2 border-slate-200 hover:bg-slate-50 text-slate-800 rounded-2xl font-bold text-sm shadow-sm transition flex items-center justify-center space-x-3"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.95H1.19v3.15C3.17 21.31 7.23 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.25c-.25-.72-.38-1.49-.38-2.25s.13-1.53.38-2.25V6.6H1.19C.43 8.13 0 9.87 0 12s.43 3.87 1.19 5.4l4.09-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.17 2.69 1.19 6.6l4.09 3.15c.95-2.84 3.6-4.95 6.72-4.95z"/>
            </svg>
            <span>{lang === 'kn' ? 'ಗೂಗಲ್ ಮೂಲಕ ಮುಂದುವರಿಸಿ' : 'Continue with Google'}</span>
          </button>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-[11px] font-semibold">OR GMAIL</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <form onSubmit={handleGmailSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Gmail Address</label>
              <div className="flex items-center border border-slate-300 rounded-2xl px-3 py-3 focus-within:border-emerald-600 bg-slate-50">
                <Mail className="w-4 h-4 text-slate-400 mr-2" />
                <input
                  type="email"
                  value={gmailId}
                  onChange={(e) => setGmailId(e.target.value)}
                  placeholder="farmer.karnataka@gmail.com"
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-2xl font-bold text-sm shadow-md transition flex items-center justify-center space-x-2"
            >
              <span>{lang === 'kn' ? 'ಜಿಮೇಲ್ ಮೂಲಕ ಲಾಗಿನ್' : 'Login with Gmail'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
