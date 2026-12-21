import React, { useState } from 'react';
import { ExternalLink, Globe, ShieldCheck, FileText, CheckCircle2, Calendar, RefreshCw, Sparkles, Send } from 'lucide-react';
import { OFFICIAL_SCHEME_PORTALS } from '../data/schemesData';
import { Scheme } from '../types';

interface ApplyNowViewProps {
  lang: 'en' | 'kn';
  onAddNewSchemes: (newSchemes: Scheme[]) => void;
}

export const ApplyNowView: React.FC<ApplyNowViewProps> = ({ lang, onAddNewSchemes }) => {
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const handleSync = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const res = await fetch('/api/ai/fetch-new-schemes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (data.schemes && data.schemes.length > 0) {
        onAddNewSchemes(data.schemes);
        setSyncMessage(
          lang === 'kn'
            ? `ಯಶಸ್ವಿಯಾಗಿ ಹೊಸ ಯೋಜನೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲಾಗಿದೆ! (${data.schemes.length} ಹೊಸ ಯೋಜನೆಗಳು ಸೇರಿಸಲಾಗಿದೆ)`
            : `Successfully synced new schemes! (${data.schemes.length} new schemes added to dashboard)`
        );
      } else {
        setSyncMessage(
          lang === 'kn' ? 'ಎಲ್ಲಾ ಇತ್ತೀಚಿನ ಯೋಜನೆಗಳು ಈಗಾಗಲೇ ನವೀಕರಿಸಲ್ಪಟ್ಟಿವೆ.' : 'All schemes are already up to date.'
        );
      }
    } catch (err) {
      console.error(err);
      setSyncMessage(
        lang === 'kn' ? 'ಸಿಂಕ್ ಮಾಡುವಾಗ ದೋಷ ಸಂಭವಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'Failed to sync. Please try again.'
      );
    } finally {
      setSyncing(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Title & Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-700/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
            <Globe className="w-4 h-4" />
            <span>{lang === 'kn' ? 'ಅಧಿಕೃತ ಅರ್ಜಿ ಹಾಗೂ ಪೋರ್ಟಲ್ ಹಬ್' : 'Official Application & Portal Hub'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {lang === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (Apply Now)' : 'Apply Now & Official Portals'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100">
            {lang === 'kn'
              ? 'ಪ್ರತಿ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಹಾಗೂ ಹೊಸ ಯೋಜನೆಗಳನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಂಕ್ ಮಾಡಿ.'
              : 'Directly access official government application portals or scan for newly launched subsidy schemes.'}
          </p>
        </div>

        {/* Sync Button */}
        <button
          onClick={handleSync}
          disabled={syncing}
          className="px-6 py-3.5 bg-amber-400 hover:bg-amber-500 disabled:opacity-50 text-slate-900 rounded-2xl font-extrabold text-xs sm:text-sm shadow-xl transition flex items-center space-x-2 shrink-0 border border-amber-300"
        >
          <RefreshCw className={`w-4 h-4 text-slate-900 ${syncing ? 'animate-spin' : ''}`} />
          <span>
            {syncing
              ? (lang === 'kn' ? 'ಸಿಂಕ್ ಆಗುತ್ತಿದೆ...' : 'Scanning Portals...')
              : (lang === 'kn' ? '🔄 ಹೊಸ ಯೋಜನೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಿ' : '🔄 Fetch & Sync New Schemes')}
          </span>
        </button>
      </div>

      {syncMessage && (
        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center space-x-2 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-emerald-700" />
          <span>{syncMessage}</span>
        </div>
      )}

      {/* Portals Grid (Without raw domain text) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {OFFICIAL_SCHEME_PORTALS.map((portal) => {
          const name = lang === 'kn' ? portal.nameKn : portal.nameEn;
          const desc = lang === 'kn' ? portal.descKn : portal.descEn;
          const whatToFind = lang === 'kn' ? portal.whatToFindKn : portal.whatToFindEn;

          return (
            <div
              key={portal.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-emerald-500 hover:shadow-md transition flex flex-col justify-between overflow-hidden p-6 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2.5 py-1 rounded-full border border-emerald-200">
                    {lang === 'kn' ? 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್' : 'Official Portal'}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900">{name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>

                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 space-y-1">
                  <p className="text-[10px] font-bold text-emerald-900 uppercase tracking-wide">
                    {lang === 'kn' ? 'ಲಭ್ಯವಿರುವ ಮಾಹಿತಿ:' : 'What You Can Find:'}
                  </p>
                  <p className="text-xs text-emerald-800 font-medium">{whatToFind}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={portal.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center justify-center space-x-1.5"
                >
                  <span>{lang === 'kn' ? 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ (Apply Online)' : 'Apply Online'}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
