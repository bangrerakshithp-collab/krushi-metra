import React from 'react';
import { X, ExternalLink, CheckCircle2, Clock, FileText, ArrowRight, ShieldCheck, Bookmark } from 'lucide-react';
import { Scheme, DocumentItem } from '../types';
import { t } from '../data/translations';

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'kn';
  documents: DocumentItem[];
  onStartEligibility: (scheme: Scheme) => void;
  onApply: (scheme: Scheme) => void;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  isOpen,
  onClose,
  lang,
  documents,
  onStartEligibility,
  onApply
}) => {
  if (!isOpen || !scheme) return null;

  const dict = t[lang];
  const title = lang === 'kn' ? scheme.titleKn : scheme.titleEn;
  const provider = lang === 'kn' ? scheme.providerKn : scheme.providerEn;
  const benefit = lang === 'kn' ? scheme.benefitKn : scheme.benefitEn;
  const description = lang === 'kn' ? scheme.descriptionKn : scheme.descriptionEn;
  const eligibility = lang === 'kn' ? scheme.eligibilityKn : scheme.eligibilityEn;
  const steps = lang === 'kn' ? scheme.stepsKn : scheme.stepsEn;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-emerald-100 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-emerald-800 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-amber-400 text-slate-900 px-2.5 py-1 rounded-full font-bold">
              {scheme.category}
            </span>
            <span className="text-xs text-emerald-200">| {provider}</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-emerald-700 rounded-lg transition">
            <X className="w-5 h-5 text-emerald-200" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          {/* Title & Benefit Banner */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">{title}</h2>
            <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start space-x-3">
              <div className="p-2 bg-amber-500 rounded-lg text-slate-900 shrink-0">
                <Bookmark className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
                  {lang === 'kn' ? 'ಮುಖ್ಯ ಸೌಲಭ್ಯ / ಪ್ರಯೋಜನ' : 'Key Benefit / Subsidy'}
                </h4>
                <p className="text-sm font-semibold text-slate-900">{benefit}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-1">
              {lang === 'kn' ? 'ಯೋಜನೆಯ ವಿವರ' : 'Scheme Overview'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
          </div>

          {/* Eligibility Criteria */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-2 flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>{lang === 'kn' ? 'ಅರ್ಹತಾ ಮಾನದಂಡಗಳು' : 'Eligibility Criteria'}</span>
            </h3>
            <ul className="space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
              {eligibility.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Documents */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-2 flex items-center space-x-1.5">
              <FileText className="w-4 h-4 text-emerald-700" />
              <span>{dict.requiredDocs}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {scheme.documents.map((docId) => {
                const doc = documents.find((d) => d.id === docId);
                return (
                  <div key={docId} className="p-3 bg-emerald-50/60 rounded-lg border border-emerald-200 flex items-center justify-between text-xs">
                    <span className="font-medium text-emerald-950">
                      {lang === 'kn' ? doc?.nameKn : doc?.nameEn}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                      doc?.status === 'uploaded' ? 'bg-emerald-200 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {doc?.status === 'uploaded' ? (lang === 'kn' ? 'ಸಿದ್ಧವಿದೆ' : 'Ready') : (lang === 'kn' ? 'ಬಾಕಿ' : 'Pending')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Guide */}
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-2">
              {dict.stepByStepGuide}
            </h3>
            <ol className="space-y-2">
              {steps.map((step, idx) => (
                <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-slate-700 bg-emerald-50/40 p-3 rounded-lg border border-emerald-100">
                  <span className="w-6 h-6 bg-emerald-700 text-white rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Deadline & Official Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-slate-100 rounded-xl gap-3">
            <div className="flex items-center space-x-2 text-xs text-slate-700">
              <Clock className="w-4 h-4 text-amber-600" />
              <span>{dict.deadline}: <strong className="text-slate-900">{scheme.deadline}</strong></span>
            </div>
            <a
              href={scheme.officialLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-1.5 text-xs text-emerald-700 font-bold hover:underline"
            >
              <span>{dict.officialPortal}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
          <button
            onClick={() => onStartEligibility(scheme)}
            className="px-4 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-900 rounded-xl text-sm font-bold transition flex items-center space-x-1.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>{dict.checkEligibility}</span>
          </button>

          <button
            onClick={() => {
              onApply(scheme);
              onClose();
            }}
            className="px-6 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow transition flex items-center space-x-2"
          >
            <span>{dict.applyNow}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      </div>
    </div>
  );
};
