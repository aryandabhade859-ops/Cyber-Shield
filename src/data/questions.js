/**
 * CyberShield Assessment Question Bank
 * 5 categories, 15 weighted questions totaling exactly 100 points.
 * Supports English (en) and Marathi (mr).
 * Note: Inverted questions (like password reuse) score `no` as highest security.
 */

export const ASSESSMENT_CATEGORIES = [
  {
    id: 'password',
    key: 'password',
    icon: 'KeyRound',
    weight: 20,
    color: '#2196F3',
    label: {
      en: 'Password Security',
      mr: 'पासवर्ड सुरक्षा',
    },
    shortLabel: {
      en: 'Passwords',
      mr: 'पासवर्ड',
    },
    description: {
      en: 'Evaluate how passwords are created, kept unique, and safely stored across your organization.',
      mr: 'तुमच्या संस्थेत पासवर्ड कसे तयार केले जातात, वेगळे ठेवले जातात आणि सुरक्षितपणे जतन केले जातात ते तपासा.',
    },
  },
  {
    id: 'software',
    key: 'software',
    icon: 'Laptop',
    weight: 20,
    color: '#38BDF8',
    label: {
      en: 'Software Security',
      mr: 'सॉफ्टवेअर सुरक्षा',
    },
    shortLabel: {
      en: 'Software',
      mr: 'सॉफ्टवेअर',
    },
    description: {
      en: 'Check whether operating systems, antivirus tools, and daily apps receive timely security patches.',
      mr: 'ऑपरेटिंग सिस्टीम, अँटीव्हायरस आणि रोजचे अ‍ॅप्स वेळेवर अपडेट केले जातात का ते तपासा.',
    },
  },
  {
    id: 'account',
    key: 'account',
    icon: 'ShieldCheck',
    weight: 22,
    color: '#0EA5E9',
    label: {
      en: 'Account Security',
      mr: 'खाते सुरक्षा',
    },
    shortLabel: {
      en: 'Accounts',
      mr: 'खाती',
    },
    description: {
      en: 'Assess Multi-Factor Authentication (MFA), account reviews, and removal of unused accounts.',
      mr: 'मल्टी-फॅक्टर ऑथेंटिकेशन (MFA), खाते तपासणी आणि अनावश्यक खाती बंद करण्याची पद्धत तपासा.',
    },
  },
  {
    id: 'data',
    key: 'data',
    icon: 'Database',
    weight: 22,
    color: '#1D4ED8',
    label: {
      en: 'Data Security',
      mr: 'डेटा सुरक्षा',
    },
    shortLabel: {
      en: 'Data',
      mr: 'डेटा',
    },
    description: {
      en: 'Measure backup discipline, protection of sensitive records, and role-based data access controls.',
      mr: 'बॅकअपची नियमितता, संवेदनशील माहितीचे संरक्षण आणि डेटा प्रवेशावरील निर्बंध मोजा.',
    },
  },
  {
    id: 'awareness',
    key: 'awareness',
    icon: 'Users',
    weight: 16,
    color: '#06B6D4',
    label: {
      en: 'Employee Awareness',
      mr: 'कर्मचारी जागरूकता',
    },
    shortLabel: {
      en: 'Awareness',
      mr: 'जागरूकता',
    },
    description: {
      en: 'Understand how well staff and volunteers recognize phishing, report threats, and follow safe habits.',
      mr: 'कर्मचारी व स्वयंसेवक फिशिंग ओळखण्यात, संशयास्पद ईमेल कळवण्यात आणि सुरक्षित सवयी पाळण्यात किती तयार आहेत ते तपासा.',
    },
  },
];

export const ASSESSMENT_QUESTIONS = [
  // ---- PASSWORD SECURITY (20 pts) ----
  {
    id: 'pw_strong',
    categoryId: 'password',
    weight: 7,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Does your organization use strong passwords?',
      mr: 'तुमची संस्था मजबूत (strong) पासवर्ड वापरते का?',
    },
    tooltip: {
      en: 'Strong passwords are at least 12 characters long and combine uppercase, lowercase, numbers, and symbols (or long passphrases). Never share actual passwords here.',
      mr: 'मजबूत पासवर्ड किमान १२ अक्षरांचा असून त्यात मोठी व लहान अक्षरे, अंक आणि चिन्हे असतात. येथे कधीही खरा पासवर्ड लिहू नका.',
    },
  },
  {
    id: 'pw_reuse',
    categoryId: 'password',
    weight: 7,
    inverted: true, // YES is risky, NO is secure!
    priorityIfWeak: 'critical',
    question: {
      en: 'Are passwords reused across multiple accounts?',
      mr: 'एकापेक्षा जास्त खात्यांसाठी तोच पासवर्ड पुन्हा वापरला जातो का?',
    },
    tooltip: {
      en: 'Reusing the same password means one leaked account can unlock email, banking, and donor files. Answering "No" indicates stronger protection.',
      mr: 'एकच पासवर्ड अनेक ठिकाणी वापरल्यास एक खाते हॅक झाल्यावर इतर सर्व खाती धोक्यात येतात. "नाही" हे उत्तर अधिक सुरक्षित आहे.',
    },
  },
  {
    id: 'pw_manager',
    categoryId: 'password',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'medium',
    question: {
      en: 'Is a password manager used?',
      mr: 'पासवर्ड मॅनेजर वापरला जातो का?',
    },
    tooltip: {
      en: 'A password manager (like Bitwarden, KeePassXC, or built-in encrypted vaults) safely stores unique passwords so staff do not write them on paper or spreadsheets.',
      mr: 'पासवर्ड मॅनेजर (उदा. Bitwarden, KeePassXC) वेगवेगळे पासवर्ड सुरक्षितपणे साठवतो, त्यामुळे ते कागदावर किंवा स्प्रेडशीटमध्ये लिहावे लागत नाहीत.',
    },
  },

  // ---- SOFTWARE SECURITY (20 pts) ----
  {
    id: 'sw_os_updates',
    categoryId: 'software',
    weight: 8,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Are operating systems updated regularly?',
      mr: 'ऑपरेटिंग सिस्टीम नियमितपणे अपडेट केली जाते का?',
    },
    tooltip: {
      en: 'Enabling automatic updates on Windows, macOS, Linux, Android, and iOS patches known vulnerabilities that ransomware attacks target.',
      mr: 'Windows, macOS, Linux आणि मोबाईलमध्ये ऑटोमॅटिक अपडेट सुरू ठेवल्याने रॅन्समवेअर हल्ल्यांचे धोके कमी होतात.',
    },
  },
  {
    id: 'sw_antivirus',
    categoryId: 'software',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Is antivirus protection installed?',
      mr: 'अँटीव्हायरस संरक्षण स्थापित (install) केलेले आहे का?',
    },
    tooltip: {
      en: 'Active antivirus/endpoint protection (such as Windows Defender or reputable commercial tools) detects and blocks common malware threats.',
      mr: 'सक्रिय अँटीव्हायरस (उदा. Windows Defender) सामान्य मालवेअर आणि धोकादायक फाइल्स शोधून थांबवतो.',
    },
  },
  {
    id: 'sw_app_updates',
    categoryId: 'software',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'medium',
    question: {
      en: 'Are applications updated?',
      mr: 'सर्व अ‍ॅप्लिकेशन्स नियमित अपडेट केले जातात का?',
    },
    tooltip: {
      en: 'Browsers (Chrome, Firefox), PDF readers, office suites, and accounting tools should be kept up to date to fix security bugs.',
      mr: 'ब्राउझर, PDF रीडर, ऑफिस आणि अकाउंटिंग सॉफ्टवेअर अपडेट ठेवल्याने सुरक्षेतील त्रुटी दूर होतात.',
    },
  },

  // ---- ACCOUNT SECURITY (22 pts) ----
  {
    id: 'ac_mfa',
    categoryId: 'account',
    weight: 10,
    inverted: false,
    priorityIfWeak: 'critical',
    question: {
      en: 'Is Multi-Factor Authentication enabled?',
      mr: 'मल्टी-फॅक्टर ऑथेंटिकेशन (MFA / 2FA) सुरू आहे का?',
    },
    tooltip: {
      en: 'MFA requires a second step (like an authenticator app or OTP) beyond a password, stopping most stolen-password takeovers.',
      mr: 'MFA मुळे पासवर्डसोबत दुसरा पुरावा (उदा. Authenticator app किंवा OTP) लागतो, त्यामुळे चोरीच्या पासवर्डचा गैरवापर टळतो.',
    },
  },
  {
    id: 'ac_reviews',
    categoryId: 'account',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'medium',
    question: {
      en: 'Are employee accounts reviewed regularly?',
      mr: 'कर्मचाऱ्यांच्या खात्यांची नियमित तपासणी केली जाते का?',
    },
    tooltip: {
      en: 'Reviewing accounts quarterly ensures every staff member or volunteer still needs the level of access they currently have.',
      mr: 'दर तीन महिन्यांनी खात्यांची तपासणी केल्यास प्रत्येक कर्मचाऱ्याला आवश्यक तेवढाच प्रवेश असल्याची खात्री होते.',
    },
  },
  {
    id: 'ac_unused',
    categoryId: 'account',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Are unnecessary accounts disabled?',
      mr: 'अनावश्यक किंवा जुन्या कर्मचाऱ्यांची खाती बंद केली जातात का?',
    },
    tooltip: {
      en: 'Immediately disabling accounts of former employees, interns, or unused shared logins prevents unauthorized entry later.',
      mr: 'काम सोडलेल्या कर्मचाऱ्यांची, इंटर्न्सची किंवा वापरत नसलेली खाती तात्काळ बंद केल्याने अनधिकृत प्रवेश टळतो.',
    },
  },

  // ---- DATA SECURITY (22 pts) ----
  {
    id: 'dt_backups',
    categoryId: 'data',
    weight: 9,
    inverted: false,
    priorityIfWeak: 'critical',
    question: {
      en: 'Are regular backups maintained?',
      mr: 'डेटाचा नियमित बॅकअप घेतला जातो का?',
    },
    tooltip: {
      en: 'Following the 3-2-1 rule (3 copies, 2 media types, 1 offline/cloud copy) helps recover vital donor, beneficiary, or billing data after ransomware or device failure.',
      mr: '३-२-१ नियमानुसार नियमित बॅकअप (क्लाउड + ऑफलाइन ड्राईव्ह) घेतल्यास रॅन्समवेअर किंवा बिघाडानंतर डेटा परत मिळवता येतो.',
    },
  },
  {
    id: 'dt_sensitive',
    categoryId: 'data',
    weight: 7,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Is sensitive information protected?',
      mr: 'संवेदनशील माहितीचे संरक्षण (उदा. एन्क्रिप्शन / लॉक) केले जाते का?',
    },
    tooltip: {
      en: 'Protect personal IDs, donor lists, financial sheets, and client phone numbers using device encryption, password-protected folders, and secure storage rather than public chats.',
      mr: 'वैयक्तिक कागदपत्रे, देणगीदार यादी आणि आर्थिक माहिती एन्क्रिप्टेड किंवा सुरक्षित फोल्डरमध्ये ठेवा.',
    },
  },
  {
    id: 'dt_access',
    categoryId: 'data',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'medium',
    question: {
      en: 'Is access to organizational data restricted?',
      mr: 'संस्थेच्या डेटावर प्रवेशाचे निर्बंध (need-to-know) आहेत का?',
    },
    tooltip: {
      en: 'Only authorized people should view confidential folders (least privilege). Avoid open "Anyone with the link" sharing permissions.',
      mr: 'फक्त अधिकृत व्यक्तींनाच गोपनीय डेटा पाहण्याची परवानगी असावी. "Anyone with the link" सारखी ओपन शेअरिंग टाळा.',
    },
  },

  // ---- EMPLOYEE AWARENESS (16 pts) ----
  {
    id: 'aw_phishing',
    categoryId: 'awareness',
    weight: 6,
    inverted: false,
    priorityIfWeak: 'high',
    question: {
      en: 'Are employees trained to identify phishing?',
      mr: 'कर्मचाऱ्यांना फिशिंग (फसवे ईमेल/मेसेज) ओळखण्याचे प्रशिक्षण दिले जाते का?',
    },
    tooltip: {
      en: 'Phishing uses fake bank, courier, or grant emails/WhatsApp messages to steal logins or money. Staff should recognize urgent or mismatched links.',
      mr: 'बँक, कुरिअर किंवा अनुदानाच्या नावाखाली येणारे फसवे ईमेल/व्हॉट्सअ‍ॅप मेसेज ओळखणे अत्यंत गरजेचे आहे.',
    },
  },
  {
    id: 'aw_reporting',
    categoryId: 'awareness',
    weight: 5,
    inverted: false,
    priorityIfWeak: 'low',
    question: {
      en: 'Do employees know how to report suspicious emails?',
      mr: 'संशयास्पद ईमेल किंवा मेसेज कोठे आणि कसा कळवायचा हे कर्मचाऱ्यांना माहीत आहे का?',
    },
    tooltip: {
      en: 'A simple escalation habit—knowing who to call or email before clicking a suspicious link—prevents one mistake from spreading.',
      mr: 'संशयास्पद लिंकवर क्लिक करण्याआधी कोणाला कळवायचे याची स्पष्ट प्रक्रिया असल्यास मोठा धोका टळतो.',
    },
  },
  {
    id: 'aw_training',
    categoryId: 'awareness',
    weight: 5,
    inverted: false,
    priorityIfWeak: 'medium',
    question: {
      en: 'Is cybersecurity awareness training conducted?',
      mr: 'संस्थेत सायबर सुरक्षा जागरूकता प्रशिक्षण आयोजित केले जाते का?',
    },
    tooltip: {
      en: 'Even a short 30-minute awareness session every 6 months dramatically lowers human-error incidents in NGOs and small businesses.',
      mr: 'दर ६ महिन्यांनी केवळ ३० मिनिटांचे प्रशिक्षण घेतल्यासही मानवी चुकांमुळे होणारे सायबर धोके लक्षणीयरीत्या कमी होतात.',
    },
  },
];

export const TOTAL_POSSIBLE_WEIGHT = ASSESSMENT_QUESTIONS.reduce((sum, q) => sum + q.weight, 0);
