import React, { useMemo, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Building2,
  Mail,
  User,
  Users,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  AlertCircle,
  FlaskConical,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { evaluatePasswordLocally } from '../utils/passwordStrength';
import CyberShieldLogo from '../components/CyberShieldLogo';

export default function AuthPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState(initialMode);

  const { login, register, loginAsDemo, isDemoMode } = useAuth();
  const { lang, pick } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const [form, setForm] = useState({
    name: '',
    type: 'NGO',
    email: '',
    contactPerson: '',
    employees: '10',
    password: '',
    confirmPassword: '',
  });
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const pwdCheck = useMemo(() => evaluatePasswordLocally(form.password), [form.password]);

  const switchMode = (next) => {
    setMode(next);
    setError('');
    setSearchParams(next === 'register' ? { mode: 'register' } : {});
  };

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const validate = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      return lang === 'mr' ? 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.' : 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      return lang === 'mr'
        ? 'पासवर्ड किमान ६ अक्षरांचा असावा.'
        : 'Password must be at least 6 characters long.';
    }
    if (mode === 'register') {
      if (form.name.trim().length < 2) {
        return lang === 'mr'
          ? 'कृपया संस्थेचे नाव प्रविष्ट करा.'
          : 'Please enter your organization name.';
      }
      if (form.contactPerson.trim().length < 2) {
        return lang === 'mr'
          ? 'कृपया संपर्क व्यक्तीचे नाव प्रविष्ट करा.'
          : 'Please enter a contact person name.';
      }
      const empCount = Number(form.employees);
      if (!Number.isFinite(empCount) || empCount < 1) {
        return lang === 'mr'
          ? 'कर्मचाऱ्यांची संख्या किमान १ असावी.'
          : 'Number of employees must be at least 1.';
      }
      if (form.password !== form.confirmPassword) {
        return lang === 'mr' ? 'दोन्ही पासवर्ड जुळत नाहीत.' : 'Passwords do not match.';
      }
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      if (mode === 'register') {
        await register(form);
        showToast(
          lang === 'mr'
            ? 'संस्था यशस्वीरीत्या नोंदणीकृत झाली! आता मूल्यांकन सुरू करा.'
            : 'Organization registered! Let’s run your first security check.',
          'success'
        );
        navigate('/assessment');
      } else {
        const loggedUser = await login({ email: form.email, password: form.password });
        showToast(
          lang === 'mr'
            ? `स्वागत आहे, ${loggedUser.name}!`
            : `Welcome back, ${loggedUser.name}!`,
          'success'
        );
        navigate(loggedUser.role === 'admin' ? '/admin' : from);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleQuickDemo = (role) => {
    const demoUser = loginAsDemo(role);
    if (demoUser) {
      showToast(
        role === 'admin'
          ? 'Logged in as Demo Administrator'
          : 'Logged in as Seva Gram Foundation (Demo NGO)',
        'success'
      );
      navigate(role === 'admin' ? '/admin' : '/dashboard');
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-surface py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 lg:grid-cols-12 items-start">
        {/* Left Informational Panel */}
        <div className="lg:col-span-5 rounded-3xl bg-hero-gradient p-7 sm:p-8 text-white shadow-xl">
          <CyberShieldLogo dark />
          <h1 className="mt-6 text-2xl sm:text-3xl font-extrabold leading-tight">
            {mode === 'register'
              ? lang === 'mr'
                ? 'तुमच्या संस्थेचे डिजिटल कवच तयार करा'
                : 'Protect Your Organization in Minutes'
              : lang === 'mr'
                ? 'पुन्हा स्वागत आहे'
                : 'Welcome Back to CyberShield'}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {lang === 'mr'
              ? 'तुमचे मूल्यांकन, डॅशबोर्ड, शिफारसी आणि PDF अहवाल सुरक्षितपणे जतन करण्यासाठी लॉगिन किंवा नोंदणी करा.'
              : 'Sign in to access your security scores, historical progress, personalized checklists, and downloadable PDF reports.'}
          </p>

          <ul className="mt-6 space-y-3 text-xs text-slate-200">
            <li className="flex items-start gap-2.5">
              <ShieldCheck className="h-4 w-4 text-cyanbrand shrink-0 mt-0.5" />
              <span>
                {lang === 'mr'
                  ? 'तुमची सर्व माहिती फक्त तुमच्या संस्थेपुरती मर्यादित ठेवली जाते.'
                  : 'Organization-scoped privacy isolation enforced via Firestore security rules.'}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Lock className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                {lang === 'mr'
                  ? 'पासवर्डची ताकद तुमच्या ब्राउझरमध्ये स्थानिकरीत्या तपासली जाते.'
                  : 'Password strength is checked locally in your browser; raw passwords are never saved to database.'}
              </span>
            </li>
          </ul>

          {/* 1-Click Demo Access for Hackathon Presentation */}
          {isDemoMode && (
            <div className="mt-8 rounded-2xl border border-cyanbrand/30 bg-white/10 p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-cyanbrand uppercase tracking-wide">
                <FlaskConical className="h-4 w-4" />
                {lang === 'mr' ? 'हॅकाथॉन डेमो लॉगिन' : 'Instant Hackathon Demo Access'}
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                {lang === 'mr'
                  ? 'पासवर्डशिवाय थेट डेमो डॅशबोर्ड किंवा अ‍ॅडमिन कन्सोल पहा:'
                  : 'Explore pre-loaded sample NGO & business assessments with one click:'}
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo('org')}
                  className="flex items-center justify-between rounded-xl bg-electric px-3.5 py-2.5 text-xs font-bold text-white hover:bg-electric-light transition-colors"
                >
                  <span>Demo NGO (Seva Gram)</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo('admin')}
                  className="flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <span>Demo Admin Console</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Form Card */}
        <div className="lg:col-span-7 card-surface p-6 sm:p-8">
          {/* Tabs */}
          <div className="grid grid-cols-2 rounded-xl bg-surface p-1 mb-6">
            <button
              type="button"
              onClick={() => switchMode('login')}
              className={`rounded-lg py-2.5 text-sm font-bold transition-all ${
                mode === 'login' ? 'bg-white text-navy shadow-sm' : 'text-slate-500 hover:text-navy'
              }`}
            >
              {lang === 'mr' ? 'लॉगिन' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={() => switchMode('register')}
              className={`rounded-lg py-2.5 text-sm font-bold transition-all ${
                mode === 'register'
                  ? 'bg-white text-navy shadow-sm'
                  : 'text-slate-500 hover:text-navy'
              }`}
            >
              {lang === 'mr' ? 'संस्था नोंदणी' : 'Register Organization'}
            </button>
          </div>

          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'register' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      {lang === 'mr' ? 'संस्थेचे नाव *' : 'Organization Name *'}
                    </label>
                    <div className="relative">
                      <Building2 className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="e.g., Seva Gram Foundation"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      {lang === 'mr' ? 'संस्थेचा प्रकार *' : 'Organization Type *'}
                    </label>
                    <select
                      value={form.type}
                      onChange={(e) => updateField('type', e.target.value)}
                      className="input-field"
                    >
                      <option value="NGO">{lang === 'mr' ? 'एनजीओ (NGO)' : 'NGO'}</option>
                      <option value="Small Business">
                        {lang === 'mr' ? 'लहान व्यवसाय (Small Business)' : 'Small Business'}
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      {lang === 'mr' ? 'संपर्क व्यक्ती *' : 'Contact Person *'}
                    </label>
                    <div className="relative">
                      <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={form.contactPerson}
                        onChange={(e) => updateField('contactPerson', e.target.value)}
                        placeholder="Full name"
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-navy mb-1.5">
                      {lang === 'mr' ? 'कर्मचाऱ्यांची संख्या *' : 'Number of Employees *'}
                    </label>
                    <div className="relative">
                      <Users className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="number"
                        min="1"
                        max="10000"
                        required
                        value={form.employees}
                        onChange={(e) => updateField('employees', e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-bold text-navy mb-1.5">
                {lang === 'mr' ? 'ईमेल पत्ता *' : 'Email Address *'}
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@organization.org"
                  className="input-field pl-10"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy mb-1.5">
                {lang === 'mr' ? 'पासवर्ड *' : 'Password *'}
              </label>
              <div className="relative">
                <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={form.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder={mode === 'register' ? 'Create a strong passphrase' : 'Enter password'}
                  className="input-field pl-10 pr-10"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy"
                  aria-label="Toggle password visibility"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {/* Local-only live strength indicator during registration */}
              {mode === 'register' && form.password && (
                <div className="mt-2">
                  <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                    <span style={{ color: pwdCheck.color }}>
                      {pick(pwdCheck.label)}{' '}
                      <span className="text-slate-400 font-normal">
                        ({lang === 'mr' ? 'ब्राउझरमध्ये तपासले' : 'checked locally'})
                      </span>
                    </span>
                    <span className="text-slate-500">{pwdCheck.percent}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${pwdCheck.percent}%`, backgroundColor: pwdCheck.color }}
                    />
                  </div>
                </div>
              )}
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5">
                  {lang === 'mr' ? 'पासवर्ड पुन्हा लिहा *' : 'Confirm Password *'}
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPwd ? 'text' : 'password'}
                    required
                    value={form.confirmPassword}
                    onChange={(e) => updateField('confirmPassword', e.target.value)}
                    placeholder="Re-enter password"
                    className="input-field pl-10"
                    autoComplete="new-password"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full !py-3 mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {lang === 'mr' ? 'प्रक्रिया सुरू आहे...' : 'Processing...'}
                </>
              ) : mode === 'register' ? (
                lang === 'mr' ? 'खाते तयार करा व पुढे जा' : 'Create Organization Account'
              ) : (
                lang === 'mr' ? 'लॉगिन करा' : 'Sign In Securely'
              )}
            </button>
          </form>

          {isDemoMode && mode === 'login' && (
            <div className="mt-5 rounded-xl bg-surface p-3 text-xs text-slate-600 leading-relaxed">
              <strong className="text-navy">Demo Mode emails:</strong>{' '}
              <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200">
                demo@sevagram.org
              </code>{' '}
              (Org) or{' '}
              <code className="bg-white px-1.5 py-0.5 rounded border border-slate-200">
                admin@cybershield.demo
              </code>{' '}
              (Admin) with any 4+ character demo password.
            </div>
          )}

          <p className="mt-4 text-center text-[11px] text-slate-400">
            {lang === 'mr'
              ? 'कधीही तुमचे बँकिंग किंवा इतर खात्यांचे पासवर्ड येथे वापरू नका.'
              : 'Security tip: Never reuse your email or banking password on any assessment platform.'}
          </p>
        </div>
      </div>
    </div>
  );
}
