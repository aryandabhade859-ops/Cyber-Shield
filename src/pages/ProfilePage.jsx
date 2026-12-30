import React, { useState } from 'react';
import {
  User,
  Building2,
  Mail,
  Users,
  MapPin,
  ShieldCheck,
  Save,
  RotateCcw,
  LogOut,
  Lock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user, isDemoMode, isAdmin, updateProfile, resetDemoData, logout } = useAuth();
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    type: user?.type || 'NGO',
    contactPerson: user?.contactPerson || '',
    employees: String(user?.employees || 1),
    location: user?.location || '',
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2 || form.contactPerson.trim().length < 2) {
      showToast('Organization name and contact person are required.', 'warning');
      return;
    }
    setSaving(true);
    try {
      await updateProfile(form);
      showToast(
        lang === 'mr' ? 'प्रोफाइल यशस्वीरीत्या अपडेट केले.' : 'Organization profile updated.',
        'success'
      );
    } catch (err) {
      showToast(err.message || 'Could not update profile.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDemo = () => {
    resetDemoData();
    showToast('Demo sample data restored to default state.', 'info');
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
          {lang === 'mr' ? 'संस्थेचे प्रोफाइल' : 'Organization Profile'}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {lang === 'mr'
            ? 'तुमच्या संस्थेची माहिती अद्ययावत ठेवा. ही माहिती तुमच्या PDF अहवालात वापरली जाते.'
            : 'Keep your organization details current—this metadata appears on your downloadable PDF reports.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Account Card */}
        <div className="lg:col-span-4 space-y-4">
          <div className="card-surface p-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-navy text-2xl font-extrabold text-cyanbrand shadow-md">
              {(user?.name || 'O').charAt(0).toUpperCase()}
            </div>
            <h2 className="mt-4 text-lg font-bold text-navy">{user?.name}</h2>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            <div className="mt-3 flex justify-center gap-2">
              <span className="rounded-full bg-electric/10 px-2.5 py-0.5 text-[11px] font-bold text-electric">
                {isAdmin ? 'Admin' : user?.type}
              </span>
              {isDemoMode && (
                <span className="rounded-full bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 text-[11px] font-bold text-cyanbrand-dark">
                  Demo Mode
                </span>
              )}
            </div>
          </div>

          <div className="card-surface p-5 space-y-3">
            <div className="flex items-start gap-2.5 text-xs text-slate-600">
              <Lock className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <p>
                {lang === 'mr'
                  ? 'गोपनीयता: तुमचे खरे पासवर्ड कधीही आमच्या डेटाबेसमध्ये जतन केले जात नाहीत.'
                  : 'Privacy Assurance: CyberShield never stores raw passwords in Firestore or localStorage.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="btn-secondary w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4" />
              {lang === 'mr' ? 'लॉग-आउट करा' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-8 card-surface p-6 sm:p-7">
          <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
            <ShieldCheck className="h-5 w-5 text-electric" />
            <h3 className="text-base font-bold text-navy">
              {lang === 'mr' ? 'संस्थेचा तपशील बदला' : 'Edit Organization Details'}
            </h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Organization Name</label>
                <div className="relative">
                  <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Organization Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="input-field"
                >
                  <option value="NGO">NGO</option>
                  <option value="Small Business">Small Business</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Contact Person</label>
                <div className="relative">
                  <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Number of Employees</label>
                <div className="relative">
                  <Users className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="number"
                    min="1"
                    value={form.employees}
                    onChange={(e) => setForm({ ...form, employees: e.target.value })}
                    className="input-field pl-10"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">Location</label>
                <div className="relative">
                  <MapPin className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="City, State"
                    className="input-field pl-10"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  Email (Read-Only)
                </label>
                <div className="relative">
                  <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    readOnly
                    value={user?.email || ''}
                    className="input-field pl-10 bg-slate-50 text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              {isDemoMode ? (
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-navy"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Demo Sample Data
                </button>
              ) : (
                <span />
              )}

              <button type="submit" disabled={saving} className="btn-primary">
                <Save className="h-4 w-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
