import { calculateAssessmentScore } from '../utils/scoringEngine';

/**
 * Sample Demonstration Data for Hackathon Presentation.
 * Strictly local & clearly labeled as Demo Mode when Firebase is not configured.
 * Contains zero real passwords or sensitive personal information.
 */

export const DEMO_ACCOUNTS = {
  org: {
    email: 'demo@sevagram.org',
    demoNote: 'Seva Gram Foundation (NGO — Sample Org)',
  },
  admin: {
    email: 'admin@cybershield.demo',
    demoNote: 'CyberShield Administrator Console',
  },
};

export const INITIAL_DEMO_ORGS = [
  {
    id: 'org_sevagram',
    name: 'Seva Gram Foundation',
    type: 'NGO',
    email: 'demo@sevagram.org',
    contactPerson: 'Aarav Kulkarni',
    employees: 24,
    role: 'org',
    location: 'Pune, Maharashtra',
    createdAt: '2026-08-14T10:00:00.000Z',
  },
  {
    id: 'org_sahyadri',
    name: 'Sahyadri Health Trust',
    type: 'NGO',
    email: 'info@sahyadrihealth.demo',
    contactPerson: 'Dr. Meera Deshmukh',
    employees: 42,
    role: 'org',
    location: 'Nashik, Maharashtra',
    createdAt: '2026-09-02T11:30:00.000Z',
  },
  {
    id: 'org_kisanmart',
    name: 'KisanMart Local Store',
    type: 'Small Business',
    email: 'owner@kisanmart.demo',
    contactPerson: 'Rohan Patil',
    employees: 12,
    role: 'org',
    location: 'Kolhapur, Maharashtra',
    createdAt: '2026-09-19T09:15:00.000Z',
  },
  {
    id: 'org_vidyadeep',
    name: 'VidyaDeep Learning Hub',
    type: 'NGO',
    email: 'hello@vidyadeep.demo',
    contactPerson: 'Priya Joshi',
    employees: 18,
    role: 'org',
    location: 'Nagpur, Maharashtra',
    createdAt: '2026-10-05T14:20:00.000Z',
  },
  {
    id: 'org_greenleaf',
    name: 'GreenLeaf Organic Café',
    type: 'Small Business',
    email: 'contact@greenleaf.demo',
    contactPerson: 'Sneha Nair',
    employees: 9,
    role: 'org',
    location: 'Mumbai, Maharashtra',
    createdAt: '2026-10-21T08:45:00.000Z',
  },
  {
    id: 'org_hopebridge',
    name: 'HopeBridge Relief NGO',
    type: 'NGO',
    email: 'team@hopebridge.demo',
    contactPerson: 'Vikram Shinde',
    employees: 31,
    role: 'org',
    location: 'Aurangabad, Maharashtra',
    createdAt: '2026-11-08T12:10:00.000Z',
  },
  {
    id: 'org_metroprint',
    name: 'Metro Print & Design',
    type: 'Small Business',
    email: 'desk@metroprint.demo',
    contactPerson: 'Siddharth Rao',
    employees: 7,
    role: 'org',
    location: 'Thane, Maharashtra',
    createdAt: '2026-11-18T16:00:00.000Z',
  },
  {
    id: 'admin_cybershield',
    name: 'CyberShield Admin Team',
    type: 'NGO',
    email: 'admin@cybershield.demo',
    contactPerson: 'Shlok Bodke',
    employees: 5,
    role: 'admin',
    location: 'Pune, Maharashtra',
    createdAt: '2026-08-01T08:00:00.000Z',
  },
];

function buildSeedAssessment(id, orgId, orgName, orgType, dateIso, answers, completedChecklist = []) {
  const result = calculateAssessmentScore(answers);
  return {
    id,
    orgId,
    orgName,
    orgType,
    date: dateIso,
    answers,
    overallScore: result.overallScore,
    riskLevel: result.riskLevel,
    riskKey: result.riskKey,
    categoryScores: result.categoryScores.map((c) => ({
      id: c.id,
      score: c.score,
      label: c.label,
      shortLabel: c.shortLabel,
      color: c.color,
    })),
    weaknessCount: result.weaknesses.length,
    completedChecklist,
    mode: 'demo',
  };
}

export const INITIAL_DEMO_ASSESSMENTS = [
  // Seva Gram Foundation — clear improvement journey for the demo dashboard charts!
  buildSeedAssessment(
    'asmt_seva_1',
    'org_sevagram',
    'Seva Gram Foundation',
    'NGO',
    '2026-09-10T10:30:00.000Z',
    {
      pw_strong: 'no',
      pw_reuse: 'yes',
      pw_manager: 'no',
      sw_os_updates: 'not_sure',
      sw_antivirus: 'yes',
      sw_app_updates: 'no',
      ac_mfa: 'no',
      ac_reviews: 'no',
      ac_unused: 'not_sure',
      dt_backups: 'no',
      dt_sensitive: 'not_sure',
      dt_access: 'no',
      aw_phishing: 'no',
      aw_reporting: 'no',
      aw_training: 'no',
    },
    []
  ),
  buildSeedAssessment(
    'asmt_seva_2',
    'org_sevagram',
    'Seva Gram Foundation',
    'NGO',
    '2026-10-28T15:15:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'not_sure',
      pw_manager: 'no',
      sw_os_updates: 'yes',
      sw_antivirus: 'yes',
      sw_app_updates: 'not_sure',
      ac_mfa: 'not_sure',
      ac_reviews: 'no',
      ac_unused: 'yes',
      dt_backups: 'not_sure',
      dt_sensitive: 'yes',
      dt_access: 'no',
      aw_phishing: 'not_sure',
      aw_reporting: 'yes',
      aw_training: 'no',
    },
    ['rec_sw_os_updates', 'rec_ac_unused']
  ),
  buildSeedAssessment(
    'asmt_seva_3',
    'org_sevagram',
    'Seva Gram Foundation',
    'NGO',
    '2026-12-18T11:45:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'no',
      pw_manager: 'not_sure',
      sw_os_updates: 'yes',
      sw_antivirus: 'yes',
      sw_app_updates: 'yes',
      ac_mfa: 'yes',
      ac_reviews: 'not_sure',
      ac_unused: 'yes',
      dt_backups: 'not_sure',
      dt_sensitive: 'yes',
      dt_access: 'yes',
      aw_phishing: 'not_sure',
      aw_reporting: 'yes',
      aw_training: 'no',
    },
    ['rec_pw_manager']
  ),

  // Sahyadri Health Trust — Good Security
  buildSeedAssessment(
    'asmt_sahyadri_1',
    'org_sahyadri',
    'Sahyadri Health Trust',
    'NGO',
    '2026-12-10T09:00:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'no',
      pw_manager: 'yes',
      sw_os_updates: 'yes',
      sw_antivirus: 'yes',
      sw_app_updates: 'yes',
      ac_mfa: 'yes',
      ac_reviews: 'yes',
      ac_unused: 'yes',
      dt_backups: 'yes',
      dt_sensitive: 'yes',
      dt_access: 'not_sure',
      aw_phishing: 'yes',
      aw_reporting: 'yes',
      aw_training: 'not_sure',
    }
  ),

  // KisanMart Local Store — High Risk
  buildSeedAssessment(
    'asmt_kisan_1',
    'org_kisanmart',
    'KisanMart Local Store',
    'Small Business',
    '2026-12-04T14:20:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'yes',
      pw_manager: 'no',
      sw_os_updates: 'not_sure',
      sw_antivirus: 'yes',
      sw_app_updates: 'no',
      ac_mfa: 'no',
      ac_reviews: 'no',
      ac_unused: 'not_sure',
      dt_backups: 'yes',
      dt_sensitive: 'not_sure',
      dt_access: 'yes',
      aw_phishing: 'no',
      aw_reporting: 'not_sure',
      aw_training: 'no',
    }
  ),

  // VidyaDeep Learning Hub — Moderate Risk
  buildSeedAssessment(
    'asmt_vidya_1',
    'org_vidyadeep',
    'VidyaDeep Learning Hub',
    'NGO',
    '2026-11-29T16:40:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'no',
      pw_manager: 'no',
      sw_os_updates: 'yes',
      sw_antivirus: 'yes',
      sw_app_updates: 'not_sure',
      ac_mfa: 'yes',
      ac_reviews: 'no',
      ac_unused: 'not_sure',
      dt_backups: 'not_sure',
      dt_sensitive: 'yes',
      dt_access: 'not_sure',
      aw_phishing: 'yes',
      aw_reporting: 'not_sure',
      aw_training: 'no',
    }
  ),

  // GreenLeaf Organic Café — Critical Risk
  buildSeedAssessment(
    'asmt_green_1',
    'org_greenleaf',
    'GreenLeaf Organic Café',
    'Small Business',
    '2026-12-12T13:10:00.000Z',
    {
      pw_strong: 'no',
      pw_reuse: 'yes',
      pw_manager: 'no',
      sw_os_updates: 'no',
      sw_antivirus: 'not_sure',
      sw_app_updates: 'no',
      ac_mfa: 'no',
      ac_reviews: 'no',
      ac_unused: 'no',
      dt_backups: 'no',
      dt_sensitive: 'not_sure',
      dt_access: 'no',
      aw_phishing: 'no',
      aw_reporting: 'no',
      aw_training: 'no',
    }
  ),

  // HopeBridge Relief NGO — Good Security
  buildSeedAssessment(
    'asmt_hope_1',
    'org_hopebridge',
    'HopeBridge Relief NGO',
    'NGO',
    '2026-12-15T10:05:00.000Z',
    {
      pw_strong: 'yes',
      pw_reuse: 'no',
      pw_manager: 'yes',
      sw_os_updates: 'yes',
      sw_antivirus: 'yes',
      sw_app_updates: 'not_sure',
      ac_mfa: 'yes',
      ac_reviews: 'not_sure',
      ac_unused: 'yes',
      dt_backups: 'yes',
      dt_sensitive: 'yes',
      dt_access: 'yes',
      aw_phishing: 'yes',
      aw_reporting: 'yes',
      aw_training: 'yes',
    }
  ),

  // Metro Print & Design — Critical Risk
  buildSeedAssessment(
    'asmt_metro_1',
    'org_metroprint',
    'Metro Print & Design',
    'Small Business',
    '2026-12-20T17:30:00.000Z',
    {
      pw_strong: 'not_sure',
      pw_reuse: 'yes',
      pw_manager: 'no',
      sw_os_updates: 'no',
      sw_antivirus: 'no',
      sw_app_updates: 'not_sure',
      ac_mfa: 'no',
      ac_reviews: 'no',
      ac_unused: 'not_sure',
      dt_backups: 'no',
      dt_sensitive: 'no',
      dt_access: 'not_sure',
      aw_phishing: 'no',
      aw_reporting: 'no',
      aw_training: 'no',
    }
  ),
];
