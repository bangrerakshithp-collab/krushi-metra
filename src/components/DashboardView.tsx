import React from 'react';
import { Sprout, CheckCircle2, FileText, TrendingUp, ArrowRight, ShieldCheck, CloudSun, MapPin, ExternalLink, Calendar } from 'lucide-react';
import { FarmerProfile, Scheme, DocumentItem, MandiPrice } from '../types';
import { VoiceAssistantBar } from './VoiceAssistantBar';
import { t } from '../data/translations';

interface DashboardViewProps {
  lang: 'en' | 'kn';
  profile: FarmerProfile;
  schemes: Scheme[];
  documents: DocumentItem[];
  mandiPrices: MandiPrice[];
  setActiveTab: (tab: string) => void;
  onSelectScheme: (scheme: Scheme) => void;
  onOpenProfile: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  lang,
  profile,
  schemes,
  documents,
  mandiPrices,
  setActiveTab,
  onSelectScheme,
  onOpenProfile
}) => {
  const dict = t[lang];

  // Filter featured or matched schemes
  const featuredSchemes = schemes.filter(s => s.featured);
  const pendingDocsCount = documents.filter(d => d.status === 'pending').length;

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Voice Assistant Bar */}
      <VoiceAssistantBar lang={lang} activeTab="dashboard" />

      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-emerald-700">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-8 translate-y-8">
          <Sprout className="w-64 h-64 text-amber-300" />
        </div>

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-800/80 border border-emerald-600 px-3 py-1 rounded-full text-xs font-semibold text-amber-300 mb-4">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>{profile.district} District • {profile.crop.split('/')[0]} Farmer</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 text-white">
            {lang === 'kn' ? 'ನಮಸ್ಕಾರ, ರೈತ ಬಂಧುಗಳೇ!' : 'Welcome, Kisan Bandhu!'}
          </h1>
          <p className="text-sm sm:text-base text-emerald-100 mb-6 leading-relaxed">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ ಜಮೀನು ಪ್ರೊಫೈಲ್‌ಗೆ ಅನುಗುಣವಾಗಿ ಕೇಂದ್ರ ಹಾಗೂ ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಎಲ್ಲಾ ಸಬ್ಸಿಡಿಗಳು, ಬೆಳೆ ವಿಮೆ ಮತ್ತು ಸಹಾಯ ಧನ ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ.'
              : 'Discover all central & Karnataka state government subsidies, crop insurance, and assistance tailored to your land profile in one dashboard.'}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setActiveTab('schemes')}
              className="bg-amber-400 hover:bg-amber-500 text-slate-900 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg transition flex items-center space-x-2"
            >
              <span>{lang === 'kn' ? 'ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ' : 'Explore All Schemes'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenProfile}
              className="bg-emerald-800 hover:bg-emerald-700 text-amber-200 border border-emerald-600 px-4 py-2.5 rounded-xl font-semibold text-sm transition flex items-center space-x-2"
            >
              <span>{dict.changeProfile}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div 
          onClick={() => setActiveTab('schemes')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-emerald-500 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
              <FileText className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              Karnataka
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{schemes.length}</p>
          <p className="text-xs text-slate-500 font-medium">{dict.activeSchemes}</p>
        </div>

        <div 
          onClick={() => setActiveTab('schemes')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-amber-500 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-amber-100 text-amber-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
              Matched
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{featuredSchemes.length}</p>
          <p className="text-xs text-slate-500 font-medium">{dict.eligibleForYou}</p>
        </div>

        <div 
          onClick={() => setActiveTab('documents')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-rose-500 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-rose-100 text-rose-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              Vault
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{pendingDocsCount}</p>
          <p className="text-xs text-slate-500 font-medium">{dict.pendingDocs}</p>
        </div>

        <div 
          onClick={() => setActiveTab('tracker')}
          className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-teal-500 cursor-pointer transition group"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-10 h-10 bg-teal-100 text-teal-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition">
              <TrendingUp className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
              Active
            </span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">2</p>
          <p className="text-xs text-slate-500 font-medium">{dict.activeApplications}</p>
        </div>
      </div>

      {/* Weather & Mandi quick preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Card */}
        <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white p-6 rounded-3xl shadow-md flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <CloudSun className="w-7 h-7 text-amber-300" />
              <div>
                <h3 className="font-bold text-sm">{profile.district} Weather</h3>
                <p className="text-xs text-blue-200">Karnataka Agro Advisory</p>
              </div>
            </div>
            <span className="text-xs bg-blue-500/50 px-2.5 py-1 rounded-full text-blue-100 font-semibold">
              Normal Monsoon
            </span>
          </div>
          <div className="my-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-extrabold">28°C</span>
              <span className="text-xs text-blue-200">Partly Cloudy</span>
            </div>
            <p className="text-xs text-blue-100 mt-2">
              {lang === 'kn' 
                ? 'ಸಲಹೆ: ಮುಂದಿನ 3 ದಿನಗಳಲ್ಲಿ ಮಳೆಯ ಮುನ್ಸೂಚನೆ ಇದೆ. ಕಟಾವು ಮಾಡಿದ ಧಾನ್ಯಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿರಿಸಿ.'
                : 'Advisory: Light rainfall expected in 3 days. Store harvested Ragi/Paddy securely.'}
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('mandi')}
            className="mt-4 text-xs font-bold text-amber-300 hover:underline flex items-center space-x-1"
          >
            <span>{lang === 'kn' ? 'ಸಂಪೂರ್ಣ ಹವಾಮಾನ & ಮಾರುಕಟ್ಟೆ ವೀಕ್ಷಿಸಿ' : 'View Full Mandi & Weather'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Top Mandi Prices */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <Sprout className="w-4 h-4 text-emerald-600" />
              <span>{dict.liveMandiPrices}</span>
            </h3>
            <button 
              onClick={() => setActiveTab('mandi')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              {lang === 'kn' ? 'ಎಲ್ಲಾ ಮಾರುಕಟ್ಟೆಗಳು' : 'View All APMCs'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mandiPrices.slice(0, 4).map((m, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <p className="font-bold text-xs text-slate-900">{lang === 'kn' ? m.cropKn : m.cropEn}</p>
                  <p className="text-[10px] text-slate-500">{lang === 'kn' ? m.marketKn : m.marketEn}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-sm text-emerald-700">₹{m.pricePerQuintal.toLocaleString()}</p>
                  <p className="text-[10px] text-slate-400">per Quintal</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* New Schemes Feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-ping"></span>
              <span>{dict.newSchemesFeed} (ಹೊಸ ಯೋಜನೆಗಳು)</span>
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'kn' ? 'ಇತ್ತೀಚೆಗೆ ಘೋಷಿಸಲಾದ ಹೊಸ ಸಬ್ಸಿಡಿ ಮತ್ತು ಯೋಜನೆಗಳು' : 'Recently added government schemes & subsidies'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.filter(s => s.isNew).map((scheme) => {
            const title = lang === 'kn' ? scheme.titleKn : scheme.titleEn;
            const benefit = lang === 'kn' ? scheme.benefitKn : scheme.benefitEn;

            return (
              <div
                key={scheme.id}
                className="bg-gradient-to-r from-emerald-50 to-amber-50 rounded-3xl p-6 border-2 border-amber-400 shadow-md flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-rose-600 text-white font-extrabold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
                      🔥 NEW / ಹೊಸದು
                    </span>
                    <span className="text-[10px] bg-emerald-700 text-white font-bold px-2.5 py-1 rounded-full">
                      {scheme.category}
                    </span>
                  </div>

                  <h4 className="font-bold text-lg text-slate-900">{title}</h4>
                  <p className="text-xs font-bold text-emerald-900 bg-white/80 p-3 rounded-xl border border-emerald-200">
                    {benefit}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                    <div className="flex items-center space-x-1.5">
                      <Calendar className="w-3.5 h-3.5 text-amber-600" />
                      <span>{dict.deadline}: <strong className="text-slate-900">{scheme.deadline}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-emerald-200 flex items-center justify-end">
                  <button
                    onClick={() => onSelectScheme(scheme)}
                    className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center space-x-1.5"
                  >
                    <span>{dict.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured / Matched Schemes */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              {lang === 'kn' ? 'ನಿಮಗೆ ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು' : 'Top Recommended Schemes For You'}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'kn' ? 'ನಿಮ್ಮ ಬೆಳೆ ಮತ್ತು ಭೂಪ್ರಮಾಣಕ್ಕೆ ತಕ್ಕಂತೆ ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ' : 'Filtered based on your land size, district, and crop'}
            </p>
          </div>
          <button
            onClick={() => setActiveTab('schemes')}
            className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center space-x-1"
          >
            <span>{lang === 'kn' ? 'ಎಲ್ಲಾ ಯೋಜನೆಗಳು' : 'View All Schemes'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSchemes.map((scheme) => {
            const title = lang === 'kn' ? scheme.titleKn : scheme.titleEn;
            const benefit = lang === 'kn' ? scheme.benefitKn : scheme.benefitEn;
            const provider = lang === 'kn' ? scheme.providerKn : scheme.providerEn;

            return (
              <div
                key={scheme.id}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 hover:border-emerald-500 hover:shadow-md transition flex flex-col justify-between overflow-hidden group"
              >
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                      {scheme.category}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {provider}
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition">
                    {title}
                  </h4>

                  <p className="text-xs font-semibold text-emerald-800 bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                    {benefit}
                  </p>

                  <div className="flex items-center space-x-1.5 text-xs text-slate-500 pt-1">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    <span>{dict.deadline}: {scheme.deadline}</span>
                  </div>
                </div>

                <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectScheme(scheme)}
                    className="w-full py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center justify-center space-x-1.5"
                  >
                    <span>{dict.viewDetails}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
