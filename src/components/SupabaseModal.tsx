import React, { useState } from 'react';
import { X, Database, CheckCircle2, AlertCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { getSupabaseConfig, saveSupabaseConfig, getSupabaseClient } from '../utils/supabaseClient';

interface SupabaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'kn';
}

export const SupabaseModal: React.FC<SupabaseModalProps> = ({ isOpen, onClose, lang }) => {
  const config = getSupabaseConfig();
  const [url, setUrl] = useState(config.url);
  const [key, setKey] = useState(config.key);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success?: boolean; message?: string } | null>(null);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseConfig(url, key);
    const client = getSupabaseClient();
    if (client) {
      setTestResult({ success: true, message: lang === 'kn' ? 'Supabase ಯಶಸ್ವಿಯಾಗಿ ಸಂಪರ್ಕಗೊಂಡಿದೆ!' : 'Supabase connected successfully!' });
    } else {
      setTestResult({ success: false, message: lang === 'kn' ? 'URL ಅಥವಾ ಕೀ ತಪ್ಪಾಗಿದೆ' : 'Invalid URL or Anon Key' });
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    saveSupabaseConfig(url, key);
    const client = getSupabaseClient();
    if (!client) {
      setTesting(false);
      setTestResult({ success: false, message: lang === 'kn' ? 'ಸಂಪರ್ಕ ವಿಫಲವಾಗಿದೆ. URL ಮತ್ತು ಕೀ ಪರಿಶೀಲಿಸಿ.' : 'Connection failed. Check URL and Key.' });
      return;
    }

    try {
      // Test query to farmer_profiles table
      const { error } = await client.from('farmer_profiles').select('count', { count: 'exact', head: true });
      setTesting(false);
      if (error && error.code !== 'PGRST116') {
        setTestResult({
          success: false,
          message: lang === 'kn'
            ? `ಕೋಷ್ಟಕ ದೋಷ: ${error.message} (farmer_profiles ಕೋಷ್ಟಕ ರಚಿಸಲಾಗಿದೆಯೇ?)`
            : `Database Error: ${error.message}. Ensure 'farmer_profiles' table exists in your Supabase project.`
        });
      } else {
        setTestResult({
          success: true,
          message: lang === 'kn'
            ? 'Supabase ಡೇಟಾಬೇಸ್ ಸಂಪರ್ಕ ಯಶಸ್ವಿ! ಪ್ರೊಫೈಲ್‌ಗಳು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಲ್ಪಡುತ್ತವೆ.'
            : 'Supabase Database Connected! Farmer profiles will sync automatically.'
        });
      }
    } catch (err: any) {
      setTesting(false);
      setTestResult({ success: false, message: err?.message || 'Connection test error' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-100 flex flex-col">
        <div className="bg-emerald-800 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Database className="w-6 h-6 text-amber-300" />
            <h3 className="text-lg font-bold">
              {lang === 'kn' ? 'Supabase ಡೇಟಾಬೇಸ್ ಸೆಟ್ಟಿಂಗ್ಸ್' : 'Supabase Database Connection'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-emerald-700 rounded-lg transition">
            <X className="w-5 h-5 text-emerald-200" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4">
          <p className="text-xs text-slate-600">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ Supabase ಪ್ರಾಜೆಕ್ಟ್ URL ಮತ್ತು Anon Public Key ನಮೂದಿಸಿ. ಇದರಿಂದ ರೈತರ ಪ್ರೊಫೈಲ್‌ಗಳು ಕ್لاઉಡ್ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಸೇವ್ ಆಗುತ್ತವೆ.'
              : 'Connect your Supabase project to store farmer profiles and login records in real-time Cloud PostgreSQL.'}
          </p>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">Supabase Project URL</label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://xyzproject.supabase.co"
              className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700">Supabase Anon / Public API Key</label>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl text-[11px] text-amber-900 space-y-1">
            <p className="font-bold flex items-center space-x-1">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{lang === 'kn' ? 'SQL ಟೇಬಲ್ ಸೂಚನೆ (SQL Schema Setup):' : 'Required SQL Table Setup:'}</span>
            </p>
            <p className="font-mono bg-white p-2 rounded border border-amber-200 overflow-x-auto text-[10px]">
              create table farmer_profiles (identifier text primary key, login_method text, district text, taluk text, town text, village text, crop text, land_size numeric, category text, irrigation text, organic boolean, photo_url text, updated_at timestamp with time zone);
            </p>
          </div>

          {testResult && (
            <div className={`p-3 rounded-xl text-xs flex items-center space-x-2 ${testResult.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
              {testResult.success ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
              <span className="font-semibold">{testResult.message}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={handleTest}
              disabled={testing || !url || !key}
              className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold transition disabled:opacity-50"
            >
              {testing ? (lang === 'kn' ? 'ಪರೀಕ್ಷಿಸಲಾಗುತ್ತಿದೆ...' : 'Testing Connection...') : (lang === 'kn' ? 'ಸಂಪರ್ಕ ಪರೀಕ್ಷಿಸಿ' : 'Test Connection')}
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-xl text-xs font-medium hover:bg-slate-50 transition"
              >
                {lang === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition"
              >
                {lang === 'kn' ? 'ಉಳಿಸಿ' : 'Save & Connect'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
