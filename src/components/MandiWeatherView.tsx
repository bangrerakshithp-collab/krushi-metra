import React from 'react';
import { Sprout, CloudSun, TrendingUp, MapPin, Wind, Droplets, Sun } from 'lucide-react';
import { MandiPrice, FarmerProfile } from '../types';
import { t } from '../data/translations';

interface MandiWeatherViewProps {
  lang: 'en' | 'kn';
  mandiPrices: MandiPrice[];
  profile: FarmerProfile;
}

export const MandiWeatherView: React.FC<MandiWeatherViewProps> = ({
  lang,
  mandiPrices,
  profile
}) => {
  const dict = t[lang];

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Title */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 text-white p-6 sm:p-8 rounded-3xl shadow-md">
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-700/80 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
            <TrendingUp className="w-4 h-4" />
            <span>Karnataka APMC & Meteorological Hub</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold">
            {lang === 'kn' ? 'ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು ಹಾಗೂ ಹವಾಮಾನ' : 'Live Mandi Prices & Weather Advisory'}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100">
            {lang === 'kn'
              ? 'ಕರ್ನಾಟಕದ ಪ್ರಮುಖ APMC ಮಾರುಕಟ್ಟೆಗಳ ದೈನಂದಿನ ಬೆಲೆಗಳು ಮತ್ತು ನಿಮ್ಮ ಜಿಲ್ಲೆಯ ಹವಾಮಾನ ಮಾಹಿತಿ.'
              : 'Real-time market rates across Karnataka APMC yards and 5-day weather forecasting for your district.'}
          </p>
        </div>
      </div>

      {/* Weather Card */}
      <div className="bg-gradient-to-br from-blue-700 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center border border-blue-400">
              <CloudSun className="w-8 h-8 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5 text-blue-200 text-xs">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>{profile.district} District, Karnataka</span>
              </div>
              <h3 className="text-2xl font-bold">28°C • {lang === 'kn' ? 'ಭಾಗಶಃ ಮೋಡ ಕವಿದ ವಾತಾವರಣ' : 'Partly Cloudy'}</h3>
            </div>
          </div>
          <span className="bg-blue-600/60 px-4 py-2 rounded-xl text-xs font-bold text-amber-300 border border-blue-500">
            {lang === 'kn' ? 'ಮುಂಗಾರು ಹಂಗಾಮು' : 'Kharif Season Active'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          <div className="p-4 bg-blue-800/60 rounded-2xl border border-blue-600/50">
            <div className="flex items-center space-x-1.5 text-blue-200 text-xs mb-1">
              <Droplets className="w-4 h-4 text-cyan-300" />
              <span>{lang === 'kn' ? 'ಆರ್ದ್ರತೆ' : 'Humidity'}</span>
            </div>
            <p className="text-lg font-bold">68%</p>
          </div>
          <div className="p-4 bg-blue-800/60 rounded-2xl border border-blue-600/50">
            <div className="flex items-center space-x-1.5 text-blue-200 text-xs mb-1">
              <Wind className="w-4 h-4 text-cyan-300" />
              <span>{lang === 'kn' ? 'ಗಾಳಿಯ ವೇಗ' : 'Wind Speed'}</span>
            </div>
            <p className="text-lg font-bold">12 km/h</p>
          </div>
          <div className="p-4 bg-blue-800/60 rounded-2xl border border-blue-600/50">
            <div className="flex items-center space-x-1.5 text-blue-200 text-xs mb-1">
              <Sun className="w-4 h-4 text-amber-300" />
              <span>{lang === 'kn' ? 'ಮಳೆ ನಿರೀಕ್ಷೆ' : 'Rain Forecast'}</span>
            </div>
            <p className="text-lg font-bold">Low (2mm)</p>
          </div>
          <div className="p-4 bg-blue-800/60 rounded-2xl border border-blue-600/50">
            <div className="flex items-center space-x-1.5 text-blue-200 text-xs mb-1">
              <Sprout className="w-4 h-4 text-emerald-300" />
              <span>{lang === 'kn' ? 'ಮಣ್ಣಿನ ತೇವಾಂಶ' : 'Soil Moisture'}</span>
            </div>
            <p className="text-lg font-bold">Adequate</p>
          </div>
        </div>
      </div>

      {/* Mandi Prices List */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
          <Sprout className="w-5 h-5 text-emerald-700" />
          <span>{dict.liveMandiPrices}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mandiPrices.map((m, idx) => (
            <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                  {lang === 'kn' ? m.marketKn : m.marketEn}
                </span>
                <h4 className="font-bold text-base text-slate-900">{lang === 'kn' ? m.cropKn : m.cropEn}</h4>
                <p className="text-[10px] text-slate-400">Updated: {m.date}</p>
              </div>

              <div className="text-right">
                <p className="text-lg font-extrabold text-emerald-700">₹{m.pricePerQuintal.toLocaleString()}</p>
                <p className="text-[10px] text-slate-500">per Quintal</p>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${
                  m.trend === 'up' ? 'text-emerald-700 bg-emerald-50' : 'text-rose-700 bg-rose-50'
                }`}>
                  {m.trend === 'up' ? '▲ Rising' : '▼ Steady'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
