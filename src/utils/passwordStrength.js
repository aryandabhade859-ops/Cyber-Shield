/**
 * 100% LOCAL BROWSER PASSWORD STRENGTH ANALYZER
 * --------------------------------------------
 * PRIVACY GUARANTEE:
 * This utility runs purely in client memory (zero network requests,
 * zero localStorage persistence, zero Firebase transmission).
 */

const COMMON_PATTERNS = [
  'password',
  '123456',
  '12345678',
  'qwerty',
  'admin',
  'welcome',
  'letmein',
  'india',
  'abc123',
  'pass@123',
  'ngo123',
];

export function evaluatePasswordLocally(password) {
  if (!password) {
    return {
      score: 0,
      percent: 0,
      label: { en: 'Enter a sample password to test', mr: 'तपासण्यासाठी नमुना पासवर्ड लिहा' },
      color: '#94A3B8',
      checks: {
        length12: false,
        upper: false,
        lower: false,
        number: false,
        symbol: false,
        noCommon: true,
      },
      tips: [],
    };
  }

  const lowerVal = password.toLowerCase();
  const checks = {
    length12: password.length >= 12,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
    noCommon: !COMMON_PATTERNS.some((p) => lowerVal.includes(p)),
  };

  let score = 0;
  if (password.length >= 8) score += 1;
  if (checks.length12) score += 1;
  if (password.length >= 16) score += 0.5;
  if (checks.upper && checks.lower) score += 1;
  if (checks.number) score += 0.75;
  if (checks.symbol) score += 0.75;
  if (!checks.noCommon) score = Math.max(0.5, score - 2);
  if (/(.)\1{2,}/.test(password)) score = Math.max(0.5, score - 0.5);

  const clamped = Math.max(0, Math.min(5, score));
  const percent = Math.round((clamped / 5) * 100);

  let label;
  let color;
  if (percent >= 80) {
    label = { en: 'Strong', mr: 'मजबूत' };
    color = '#10B981';
  } else if (percent >= 60) {
    label = { en: 'Good', mr: 'चांगला' };
    color = '#2196F3';
  } else if (percent >= 40) {
    label = { en: 'Fair', mr: 'साधारण' };
    color = '#F59E0B';
  } else {
    label = { en: 'Weak', mr: 'कमकुवत' };
    color = '#EF4444';
  }

  const tips = [];
  if (!checks.length12) {
    tips.push({
      en: 'Use at least 12 characters (or a 4-word passphrase).',
      mr: 'किमान १२ अक्षरे किंवा ४ शब्दांचा पासफ्रेज वापरा.',
    });
  }
  if (!checks.upper || !checks.lower) {
    tips.push({
      en: 'Mix uppercase and lowercase letters.',
      mr: 'मोठी (A-Z) व लहान (a-z) अक्षरे एकत्र वापरा.',
    });
  }
  if (!checks.number) {
    tips.push({
      en: 'Include at least one digit.',
      mr: 'किमान एक अंक (0-9) जोडा.',
    });
  }
  if (!checks.symbol) {
    tips.push({
      en: 'Add a special symbol such as !, #, @, or &.',
      mr: '!, #, @, & सारखे विशेष चिन्ह जोडा.',
    });
  }
  if (!checks.noCommon) {
    tips.push({
      en: 'Avoid common words like "password", "admin", or "123456".',
      mr: '"password", "admin", किंवा "123456" सारखे सामान्य शब्द टाळा.',
    });
  }

  return { score: clamped, percent, label, color, checks, tips };
}
