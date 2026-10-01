import React from 'react';
import { X, PhoneCall, ExternalLink, ShieldAlert, Headphones } from 'lucide-react';
import { t } from '../data/translations';

interface HelplinesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'en' | 'kn';
}

export const HelplinesModal: React.FC<HelplinesModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  const helplines = [
    {
      titleEn: 'Krishi Sahayavani (Karnataka Agriculture Dept)',
      titleKn: 'ಕೃಷಿ ಸಹಾಯವಾಣಿ (ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ)',
      number: '1800-425-3553',
      descEn: 'Toll-free helpline for crop advice, scheme inquiries, and fertilizer guidance in Kannada.',
      descKn: 'ಬೆಳೆ ಸಲಹೆ, ಯೋಜನೆಗಳ ವಿಚಾರಣೆ ಮತ್ತು ರಸಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆ.'
    },
    {
      titleEn: 'Kisan Call Center (Govt of India)',
      titleKn: 'ರಾಷ್ಟ್ರೀಯ ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್',
      number: '1551',
      descEn: 'Central helpline connecting farmers with agricultural experts across India.',
      descKn: 'ಭಾರತ ಸರ್ಕಾರದ ಕೃಷಿ ತಜ್ಞರೊಂದಿಗೆ ನೇರ ಸಂಭಾಷಣೆಗಾಗಿ ಸಹಾಯವಾಣಿ.'
    },
    {
      titleEn: 'Raitha Mitra Helpline',
      titleKn: 'ರೈತ ಮಿತ್ರ ಸಹಾಯವಾಣಿ',
      number: '080-22212818',
      descEn: 'State headquarters help desk for grievance redressal and subsidy status.',
      descKn: 'ಕುಂದುಕೊರತೆ ನಿವಾರಣೆ ಮತ್ತು ಸಬ್ಸಿಡಿ ಸ್ಥಿತಿ ತಿಳಿಯಲು ರಾಜ್ಯ ಕಚೇರಿ ಸಹಾಯವಾಣಿ.'
    },
    {
      titleEn: 'Dishaank Land Survey App (Govt of Karnataka)',
      titleKn: 'ದಿಶಾಂಕ್ ಆಪ್ (ಜಮೀನು ಸರ್ವೆ ಪರಿಶೀಲನೆ)',
      number: 'Play Store / Web',
      descEn: 'Official Karnataka government app to verify survey numbers and land boundaries instantly.',
      descKn: 'ಸರ್ವೆ ನಂಬರ್ ಮತ್ತು ಜಮೀನಿನ ಗಡಿಗಳನ್ನು ತಕ್ಷಣವೇ ಪರಿಶೀಲಿಸಲು ಅಧಿಕೃತ ಆಪ್.',
      link: 'https://play.google.com/store/apps/details?id=org.karnataka.dishaank'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-amber-100">
        <div className="bg-amber-500 text-slate-900 px-6 py-4 flex items-center justify-between font-bold">
          <div className="flex items-center space-x-2">
            <Headphones className="w-6 h-6 text-emerald-950" />
            <h3 className="text-lg">
              {lang === 'kn' ? 'ತುರ್ತು ರೈತ ಸಹಾಯವಾಣಿಗಳು' : 'Emergency & Farmer Helplines'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-amber-600 rounded-lg transition text-slate-900">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <p className="text-xs text-slate-600">
            {lang === 'kn'
              ? 'ಸಬ್ಸಿಡಿ, ಬೆಳೆ ವಿಮೆ, ಅಥವಾ ಸಾಲದ ಮಾಹಿತಿಗಾಗಿ ಈ ಕೆಳಗಿನ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.'
              : 'Contact these toll-free numbers for instant support on subsidies, crop insurance, or loan queries.'}
          </p>

          <div className="space-y-3">
            {helplines.map((h, idx) => (
              <div key={idx} className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex flex-col space-y-2">
                <div className="flex items-start justify-between">
                  <h4 className="font-bold text-sm text-emerald-950">
                    {lang === 'kn' ? h.titleKn : h.titleEn}
                  </h4>
                  <a
                    href={`tel:${h.number.replace(/[^0-9+]/g, '')}`}
                    className="flex items-center space-x-1.5 bg-emerald-700 hover:bg-emerald-800 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition shadow"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
                    <span>{h.number}</span>
                  </a>
                </div>
                <p className="text-xs text-slate-700">
                  {lang === 'kn' ? h.descKn : h.descEn}
                </p>
                {h.link && (
                  <a
                    href={h.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-1 text-xs text-emerald-700 font-semibold hover:underline pt-1"
                  >
                    <span>{lang === 'kn' ? 'ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ' : 'Download Dishaank App'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 text-center">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 transition"
            >
              {lang === 'kn' ? 'ಮುಚ್ಚಿ' : 'Close'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
