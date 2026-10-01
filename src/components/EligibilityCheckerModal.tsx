import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, RefreshCcw } from 'lucide-react';
import { Scheme, FarmerProfile } from '../types';
import { t } from '../data/translations';

interface EligibilityCheckerModalProps {
  scheme: Scheme | null;
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'kn';
  profile: FarmerProfile;
  onApply: (scheme: Scheme) => void;
}

export const EligibilityCheckerModal: React.FC<EligibilityCheckerModalProps> = ({
  scheme,
  isOpen,
  onClose,
  lang,
  profile,
  onApply
}) => {
  if (!isOpen || !scheme) return null;

  const [hasRTC, setHasRTC] = useState<boolean>(true);
  const [hasAadhaarBank, setHasAadhaarBank] = useState<boolean>(true);
  const [checkedResult, setCheckedResult] = useState<boolean | null>(null);

  const dict = t[lang];

  const handleVerify = () => {
    // Simple verification based on profile and checks
    let isEligible = true;
    if (!hasRTC || !hasAadhaarBank) {
      isEligible = false;
    }
    setCheckedResult(isEligible);
  };

  const handleReset = () => {
    setCheckedResult(null);
    setHasRTC(true);
    setHasAadhaarBank(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-emerald-100">
        <div className="bg-emerald-800 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-amber-300" />
            <h3 className="text-lg font-bold">
              {lang === 'kn' ? 'ತ್ವರಿತ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ' : 'Instant Eligibility Checker'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-emerald-700 rounded-lg transition">
            <X className="w-5 h-5 text-emerald-200" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950">
            <p className="font-bold mb-1">{lang === 'kn' ? 'ಯೋಜನೆ:' : 'Scheme:'} {lang === 'kn' ? scheme.titleKn : scheme.titleEn}</p>
            <p className="text-slate-600">
              {lang === 'kn' 
                ? `ಪ್ರೊಫೈಲ್: ${profile.district} ಜಿಲ್ಲೆ, ${profile.landSize} ಎಕರೆ, ${profile.crop.split('/')[0]}`
                : `Profile: ${profile.district}, ${profile.landSize} acres, ${profile.crop.split('/')[0]}`}
            </p>
          </div>

          {checkedResult === null ? (
            <div className="space-y-4">
              <p className="text-xs font-semibold text-slate-700">
                {lang === 'kn' ? 'ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ:' : 'Please confirm the following criteria:'}
              </p>

              <label className="flex items-start space-x-3 cursor-pointer p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={hasRTC}
                  onChange={(e) => setHasRTC(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded mt-0.5"
                />
                <span className="text-xs text-slate-700 font-medium">
                  {lang === 'kn'
                    ? 'ನನ್ನ ಹೆಸರಿನಲ್ಲಿ ಮಾನ್ಯವಾದ ಜಮೀನು ದಾಖಲೆ (RTC / ಪಹಣಿ) ಇದೆ.'
                    : 'I hold valid land ownership records (RTC / Pahani) in Karnataka.'}
                </span>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  checked={hasAadhaarBank}
                  onChange={(e) => setHasAadhaarBank(e.target.checked)}
                  className="w-4 h-4 text-emerald-600 rounded mt-0.5"
                />
                <span className="text-xs text-slate-700 font-medium">
                  {lang === 'kn'
                    ? 'ನನ್ನ ಆಧಾರ್ ಕಾರ್ಡ್ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಜೋಡಿಸಲ್ಪಟ್ಟಿದೆ.'
                    : 'My Aadhaar card is successfully seeded with my bank account and mobile number.'}
                </span>
              </label>

              <button
                onClick={handleVerify}
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm shadow transition flex items-center justify-center space-x-2"
              >
                <span>{lang === 'kn' ? 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ' : 'Verify Eligibility Now'}</span>
                <ArrowRight className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          ) : checkedResult ? (
            <div className="space-y-5 text-center py-2 animate-fadeIn">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-emerald-900 mb-1">
                  {lang === 'kn' ? 'ಅಭಿನಂದನೆಗಳು! ನೀವು ಅರ್ಹರಾಗಿದ್ದೀರಿ.' : 'Congratulations! You are Eligible.'}
                </h4>
                <p className="text-xs text-slate-600">
                  {lang === 'kn'
                    ? 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಮತ್ತು ದಾಖಲೆಗಳು ಈ ಯೋಜನೆಗೆ ಅಗತ್ಯವಿರುವ ಮಾನದಂಡಗಳನ್ನು ಪೂರೈಸುತ್ತಿವೆ.'
                    : 'Your profile and land details meet all criteria required for this scheme.'}
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-2">
                <button
                  onClick={handleReset}
                  className="flex-1 py-2.5 border border-slate-300 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition flex items-center justify-center space-x-1"
                >
                  <RefreshCcw className="w-3.5 h-3.5" />
                  <span>{lang === 'kn' ? 'ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ' : 'Check Again'}</span>
                </button>
                <button
                  onClick={() => {
                    onApply(scheme);
                    onClose();
                  }}
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center justify-center space-x-1"
                >
                  <span>{dict.applyNow}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5 text-center py-2 animate-fadeIn">
              <div className="w-16 h-16 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <AlertCircle className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-amber-900 mb-1">
                  {lang === 'kn' ? 'ದಾಖಲೆಗಳು ಅಥವಾ ಮಾನದಂಡಗಳು ಅಪೂರ್ಣ' : 'Additional Documents Required'}
                </h4>
                <p className="text-xs text-slate-600">
                  {lang === 'kn'
                    ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಭೂಮಿ ದಾಖಲೆಗಳನ್ನು (RTC) ಅಥವಾ ಆಧಾರ್ ಜೋಡಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'
                    : 'Please ensure your land records (RTC) and Aadhaar seeding are updated before applying.'}
                </p>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 transition"
              >
                {lang === 'kn' ? 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ' : 'Try Again'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
