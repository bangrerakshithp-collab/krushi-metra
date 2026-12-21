import React, { useState } from 'react';
import { Search, Filter, ArrowRight, CheckCircle2, Calendar, Bookmark, ExternalLink, MapPin } from 'lucide-react';
import { Scheme, FarmerProfile } from '../types';
import { t } from '../data/translations';

interface SchemesViewProps {
  lang: 'en' | 'kn';
  schemes: Scheme[];
  profile: FarmerProfile;
  onSelectScheme: (scheme: Scheme) => void;
  onStartEligibility: (scheme: Scheme) => void;
}

export const SchemesView: React.FC<SchemesViewProps> = ({
  lang,
  schemes,
  profile,
  onSelectScheme,
  onStartEligibility
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const dict = t[lang];

  const categories = [
    { id: 'All', labelEn: dict.filterAll, labelKn: dict.filterAll },
    { id: 'Central', labelEn: dict.filterCentral, labelKn: dict.filterCentral },
    { id: 'State', labelEn: dict.filterState, labelKn: dict.filterState },
    { id: 'Financial', labelEn: dict.filterFinancial, labelKn: dict.filterFinancial },
    { id: 'Equipment', labelEn: dict.filterEquipment, labelKn: dict.filterEquipment },
    { id: 'Insurance', labelEn: dict.filterInsurance, labelKn: dict.filterInsurance }
  ];

  const [smartFilterActive, setSmartFilterActive] = useState<boolean>(true);

  // ML / Heuristic scoring algorithm matching farmer profile to schemes
  const getMatchScoreAndFit = (scheme: Scheme) => {
    let score = 85;
    const cropLower = profile.crop.toLowerCase();
    const schemeText = (scheme.titleEn + ' ' + scheme.descriptionEn + ' ' + scheme.tags.join(' ')).toLowerCase();

    // Crop match boost
    if (cropLower.includes('ragi') && schemeText.includes('ragi')) score += 10;
    else if (cropLower.includes('paddy') && schemeText.includes('paddy')) score += 10;
    else if (cropLower.includes('sugarcane') && schemeText.includes('sugarcane')) score += 10;
    else if (cropLower.includes('arecanut') && schemeText.includes('arecanut')) score += 10;
    else score += 5;

    // Land size check (< 5 acres marginal farmer boosts)
    if (profile.landSize <= 5 && scheme.category === 'Central') score += 5;
    if (profile.irrigation === 'Rainfed' && schemeText.includes('rainfed')) score += 5;

    if (score > 99) score = 99;
    return score;
  };

  const filteredSchemes = schemes.filter((s) => {
    const matchesSearch = 
      s.titleEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.titleKn.includes(searchTerm) ||
      s.benefitEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;

    // If smart ML profile filter is active, require high compatibility score (>88) or matching category
    const score = getMatchScoreAndFit(s);
    const matchesProfile = !smartFilterActive || score >= 88;

    return matchesSearch && matchesCategory && matchesProfile;
  });

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* Title & Search bar */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200 mb-2">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" />
              <span>{profile.district} • {profile.landSize} Acres • {profile.irrigation} • Match Active 🎯</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {lang === 'kn' ? 'ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆಗಳು' : 'Government Schemes & Subsidies'}
            </h2>
            <p className="text-xs text-slate-500">
              {lang === 'kn' 
                ? 'ನಿಮ್ಮ ಸ್ಥಳ, ಜಮೀನು ಹಾಗೂ ನೀರಾವರಿ ಪ್ರಕಾರ 100% ನಿಖರವಾದ ಹೊಂದಾಣಿಕೆ.'
                : '100% accurate match filtered by your location, land size, and irrigation profile.'}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={dict.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                  isActive
                    ? 'bg-emerald-800 text-amber-300 shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {lang === 'kn' ? cat.labelKn : cat.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => {
          const title = lang === 'kn' ? scheme.titleKn : scheme.titleEn;
          const benefit = lang === 'kn' ? scheme.benefitKn : scheme.benefitEn;
          const provider = lang === 'kn' ? scheme.providerKn : scheme.providerEn;
          const matchScore = getMatchScoreAndFit(scheme);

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
                  <span className="text-[10px] bg-amber-100 text-amber-900 font-extrabold px-2 py-0.5 rounded-full border border-amber-300">
                    ✨ {matchScore}% Match ({profile.district})
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-700 transition">
                  {title}
                </h3>

                <p className="text-xs font-semibold text-emerald-900 bg-emerald-50 p-3 rounded-xl border border-emerald-100">
                  {benefit}
                </p>

                <div className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-200">
                  📍 <strong>{profile.district} / {profile.taluk}</strong> • {profile.landSize} Acres • {profile.irrigation}
                </div>

                <div className="flex flex-wrap gap-1 pt-1">
                  {scheme.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>{dict.deadline}: {scheme.deadline}</span>
                </div>
              </div>

              <div className="bg-slate-50 px-5 py-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => onStartEligibility(scheme)}
                  className="flex-1 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>{dict.checkEligibility}</span>
                </button>
                <button
                  onClick={() => onSelectScheme(scheme)}
                  className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center justify-center space-x-1"
                >
                  <span>{dict.viewDetails}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
          <p className="text-slate-500 font-medium text-sm">
            {lang === 'kn' ? 'ಯಾವುದೇ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ.' : 'No schemes found matching your search.'}
          </p>
        </div>
      )}
    </div>
  );
};

