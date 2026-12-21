import React, { useState } from 'react';
import { X, User, MapPin, Sprout, Shield, Check, Camera, Image as ImageIcon } from 'lucide-react';
import { FarmerProfile } from '../types';
import { DISTRICTS_KARNATAKA, KARNATAKA_DISTRICT_TALUKS, CROPS_LIST } from '../data/schemesData';
import { t } from '../data/translations';

interface FarmerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: FarmerProfile;
  onSaveProfile: (newProfile: FarmerProfile) => void;
  lang: 'en' | 'kn';
}

export const FarmerProfileModal: React.FC<FarmerProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  lang
}) => {
  const [formData, setFormData] = useState<FarmerProfile>({
    ...profile,
    town: profile.town || '',
    village: profile.village || '',
    photoUrl: profile.photoUrl || ''
  });
  const dict = t[lang];

  if (!isOpen) return null;

  const currentTaluks = KARNATAKA_DISTRICT_TALUKS[formData.district] || ["General Taluk"];

  const handleDistrictChange = (newDistrict: string) => {
    const taluksForDist = KARNATAKA_DISTRICT_TALUKS[newDistrict] || ["General Taluk"];
    setFormData({
      ...formData,
      district: newDistrict,
      taluk: taluksForDist[0] || ''
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-100 flex flex-col max-h-[90vh]">
        <div className="bg-emerald-800 text-white px-6 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <User className="w-6 h-6 text-amber-300" />
            <h3 className="text-lg font-bold">
              {lang === 'kn' ? 'ರೈತನ ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಿ' : 'Update Farmer Profile'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-emerald-700 rounded-lg transition">
            <X className="w-5 h-5 text-emerald-200" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto flex-1">
          <p className="text-xs text-slate-500">
            {lang === 'kn' 
              ? 'ನಿಮ್ಮ ಜಮೀನು, ಜಿಲ್ಲೆ, ತಾಲ್ಲೂಕು, ಗ್ರಾಮ ಹಾಗೂ ಪ್ರೊಫೈಲ್ ಫೋಟೋ ನವೀಕರಿಸಿ.'
              : 'Update your district, taluk, village, town, and profile photo for personalized scheme matching.'}
          </p>

          {/* Profile Picture Section */}
          <div className="flex items-center space-x-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
            <div className="relative w-16 h-16 rounded-full overflow-hidden bg-emerald-200 border-2 border-emerald-600 flex items-center justify-center shrink-0">
              {formData.photoUrl ? (
                <img src={formData.photoUrl} alt="Farmer" className="w-full h-full object-cover" />
              ) : (
                <User className="w-8 h-8 text-emerald-700" />
              )}
            </div>
            <div className="flex-1 space-y-1">
              <label className="block text-xs font-bold text-emerald-900">
                {lang === 'kn' ? 'ಪ್ರೊಫೈಲ್ ಫೋಟೋ (Profile Picture)' : 'Farmer Profile Photo'}
              </label>
              <div className="flex items-center space-x-2">
                <label className="cursor-pointer px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow transition flex items-center space-x-1">
                  <Camera className="w-3.5 h-3.5 text-amber-300" />
                  <span>{lang === 'kn' ? 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್' : 'Upload Photo'}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                {formData.photoUrl && (
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, photoUrl: '' }))}
                    className="text-xs text-rose-600 hover:underline font-semibold"
                  >
                    {lang === 'kn' ? 'ತೆಗೆದುಹಾಕಿ' : 'Remove'}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* District */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {dict.district} (ಜಿಲ್ಲೆ)*
              </label>
              <select
                value={formData.district}
                onChange={(e) => handleDistrictChange(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                {DISTRICTS_KARNATAKA.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Taluk */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {dict.taluk} (ತಾಲ್ಲೂಕು)*
              </label>
              <select
                value={formData.taluk}
                onChange={(e) => setFormData({ ...formData, taluk: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                {currentTaluks.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Town / City */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'kn' ? 'ಪಟ್ಟಣ / ನಗರ (Town / City)' : 'Town / City'}
              </label>
              <input
                type="text"
                value={formData.town || ''}
                onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                placeholder="e.g. Nanjangud Town"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Village */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'kn' ? 'ಗ್ರಾಮ (Village Name)' : 'Village Name'}
              </label>
              <input
                type="text"
                value={formData.village || ''}
                onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                placeholder="e.g. Suttur Village"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Crop */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {dict.primaryCrop}*
            </label>
            <select
              value={formData.crop}
              onChange={(e) => setFormData({ ...formData, crop: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {CROPS_LIST.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Land Size */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {dict.landSize}*
              </label>
              <input
                type="number"
                step="0.25"
                min="0.1"
                value={formData.landSize}
                onChange={(e) => setFormData({ ...formData, landSize: parseFloat(e.target.value) || 1 })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {/* Farmer Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {dict.category}
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="Small/Marginal">Small/Marginal (&lt; 5 acres) / ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ</option>
                <option value="Medium">Medium (5-10 acres) / ಮಧ್ಯಮ</option>
                <option value="Large">Large (&gt; 10 acres) / ದೊಡ್ಡ ಹಿಡುವಳಿದಾರ</option>
                <option value="Women Farmer">Women Farmer / ಮಹಿಳಾ ರೈತರು</option>
                <option value="SC/ST">SC / ST Farmer / ಎಸ್‌ಸಿ / ಎಸ್‌ಟಿ ರೈತರು</option>
                <option value="General">General / ಸಾಮಾನ್ಯ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Irrigation Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {dict.irrigationType} (ನೀರಾವರಿ)
              </label>
              <select
                value={formData.irrigation}
                onChange={(e) => setFormData({ ...formData, irrigation: e.target.value as any })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="Rainfed">Rainfed (ಮಳೆ ಆಶ್ರಿತ)</option>
                <option value="Borewell">Borewell (ಬೋರ್‌ವೆಲ್)</option>
                <option value="Canal">Canal (ಕಾಲುವೆ ನೀರಾವರಿ)</option>
                <option value="Drip">Drip/Sprinkler (ಹನಿ ನೀರಾವರಿ)</option>
              </select>
            </div>

            {/* Organic farming checkbox */}
            <div className="flex items-center pt-6">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.organic}
                  onChange={(e) => setFormData({ ...formData, organic: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500 border-slate-300"
                />
                <span className="text-sm font-medium text-slate-800">
                  {lang === 'kn' ? 'ಸಾವಿರ / ಪ್ರಾಕೃತಿಕ ಕೃಷಿ ಮಾಡುತ್ತಿದ್ದೀರಾ?' : 'Practice Organic Farming?'}
                </span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition"
            >
              {lang === 'kn' ? 'ರದ್ದುಮಾಡಿ' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-sm font-bold shadow transition"
            >
              <Check className="w-4 h-4 text-amber-300" />
              <span>{dict.saveProfile}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
