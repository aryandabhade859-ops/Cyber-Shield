import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Search,
  Globe,
  LogOut,
  User,
  ShieldAlert,
  ChevronDown,
  LayoutDashboard,
  ClipboardCheck,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import CyberShieldLogo from './CyberShieldLogo';
import SearchModal from './SearchModal';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const { lang, toggleLanguage, t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Ctrl+K / Cmd+K shortcut for global search
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleLogout = async () => {
    await logout();
    setProfileOpen(false);
    setMobileOpen(false);
    showToast(lang === 'mr' ? 'तुम्ही यशस्वीरीत्या लॉग-आउट झालात.' : 'Signed out safely.', 'info');
    navigate('/');
  };

  const navItems = [
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard, auth: true },
    { to: '/assessment', label: t('nav.assessment'), icon: ClipboardCheck, auth: false },
    { to: '/recommendations', label: t('nav.recommendations'), icon: Lightbulb, auth: true },
    { to: '/awareness', label: t('nav.awareness'), icon: BookOpen, auth: false },
    ...(isAdmin ? [{ to: '/admin', label: t('nav.admin'), icon: ShieldAlert, auth: true }] : []),
  ];

  const visibleNav = navItems.filter((item) => !item.auth || user);

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
      isActive
        ? 'bg-electric/10 text-electric'
        : 'text-slate-600 hover:bg-slate-100 hover:text-navy'
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/" className="shrink-0 focus:outline-none" onClick={() => setMobileOpen(false)}>
            <CyberShieldLogo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            <NavLink to="/" end className={linkClass}>
              {t('nav.home')}
            </NavLink>
            {visibleNav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-2.5 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-electric/40 hover:text-navy"
              aria-label="Search CyberShield"
              title="Search (Ctrl+K)"
            >
              <Search className="h-4 w-4 text-slate-500" />
              <span className="hidden xl:inline">{t('common.search')}</span>
              <kbd className="hidden xl:inline rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-400 border border-slate-200">
                Ctrl K
              </kbd>
            </button>

            {/* English / Marathi Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-bold text-navy transition-colors hover:border-electric/50 hover:bg-surface"
              title={lang === 'en' ? 'मराठीमध्ये पहा' : 'Switch to English'}
              aria-label="Toggle language between English and Marathi"
            >
              <Globe className="h-3.5 w-3.5 text-electric" />
              <span>{lang === 'en' ? 'मराठी' : 'EN'}</span>
            </button>

            {/* Auth Actions */}
            {user ? (
              <div className="relative hidden sm:block" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((v) => !v)}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white pl-2 pr-2.5 py-1.5 text-sm font-semibold text-navy transition-all hover:border-electric/40"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy text-xs font-bold text-cyanbrand">
                    {(user.name || 'O').charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[120px] truncate hidden md:inline">{user.name}</span>
                  <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl animate-fade-in">
                    <div className="border-b border-slate-100 bg-surface/70 px-4 py-3">
                      <p className="truncate text-sm font-bold text-navy">{user.name}</p>
                      <p className="truncate text-xs text-slate-500">{user.email}</p>
                      <span className="mt-1.5 inline-flex items-center rounded-full bg-electric/10 px-2 py-0.5 text-[10px] font-bold uppercase text-electric">
                        {isAdmin ? 'Administrator' : user.type || 'Organization'}
                      </span>
                    </div>
                    <div className="p-1.5">
                      <Link
                        to="/dashboard"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-navy hover:bg-surface"
                      >
                        <LayoutDashboard className="h-4 w-4 text-electric" />
                        {t('nav.dashboard')}
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-navy hover:bg-surface"
                      >
                        <User className="h-4 w-4 text-electric" />
                        {t('nav.profile')}
                      </Link>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-navy hover:bg-surface"
                        >
                          <ShieldAlert className="h-4 w-4 text-electric" />
                          {t('nav.admin')}
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 mt-1"
                      >
                        <LogOut className="h-4 w-4" />
                        {t('nav.logout')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/auth" className="btn-secondary !py-2 !px-3.5 !text-xs">
                  {t('nav.login')}
                </Link>
                <Link to="/auth?mode=register" className="btn-primary !py-2 !px-3.5 !text-xs">
                  {t('nav.register')}
                </Link>
              </div>
            )}

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-slate-200 p-2 text-navy hover:bg-surface"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg animate-fade-in">
            <div className="flex flex-col gap-1">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={linkClass}
              >
                {t('nav.home')}
              </NavLink>
              {visibleNav.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={linkClass}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </NavLink>
                );
              })}

              <div className="my-2 border-t border-slate-100" />

              {user ? (
                <>
                  <Link
                    to="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-surface"
                  >
                    <User className="h-4 w-4 text-electric" />
                    {user.name} ({t('nav.profile')})
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-1">
                  <Link
                    to="/auth"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary flex-1"
                  >
                    {t('nav.login')}
                  </Link>
                  <Link
                    to="/auth?mode=register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary flex-1"
                  >
                    {t('nav.register')}
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
