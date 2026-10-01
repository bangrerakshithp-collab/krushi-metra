import React from 'react';
import { ShieldCheck, CheckCircle2, AlertCircle, Upload, FileText, Download } from 'lucide-react';
import { DocumentItem } from '../types';
import { t } from '../data/translations';

interface DocumentVaultViewProps {
  lang: 'en' | 'kn';
  documents: DocumentItem[];
  onToggleStatus: (docId: string) => void;
}

export const DocumentVaultView: React.FC<DocumentVaultViewProps> = ({
  lang,
  documents,
  onToggleStatus
}) => {
  const dict = t[lang];

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Title & Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-md">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-700/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
            <ShieldCheck className="w-4 h-4" />
            <span>Karnataka Bhoomi & DBT Ready</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {lang === 'kn' ? 'ರೈತನ ದಾಖಲೆಗಳ ಖಜಾನೆ (Document Vault)' : 'Farmer Document Vault & Checklist'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100">
            {lang === 'kn'
              ? 'ಯೋಜನೆಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ.'
              : 'Keep your Aadhaar, RTC (Pahani), and bank passbook ready for instant scheme applications.'}
          </p>
        </div>
      </div>

      {/* Documents List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {documents.map((doc) => {
          const isUploaded = doc.status === 'uploaded';
          const name = lang === 'kn' ? doc.nameKn : doc.nameEn;
          const desc = lang === 'kn' ? doc.descriptionKn : doc.descriptionEn;

          return (
            <div
              key={doc.id}
              className={`bg-white rounded-2xl p-5 shadow-sm border transition flex flex-col justify-between ${
                isUploaded ? 'border-emerald-300 bg-emerald-50/20' : 'border-amber-200 bg-amber-50/20'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isUploaded ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      <FileText className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                      isUploaded ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {isUploaded ? (lang === 'kn' ? 'ಪರಿಶೀಲಿಸಲಾಗಿದೆ' : 'Verified & Ready') : (lang === 'kn' ? 'ಬಾಕಿ ಇದೆ' : 'Pending Upload')}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-base text-slate-900">{name}</h3>
                  <p className="text-xs text-slate-600 mt-1">{desc}</p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">
                  {doc.id === 'rtc' ? 'Bhoomi Online Source' : doc.id === 'aadhaar' ? 'UIDAI Linked' : 'Bank Verified'}
                </span>
                <button
                  onClick={() => onToggleStatus(doc.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
                    isUploaded
                      ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                      : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow'
                  }`}
                >
                  {isUploaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>{lang === 'kn' ? 'ಸಿದ್ಧವಾಗಿದೆ' : 'Ready'}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4 text-amber-300" />
                      <span>{lang === 'kn' ? 'ಅಪ್ಲೋಡ್ ಮಾಡಿ' : 'Upload / Mark Ready'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
