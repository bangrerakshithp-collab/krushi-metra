import React, { useEffect, useState } from 'react';
import { Smartphone, Download, CheckCircle2, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface AndroidInstallBannerProps {
  lang: 'en' | 'kn';
}

export const AndroidInstallBanner: React.FC<AndroidInstallBannerProps> = ({ lang }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled || dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white px-4 py-3 shadow-md border-b border-emerald-700 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-amber-400 text-slate-900 rounded-xl flex items-center justify-center font-bold shrink-0 shadow">
          <Smartphone className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-bold text-xs sm:text-sm">
            {lang === 'kn' ? 'ಆಂಡ್ರಾಯ್ಡ್ ಆಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ (Install Android App)' : 'Install Kisan Sahayak Android App'}
          </h4>
          <p className="text-[11px] text-emerald-200">
            {lang === 'kn'
              ? 'ನಿಮ್ಮ ಮೊಬೈಲ್ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಆಪ್ ರೂಪದಲ್ಲಿ ಬಳಸಿ.'
              : 'Add to Home Screen for quick offline access & instant scheme alerts.'}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={handleInstallClick}
          className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-slate-900 rounded-xl font-extrabold text-xs shadow transition flex items-center space-x-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{lang === 'kn' ? 'ಇನ್‌ಸ್ಟಾಲ್' : 'Install App'}</span>
        </button>
        <button
          onClick={() => setDismissed(true)}
          className="p-1.5 text-emerald-200 hover:text-white transition"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
