import { Sprout, Globe, User, PhoneCall, LayoutDashboard, FileText, CheckCircle2, FolderKanban, Bot, TrendingUp, LogOut, Database } from 'lucide-react';
import { FarmerProfile, NotificationItem } from '../types';
import { NotificationDropdown } from './NotificationDropdown';
import { t } from '../data/translations';

interface NavbarProps {
  lang: 'en' | 'kn';
  setLang: (lang: 'en' | 'kn') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: FarmerProfile;
  onOpenProfile: () => void;
  onOpenHelplines: () => void;
  onOpenSupabaseModal: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkAsRead: (id: string) => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  activeTab,
  setActiveTab,
  profile,
  onOpenProfile,
  onOpenHelplines,
  onOpenSupabaseModal,
  notifications,
  onMarkAllRead,
  onMarkAsRead,
  onLogout
}) => {
  const dict = t[lang];

  const navItems = [
    { id: 'dashboard', labelEn: dict.dashboard, labelKn: dict.dashboard, icon: LayoutDashboard },
    { id: 'schemes', labelEn: dict.schemes, labelKn: dict.schemes, icon: FileText },
    { id: 'eligibility', labelEn: dict.eligibility, labelKn: dict.eligibility, icon: CheckCircle2 },
    { id: 'documents', labelEn: dict.documents, labelKn: dict.documents, icon: FolderKanban },
    { id: 'tracker', labelEn: dict.tracker, labelKn: dict.tracker, icon: TrendingUp },
    { id: 'ai', labelEn: 'AI Chat Board', labelKn: 'AI ಚಾಟ್ ಬೋರ್ಡ್', icon: Bot },
    { id: 'applynow', labelEn: 'Apply Now', labelKn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', icon: Globe }
  ];

  return (
    <header className="sticky top-0 z-40 bg-emerald-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center shadow-md border-2 border-amber-400">
              <Sprout className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight text-amber-300">
                  {lang === 'kn' ? 'ಕಿಸಾನ್ ಸಹಾಯಕ' : 'Kisan Sahayak'}
                </span>
                <span className="text-xs bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full border border-emerald-600">
                  Karnataka 🌾
                </span>
              </div>
              <p className="text-xs text-emerald-200 hidden sm:block">
                {lang === 'kn' ? 'ಕರ್ನಾಟಕ ರೈತ ಸೌಲಭ್ಯ ಹಾಗೂ ಸಲಹಾ ಪೋರ್ಟಲ್' : 'Karnataka Farmer Scheme & Advisory Portal'}
              </p>
            </div>
          </div>

          {/* Right Actions: Language Switcher, Helpline, Profile, Logout */}
          <div className="flex items-center space-x-3">
            {/* Supabase DB Connection Button */}
            <button
              onClick={onOpenSupabaseModal}
              className="flex items-center space-x-1.5 bg-emerald-800 hover:bg-emerald-700 text-cyan-200 px-3 py-2 rounded-lg text-xs font-bold border border-cyan-600 transition shadow"
              title="Supabase Database Settings"
            >
              <Database className="w-4 h-4 text-cyan-300" />
              <span className="hidden xl:inline">Supabase DB</span>
            </button>

            {/* Language Toggle Button */}
            <button
              onClick={() => setLang(lang === 'en' ? 'kn' : 'en')}
              className="flex items-center space-x-1.5 bg-emerald-800 hover:bg-emerald-700 text-amber-200 px-3 py-2 rounded-lg text-sm font-medium border border-emerald-600 transition"
              title="Switch Language / ಭಾಷೆ ಬದಲಿಸಿ"
            >
              <Globe className="w-4 h-4 text-amber-300" />
              <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            {/* Notification Bell */}
            <NotificationDropdown
              lang={lang}
              notifications={notifications}
              onMarkAllRead={onMarkAllRead}
              onMarkAsRead={onMarkAsRead}
            />

            {/* Helpline Button */}
            <button
              onClick={onOpenHelplines}
              className="hidden md:flex items-center space-x-1.5 bg-amber-500 hover:bg-amber-600 text-slate-900 px-3 py-2 rounded-lg text-sm font-bold shadow transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{lang === 'kn' ? 'ಸಹಾಯವಾಣಿ' : 'Helpline'}</span>
            </button>

            {/* Profile Pill */}
            <button
              onClick={onOpenProfile}
              className="flex items-center space-x-2 bg-emerald-950 hover:bg-emerald-900 px-3.5 py-2 rounded-xl border border-emerald-700 transition text-left"
            >
              <div className="w-7 h-7 bg-amber-400 text-slate-900 rounded-full flex items-center justify-center font-bold text-xs">
                {profile.district.charAt(0)}
              </div>
              <div className="hidden lg:block text-xs">
                <p className="font-semibold text-amber-200 truncate max-w-[100px]">{profile.district}</p>
                <p className="text-emerald-300 truncate max-w-[100px]">{profile.crop.split('/')[0]}</p>
              </div>
              <User className="w-4 h-4 text-emerald-300 ml-1" />
            </button>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="flex items-center space-x-1 bg-rose-800 hover:bg-rose-700 text-white px-3 py-2 rounded-xl text-xs font-bold transition shadow"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">{lang === 'kn' ? 'ಲಾಗೌಟ್' : 'Logout'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 overflow-x-auto py-2 scrollbar-none border-t border-emerald-800">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                  isActive
                    ? 'bg-amber-400 text-slate-900 shadow-md font-bold'
                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900' : 'text-amber-300'}`} />
                <span>{lang === 'kn' ? item.labelKn : item.labelEn}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
