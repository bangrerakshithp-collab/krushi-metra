import React, { useState, useRef, useEffect } from 'react';
import { Bell, CheckCheck, Clock, AlertTriangle, CheckCircle2, Sparkles, X } from 'lucide-react';
import { NotificationItem } from '../types';
import { t } from '../data/translations';

interface NotificationDropdownProps {
  lang: 'en' | 'kn';
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkAsRead: (id: string) => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  lang,
  notifications,
  onMarkAllRead,
  onMarkAsRead
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dict = t[lang];

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 bg-emerald-800 hover:bg-emerald-700 text-amber-200 rounded-xl border border-emerald-600 transition flex items-center justify-center"
        title={dict.notifications}
      >
        <Bell className="w-5 h-5 text-amber-300" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-600 text-white rounded-full text-[10px] font-extrabold flex items-center justify-center shadow animate-bounce">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-fadeIn">
          {/* Header */}
          <div className="bg-emerald-800 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4 text-amber-300" />
              <h4 className="font-bold text-sm">{dict.notifications}</h4>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllRead}
                className="text-[10px] bg-emerald-700 hover:bg-emerald-600 text-amber-200 px-2.5 py-1 rounded-lg font-semibold transition flex items-center space-x-1"
              >
                <CheckCheck className="w-3 h-3" />
                <span>{dict.markAllRead}</span>
              </button>
            )}
          </div>

          {/* List of Notifications */}
          <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-400 text-xs font-medium">
                {dict.noNotifications}
              </div>
            ) : (
              notifications.map((item) => {
                const title = lang === 'kn' ? item.titleKn : item.titleEn;
                const message = lang === 'kn' ? item.messageKn : item.messageEn;

                return (
                  <div
                    key={item.id}
                    onClick={() => onMarkAsRead(item.id)}
                    className={`p-4 transition cursor-pointer hover:bg-slate-50 flex items-start space-x-3 ${
                      !item.read ? 'bg-emerald-50/40' : 'bg-white'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      item.type === 'deadline'
                        ? 'bg-amber-100 text-amber-700'
                        : item.type === 'status'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {item.type === 'deadline' ? (
                        <Clock className="w-4 h-4" />
                      ) : item.type === 'status' ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h5 className="font-bold text-xs text-slate-900">{title}</h5>
                        <span className="text-[10px] text-slate-400">{item.date}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{message}</p>
                    </div>

                    {!item.read && (
                      <span className="w-2 h-2 bg-emerald-600 rounded-full shrink-0 self-center"></span>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
