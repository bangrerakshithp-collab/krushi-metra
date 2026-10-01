import React from 'react';
import { TrendingUp, Clock, CheckCircle2, ShieldCheck, ArrowRight, FileText } from 'lucide-react';
import { ApplicationRecord, Scheme } from '../types';
import { t } from '../data/translations';

interface TrackerViewProps {
  lang: 'en' | 'kn';
  applications: ApplicationRecord[];
  schemes: Scheme[];
  onSelectScheme: (scheme: Scheme) => void;
}

export const TrackerView: React.FC<TrackerViewProps> = ({
  lang,
  applications,
  schemes,
  onSelectScheme
}) => {
  const dict = t[lang];

  const getStatusBadge = (status: ApplicationRecord['status']) => {
    switch (status) {
      case 'Disbursed':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">Funds Disbursed</span>;
      case 'Approved':
        return <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold">Approved</span>;
      case 'Under Verification':
        return <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold">Under Verification</span>;
      case 'Applied':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">Submitted</span>;
      default:
        return <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold">Draft</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Title */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-md">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-700/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
            <TrendingUp className="w-4 h-4" />
            <span>DBT Status Tracker</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {lang === 'kn' ? 'ಅರ್ಜಿ ಸ್ಥಿತಿ ಟ್ರ್ಯಾಕರ್ (Application Tracker)' : 'Scheme Application & Subsidy Tracker'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100">
            {lang === 'kn'
              ? 'ನೀವು ಸಲ್ಲಿಸಿದ ಅಥವಾ ಉಳಿಸಿದ ಅರ್ಜಿಗಳ ಪ್ರಗತಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಜಮೆ ಸ್ಥಿತಿಯನ್ನು ಇಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.'
              : 'Track the real-time processing and direct benefit transfer (DBT) status of your applications.'}
          </p>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {applications.map((app) => {
          const scheme = schemes.find((s) => s.id === app.schemeId);
          if (!scheme) return null;

          const title = lang === 'kn' ? scheme.titleKn : scheme.titleEn;
          const benefit = lang === 'kn' ? scheme.benefitKn : scheme.benefitEn;

          return (
            <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center space-x-3">
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                    {scheme.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">Applied on: {app.appliedDate}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-900">{title}</h3>
                <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">{benefit}</p>
                {app.referenceNo && (
                  <p className="text-xs font-mono text-emerald-700">Ref No: {app.referenceNo}</p>
                )}
              </div>

              <div className="flex flex-col items-end space-y-3 w-full md:w-auto">
                {getStatusBadge(app.status)}
                <button
                  onClick={() => onSelectScheme(scheme)}
                  className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold transition flex items-center space-x-1"
                >
                  <span>{lang === 'kn' ? 'ವಿವರ ವೀಕ್ಷಿಸಿ' : 'View Scheme'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
