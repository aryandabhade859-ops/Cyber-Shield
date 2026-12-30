import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, ShieldCheck, Lock } from 'lucide-react';
import CyberShieldLogo from './CyberShieldLogo';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <CyberShieldLogo dark />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{t('footer.about')}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-orange-500/15 border border-orange-400/30 px-2.5 py-1 text-[11px] font-bold text-orange-300">
                SDG 9
              </span>
              <span className="inline-flex items-center rounded-full bg-sky-500/15 border border-sky-400/30 px-2.5 py-1 text-[11px] font-bold text-sky-300">
                SDG 16
              </span>
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.platform')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/assessment" className="hover:text-cyanbrand transition-colors">
                  {t('nav.assessment')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-cyanbrand transition-colors">
                  {t('nav.dashboard')}
                </Link>
              </li>
              <li>
                <Link to="/recommendations" className="hover:text-cyanbrand transition-colors">
                  {t('nav.recommendations')}
                </Link>
              </li>
              <li>
                <Link to="/awareness" className="hover:text-cyanbrand transition-colors">
                  {t('nav.awareness')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.resources')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/awareness?topic=phishing-attacks" className="hover:text-cyanbrand transition-colors">
                  {lang === 'mr' ? 'फिशिंग सुरक्षा मार्गदर्शक' : 'Phishing Safety Guide'}
                </Link>
              </li>
              <li>
                <Link to="/awareness?topic=mfa-guide" className="hover:text-cyanbrand transition-colors">
                  {lang === 'mr' ? 'MFA / 2FA सेटअप' : 'MFA / 2FA Setup Guide'}
                </Link>
              </li>
              <li>
                <Link to="/awareness?topic=password-safety" className="hover:text-cyanbrand transition-colors">
                  {lang === 'mr' ? 'लोकल पासवर्ड तपासणी' : 'Local Password Checker'}
                </Link>
              </li>
              <li>
                <Link to="/auth?mode=register" className="hover:text-cyanbrand transition-colors">
                  {lang === 'mr' ? 'संस्था नोंदणी' : 'Register Organization'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Helpline */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.contact')}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyanbrand shrink-0" />
                <span>{t('footer.email')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-cyanbrand shrink-0" />
                <span>{t('footer.phone')}</span>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl bg-white/5 border border-white/10 p-3">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed text-slate-300">{t('footer.helpline')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Privacy & Disclaimer bar */}
        <div className="mt-10 rounded-xl bg-white/5 border border-white/10 p-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-2.5 text-xs text-slate-300">
            <Lock className="h-4 w-4 text-cyanbrand shrink-0 mt-0.5" />
            <p>{t('footer.privacyNote')}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {t('footer.rights')}</p>
          <p className="max-w-lg sm:text-right">{t('footer.disclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
