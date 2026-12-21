import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { AndroidInstallBanner } from './components/AndroidInstallBanner';
import { InfoPageView } from './components/InfoPageView';
import { LoginView } from './components/LoginView';
import { DashboardView } from './components/DashboardView';
import { SchemesView } from './components/SchemesView';
import { DocumentVaultView } from './components/DocumentVaultView';
import { TrackerView } from './components/TrackerView';
import { AiAdvisorView } from './components/AiAdvisorView';
import { MandiWeatherView } from './components/MandiWeatherView';
import { ApplyNowView } from './components/ApplyNowView';
import { SchemeDetailModal } from './components/SchemeDetailModal';
import { EligibilityCheckerModal } from './components/EligibilityCheckerModal';
import { FarmerProfileModal } from './components/FarmerProfileModal';
import { HelplinesModal } from './components/HelplinesModal';

import { FarmerProfile, Scheme, DocumentItem, ApplicationRecord, NotificationItem } from './types';
import { SCHEMES_DATABASE, INITIAL_DOCUMENTS, MANDI_PRICES_KARNATAKA } from './data/schemesData';
import { playNotificationSound } from './utils/sound';
import { SupabaseModal } from './components/SupabaseModal';
import { upsertFarmerProfileToSupabase, fetchFarmerProfileFromSupabase } from './utils/supabaseClient';

export default function App() {
  // Auth & Page flow state: 'info' -> 'login' -> 'app'
  const [authStage, setAuthStage] = useState<'info' | 'login' | 'app'>('info');
  const [loginDetails, setLoginDetails] = useState<{ method: string; identifier: string } | null>(null);

  const [lang, setLang] = useState<'en' | 'kn'>('kn');
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  const [profile, setProfile] = useState<FarmerProfile>({
    district: 'Mysuru',
    taluk: 'Nanjangud',
    crop: 'Ragi (Finger Millet) / ರಾಗಿ',
    landSize: 2.5,
    category: 'Small/Marginal',
    irrigation: 'Rainfed',
    organic: true
  });

  const [schemes, setSchemes] = useState<Scheme[]>(SCHEMES_DATABASE);

  const [documents, setDocuments] = useState<DocumentItem[]>(INITIAL_DOCUMENTS);
  const [applications, setApplications] = useState<ApplicationRecord[]>([
    {
      id: 'app-1',
      schemeId: 'pm-kisan',
      appliedDate: '2026-06-15',
      status: 'Disbursed',
      referenceNo: 'KA-PMK-2026-88941',
      notes: '₹2,000 credited to Aadhaar linked bank account.'
    },
    {
      id: 'app-2',
      schemeId: 'raitha-siri',
      appliedDate: '2026-08-10',
      status: 'Under Verification',
      referenceNo: 'KA-RS-2026-33210',
      notes: 'Agricultural officer inspection pending.'
    }
  ]);

  const handleAddNewSchemes = (newSchemes: Scheme[]) => {
    setSchemes(prev => {
      const existingIds = new Set(prev.map(p => p.id));
      const filtered = newSchemes.filter(ns => !existingIds.has(ns.id));
      return [...filtered, ...prev];
    });

    const notif: NotificationItem = {
      id: `notif-${Date.now()}`,
      titleEn: 'New Schemes Synced from Portals',
      titleKn: 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳಿಂದ ಹೊಸ ಯೋಜನೆಗಳು ಸಿಂಕ್ ಆಗಿವೆ',
      messageEn: `${newSchemes.length} new schemes were fetched and added to your dashboard.`,
      messageKn: `${newSchemes.length} ಹೊಸ ಯೋಜನೆಗಳನ್ನು ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ.`,
      date: 'Just now',
      type: 'announcement',
      read: false
    };
    setNotifications(prev => [notif, ...prev]);
    playNotificationSound();
  };

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-1',
      titleEn: 'Deadline Approaching: PM-Fasal Bima Yojana',
      titleKn: 'ಕೊನೆಯ ದಿನಾಂಕ ಸಮೀಪಿಸುತ್ತಿದೆ: ಪ್ರಧಾನ ಮಂತ್ರಿ ಬೆಳೆ ವಿಮೆ',
      messageEn: 'Application deadline is July 31. Ensure you enroll to cover crop risks.',
      messageKn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಜುಲೈ 31 ಕೊನೆಯ ದಿನ. ಬೆಳೆ ವಿಮೆಗಾಗಿ ಈಗಲೇ ನೋಂದಾಯಿಸಿ.',
      date: 'Today',
      type: 'deadline',
      read: false
    },
    {
      id: 'notif-2',
      titleEn: 'Application Status Updated',
      titleKn: 'ಅರ್ಜಿ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ',
      messageEn: 'Your PM-KISAN installment of ₹2,000 has been successfully disbursed.',
      messageKn: 'ನಿಮ್ಮ PM-KISAN ₹2,000 ಕಂತು ಯಶಸ್ವಿಯಾಗಿ ಬ್ಯಾಂಕ್ ಜಮೆ ಮಾಡಲಾಗಿದೆ.',
      date: 'Yesterday',
      type: 'status',
      read: false
    },
    {
      id: 'notif-3',
      titleEn: 'New Scheme Announced',
      titleKn: 'ಹೊಸ ಯೋಜನೆ ಘೋಷಣೆ',
      messageEn: 'PM-KUSUM Solar Pump subsidy is now live for Karnataka farmers.',
      messageKn: 'ಕರ್ನಾಟಕದ ರೈತರಿಗಾಗಿ PM-KUSUM ಸೋಲಾರ್ ಪಂಪ್ ಸಬ್ಸಿಡಿ ಲಭ್ಯವಿದೆ.',
      date: '2 days ago',
      type: 'announcement',
      read: true
    }
  ]);

  // Modals state
  const [selectedSchemeForDetail, setSelectedSchemeForDetail] = useState<Scheme | null>(null);
  const [selectedSchemeForEligibility, setSelectedSchemeForEligibility] = useState<Scheme | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState<boolean>(false);
  const [isHelplinesOpen, setIsHelplinesOpen] = useState<boolean>(false);
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState<boolean>(false);

  const handleLoginSuccess = async (method: string, identifier: string) => {
    setLoginDetails({ method, identifier });
    const remote = await fetchFarmerProfileFromSupabase(identifier);
    if (remote) {
      setProfile(remote);
    } else {
      await upsertFarmerProfileToSupabase(identifier, method, profile);
    }
    setAuthStage('app');
  };

  const handleSaveProfile = async (newProf: FarmerProfile) => {
    setProfile(newProf);
    const ident = loginDetails?.identifier || 'default-farmer';
    const meth = loginDetails?.method || 'Mobile';
    await upsertFarmerProfileToSupabase(ident, meth, newProf);
  };

  // Handlers
  const handleToggleDocStatus = (docId: string) => {
    setDocuments(prev => prev.map(d => {
      if (d.id === docId) {
        const nextStatus = d.status === 'uploaded' ? 'pending' : 'uploaded';
        return { ...d, status: nextStatus };
      }
      return d;
    }));
  };

  const handleApplyScheme = (scheme: Scheme) => {
    const exists = applications.some(a => a.schemeId === scheme.id);
    const refNo = `KA-${scheme.id.toUpperCase()}-${Math.floor(10000 + Math.random() * 90000)}`;
    if (!exists) {
      const newApp: ApplicationRecord = {
        id: `app-${Date.now()}`,
        schemeId: scheme.id,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'Applied',
        referenceNo: refNo,
        notes: 'Application successfully submitted.'
      };
      setApplications(prev => [newApp, ...prev]);
    }

    const newNotif: NotificationItem = {
      id: `notif-${Date.now()}`,
      titleEn: 'Application Submitted Successfully',
      titleKn: 'ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ',
      messageEn: `Your application for ${scheme.titleEn} was submitted successfully.`,
      messageKn: `${scheme.titleKn} ಯೋಜನೆಗಾಗಿ ನಿಮ್ಮ ಅರ್ಜಿ ಯಶಸ್ವಿಯಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.`,
      date: 'Just now',
      type: 'status',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
    playNotificationSound();

    setActiveTab('tracker');
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // 1. First Page: Information Page
  if (authStage === 'info') {
    return <InfoPageView lang={lang} onProceedToLogin={() => setAuthStage('login')} />;
  }

  // 2. Second Page: Login Page
  if (authStage === 'login') {
    return (
      <LoginView
        lang={lang}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  // 3. Main App Dashboard & Views
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans">
      <AndroidInstallBanner lang={lang} />
      <Navbar
        lang={lang}
        setLang={setLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenProfile={() => setIsProfileOpen(true)}
        onOpenHelplines={() => setIsHelplinesOpen(true)}
        onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
        onMarkAsRead={handleMarkAsRead}
        onLogout={() => setAuthStage('info')}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'dashboard' && (
          <DashboardView
            lang={lang}
            profile={profile}
            schemes={schemes}
            documents={documents}
            mandiPrices={MANDI_PRICES_KARNATAKA}
            setActiveTab={setActiveTab}
            onSelectScheme={(s) => setSelectedSchemeForDetail(s)}
            onOpenProfile={() => setIsProfileOpen(true)}
          />
        )}

        {activeTab === 'schemes' && (
          <SchemesView
            lang={lang}
            schemes={schemes}
            profile={profile}
            onSelectScheme={(s) => setSelectedSchemeForDetail(s)}
            onStartEligibility={(s) => setSelectedSchemeForEligibility(s)}
          />
        )}

        {activeTab === 'eligibility' && (
          <SchemesView
            lang={lang}
            schemes={schemes}
            profile={profile}
            onSelectScheme={(s) => setSelectedSchemeForDetail(s)}
            onStartEligibility={(s) => setSelectedSchemeForEligibility(s)}
          />
        )}

        {activeTab === 'documents' && (
          <DocumentVaultView
            lang={lang}
            documents={documents}
            onToggleStatus={handleToggleDocStatus}
          />
        )}

        {activeTab === 'tracker' && (
          <TrackerView
            lang={lang}
            applications={applications}
            schemes={schemes}
            onSelectScheme={(s) => setSelectedSchemeForDetail(s)}
          />
        )}

        {activeTab === 'ai' && (
          <AiAdvisorView
            lang={lang}
            profile={profile}
          />
        )}

        {activeTab === 'applynow' && (
          <ApplyNowView
            lang={lang}
            onAddNewSchemes={handleAddNewSchemes}
          />
        )}

        {activeTab === 'mandi' && (
          <MandiWeatherView
            lang={lang}
            mandiPrices={MANDI_PRICES_KARNATAKA}
            profile={profile}
          />
        )}
      </main>

      {/* Modals */}
      <SchemeDetailModal
        scheme={selectedSchemeForDetail}
        isOpen={Boolean(selectedSchemeForDetail)}
        onClose={() => setSelectedSchemeForDetail(null)}
        lang={lang}
        documents={documents}
        onStartEligibility={(s) => {
          setSelectedSchemeForDetail(null);
          setSelectedSchemeForEligibility(s);
        }}
        onApply={(s) => handleApplyScheme(s)}
      />

      <EligibilityCheckerModal
        scheme={selectedSchemeForEligibility}
        isOpen={Boolean(selectedSchemeForEligibility)}
        onClose={() => setSelectedSchemeForEligibility(null)}
        lang={lang}
        profile={profile}
        onApply={(s) => handleApplyScheme(s)}
      />

      <FarmerProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        lang={lang}
      />

      <HelplinesModal
        isOpen={isHelplinesOpen}
        onClose={() => setIsHelplinesOpen(false)}
        lang={lang}
      />

      <SupabaseModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
