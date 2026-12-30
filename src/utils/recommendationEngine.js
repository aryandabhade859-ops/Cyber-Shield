import { ASSESSMENT_QUESTIONS } from '../data/questions';
import { getAnswerFactor } from './scoringEngine';

/**
 * Personalized Recommendation Templates keyed by question ID.
 * Supports bilingual English & Marathi, actionable steps, cost indicators,
 * and strict priority levels: critical | high | medium | low.
 */
export const RECOMMENDATION_LIBRARY = {
  pw_strong: {
    priority: 'high',
    effort: { en: 'Easy (1 day)', mr: 'सोपे (१ दिवस)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Adopt strong, 12+ character passphrases',
      mr: '१२+ अक्षरांचे मजबूत पासफ्रेज वापरा',
    },
    summary: {
      en: 'Replace short or predictable passwords with unique 12+ character passphrases mixing letters, numbers, and symbols across staff accounts.',
      mr: 'लहान किंवा सहज ओळखता येणारे पासवर्ड बदलून १२+ अक्षरांचे मजबूत आणि वेगळे पासवर्ड वापरा.',
    },
    steps: {
      en: [
        'Set a minimum password policy of 12 characters for all work accounts.',
        'Encourage 3–4 random words plus numbers/symbols (easy to remember, hard to guess).',
        'Ban common passwords like organization names, birth years, or "admin123".',
      ],
      mr: [
        'सर्व कामाच्या खात्यांसाठी किमान १२ अक्षरांचे पासवर्ड धोरण लागू करा.',
        '३-४ वेगवेगळ्या शब्दांचा, अंकांचा आणि चिन्हांचा पासफ्रेज वापरा.',
        'संस्थेचे नाव, जन्मतारीख किंवा "admin123" सारखे सोपे पासवर्ड टाळा.',
      ],
    },
  },
  pw_reuse: {
    priority: 'critical',
    effort: { en: 'Moderate (2–3 days)', mr: 'मध्यम (२-३ दिवस)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Eliminate password reuse immediately',
      mr: 'पासवर्डचा पुनर्वापर तात्काळ थांबवा',
    },
    summary: {
      en: 'Reusing passwords turns a single data breach into a total compromise of email, banking, social media, and donor systems.',
      mr: 'एकाच पासवर्डचा पुनर्वापर केल्यास एका खात्याचा भंग झाल्यानंतर सर्व खाती धोक्यात येतात.',
    },
    steps: {
      en: [
        'Start with your highest-risk accounts: email, banking, cloud drive, and social media.',
        'Assign a completely unique password to every single account.',
        'Change shared team passwords immediately after any staff or volunteer exit.',
      ],
      mr: [
        'ईमेल, बँकिंग, क्लाउड ड्राईव्ह आणि सोशल मीडियापासून सुरुवात करा.',
        'प्रत्येक खात्याला पूर्णपणे वेगळा पासवर्ड द्या.',
        'कर्मचारी किंवा स्वयंसेवक बाहेर पडताच शेअर केलेले पासवर्ड बदला.',
      ],
    },
  },
  pw_manager: {
    priority: 'medium',
    effort: { en: 'Easy (1 day)', mr: 'सोपे (१ दिवस)' },
    cost: { en: 'Free / Low Cost', mr: 'मोफत / कमी खर्च' },
    title: {
      en: 'Deploy a trusted password manager',
      mr: 'विश्वासार्ह पासवर्ड मॅनेजर वापरा',
    },
    summary: {
      en: 'Use an encrypted password manager so employees do not have to remember dozens of passwords or store them in notebooks/Excel.',
      mr: 'एनक्रिप्टेड पासवर्ड मॅनेजर वापरल्याने पासवर्ड कागदावर किंवा एक्सेलमध्ये लिहावे लागणार नाहीत.',
    },
    steps: {
      en: [
        'Choose an open-source or nonprofit-friendly tool such as Bitwarden or KeePassXC.',
        'Store shared organization credentials in a protected vault with limited member access.',
        'Delete plain-text password lists from WhatsApp chats, notebooks, and desktop files.',
      ],
      mr: [
        'Bitwarden किंवा KeePassXC सारखा सुरक्षित व मोफत पासवर्ड मॅनेजर निवडा.',
        'शेअर केलेले लॉगिन सुरक्षित व्हॉल्टमध्ये मर्यादित प्रवेशासह ठेवा.',
        'व्हॉट्सअ‍ॅप, वह्या किंवा डेस्कटॉपवरील साध्या पासवर्ड याद्या काढून टाका.',
      ],
    },
  },
  sw_os_updates: {
    priority: 'high',
    effort: { en: 'Easy (2 hours)', mr: 'सोपे (२ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Enable automatic operating system security updates',
      mr: 'ऑपरेटिंग सिस्टीमचे ऑटोमॅटिक अपडेट सुरू करा',
    },
    summary: {
      en: 'Outdated computers and phones contain publicly known flaws that ransomware and hackers exploit automatically.',
      mr: 'जुने व अपडेट नसलेले संगणक आणि फोन रॅन्समवेअर हल्ल्यांचे सहज लक्ष्य बनतात.',
    },
    steps: {
      en: [
        'Turn on automatic updates on every Windows, macOS, Linux, Android, and iOS device.',
        'Schedule a monthly 15-minute restart window so pending security patches install.',
        'Plan upgrades for any unsupported OS versions (e.g., Windows 7/8).',
      ],
      mr: [
        'सर्व कॉम्प्युटर व मोबाईलवर ऑटोमॅटिक अपडेट सुरू करा.',
        'दर महिन्याला डिव्हाइस रिस्टार्ट करून सुरक्षा पॅचेस इन्स्टॉल झाल्याची खात्री करा.',
        'जुनी व बंद झालेली सिस्टीम (उदा. Windows 7/8) अपग्रेड करण्याचे नियोजन करा.',
      ],
    },
  },
  sw_antivirus: {
    priority: 'high',
    effort: { en: 'Easy (1 hour)', mr: 'सोपे (१ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Activate and update antivirus protection on all devices',
      mr: 'सर्व उपकरणांवर अँटीव्हायरस संरक्षण सक्रिय करा',
    },
    summary: {
      en: 'Ensure every office laptop and shared PC runs real-time malware protection with updated threat definitions.',
      mr: 'प्रत्येक ऑफिस लॅपटॉप आणि संगणकावर रिअल-टाइम अँटीव्हायरस सुरू असल्याची खात्री करा.',
    },
    steps: {
      en: [
        'Enable built-in Windows Security (Defender) or a reputable commercial antivirus.',
        'Verify real-time scanning and firewall settings are switched ON.',
        'Run a quick weekly automated scan and avoid pirated/cracked software.',
      ],
      mr: [
        'Windows Security (Defender) किंवा विश्वासार्ह अँटीव्हायरस सुरू करा.',
        'रिअल-टाइम स्कॅनिंग आणि फायरवॉल चालू असल्याची खात्री करा.',
        'पायरेटेड किंवा क्रॅक केलेले सॉफ्टवेअर वापरणे पूर्णपणे टाळा.',
      ],
    },
  },
  sw_app_updates: {
    priority: 'medium',
    effort: { en: 'Easy (1 hour)', mr: 'सोपे (१ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Keep browsers, office apps, and plugins updated',
      mr: 'ब्राउझर, ऑफिस अ‍ॅप्स आणि प्लगइन्स अपडेट ठेवा',
    },
    summary: {
      en: 'Unpatched browsers, PDF viewers, and accounting software are frequent entry points for malicious attachments and websites.',
      mr: 'अपडेट नसलेले ब्राउझर आणि PDF अ‍ॅप्स फसव्या लिंक व फाइल्सद्वारे हल्ल्याचे माध्यम ठरतात.',
    },
    steps: {
      en: [
        'Enable automatic browser updates (Chrome, Edge, or Firefox).',
        'Uninstall unused browser extensions and legacy desktop software.',
        'Update accounting, donor CRM, and messaging apps once a month.',
      ],
      mr: [
        'Chrome, Edge किंवा Firefox मध्ये ऑटो-अपडेट सुरू करा.',
        'न वापरणारे ब्राउझर एक्स्टेंशन्स आणि जुने सॉफ्टवेअर काढून टाका.',
        'अकाउंटिंग आणि मेसेजिंग अ‍ॅप्स दर महिन्याला अपडेट करा.',
      ],
    },
  },
  ac_mfa: {
    priority: 'critical',
    effort: { en: 'Easy (2 hours)', mr: 'सोपे (२ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Enable Multi-Factor Authentication (MFA) everywhere',
      mr: 'सर्व महत्त्वाच्या खात्यांवर MFA / 2FA सुरू करा',
    },
    summary: {
      en: 'MFA is the single most affordable, high-impact safeguard against stolen passwords—stopping unauthorized logins even if a password leaks.',
      mr: 'चोरीच्या पासवर्डपासून बचाव करणारा MFA हा सर्वात प्रभावी आणि मोफत सुरक्षा उपाय आहे.',
    },
    steps: {
      en: [
        'Turn on MFA immediately for Google Workspace/Gmail, Microsoft 365, banking, WhatsApp Business, and social media.',
        'Prefer authenticator apps (Google Authenticator, Microsoft Authenticator, Authy) over SMS where possible.',
        'Store one-time recovery backup codes securely offline in case a phone is lost.',
      ],
      mr: [
        'Gmail, Microsoft 365, बँकिंग, WhatsApp Business आणि सोशल मीडियावर तात्काळ MFA सुरू करा.',
        'SMS ऐवजी शक्यतो Authenticator अ‍ॅप वापरा.',
        'बॅकअप रिकव्हरी कोड सुरक्षित ठिकाणी ऑफलाइन जतन करा.',
      ],
    },
  },
  ac_reviews: {
    priority: 'medium',
    effort: { en: 'Easy (Quarterly)', mr: 'सोपे (दर ३ महिन्यांनी)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Schedule quarterly user account & permission reviews',
      mr: 'दर तीन महिन्यांनी खात्यांची व प्रवेशाची तपासणी करा',
    },
    summary: {
      en: 'Regular audits catch lingering admin permissions and forgotten shared logins before they can be misused.',
      mr: 'नियमित तपासणीमुळे जुन्या अ‍ॅडमिन परवानग्या व विसरलेली खाती वेळीच लक्षात येतात.',
    },
    steps: {
      en: [
        'Maintain a simple list of active email, cloud drive, accounting, and social media users.',
        'Check every 3 months who has Admin rights—keep Admin accounts strictly minimal.',
        'Revoke permissions immediately when staff change roles.',
      ],
      mr: [
        'सक्रिय ईमेल, क्लाउड ड्राईव्ह आणि सोशल मीडिया वापरकर्त्यांची साधी यादी ठेवा.',
        'दर ३ महिन्यांनी अ‍ॅडमिन अधिकार तपासा आणि ते मर्यादित ठेवा.',
        'कर्मचाऱ्यांची जबाबदारी बदलल्यास जुने अधिकार तात्काळ रद्द करा.',
      ],
    },
  },
  ac_unused: {
    priority: 'high',
    effort: { en: 'Easy (1 hour)', mr: 'सोपे (१ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Disable unused and former-employee accounts',
      mr: 'अनावश्यक आणि माजी कर्मचाऱ्यांची खाती बंद करा',
    },
    summary: {
      en: 'Dormant accounts belonging to past volunteers, interns, or vendors remain an unmonitored backdoor into your organization.',
      mr: 'माजी स्वयंसेवक, इंटर्न किंवा न वापरणारी खाती संस्थेच्या डेटासाठी मोठा धोका ठरतात.',
    },
    steps: {
      en: [
        'Create a 1-page offboarding checklist for whenever someone leaves your team.',
        'Disable their email, cloud folders, WhatsApp groups, and banking access on the last day.',
        'Delete old test or generic accounts that no longer have an owner.',
      ],
      mr: [
        'कर्मचारी किंवा स्वयंसेवक काम सोडताना वापरण्यासाठी १ पानाची ऑफबोर्डिंग चेकलिस्ट बनवा.',
        'त्यांचा ईमेल, क्लाउड फोल्डर आणि व्हॉट्सअ‍ॅप ग्रुप प्रवेश त्याच दिवशी बंद करा.',
        'जुनी किंवा मालक नसलेली टेस्ट खाती हटवा.',
      ],
    },
  },
  dt_backups: {
    priority: 'critical',
    effort: { en: 'Moderate (1 day)', mr: 'मध्यम (१ दिवस)' },
    cost: { en: 'Free / Low Cost', mr: 'मोफत / कमी खर्च' },
    title: {
      en: 'Establish automated 3-2-1 regular backups',
      mr: '३-२-१ नियमानुसार नियमित ऑटोमॅटिक बॅकअप सुरू करा',
    },
    summary: {
      en: 'Without clean offline or cloud backups, ransomware, theft, or hardware failure can permanently destroy years of NGO records or business accounts.',
      mr: 'बॅकअप नसल्यास रॅन्समवेअर, चोरी किंवा बिघाडामुळे अनेक वर्षांचा महत्त्वाचा डेटा कायमचा नष्ट होऊ शकतो.',
    },
    steps: {
      en: [
        'Follow 3-2-1: Keep 3 copies of vital data, on 2 different media, with 1 copy offline/cloud.',
        'Enable automated weekly backups for donor lists, accounting files, and beneficiary records.',
        'Perform a quick test restore once a quarter to confirm your backup actually works.',
      ],
      mr: [
        '३-२-१ नियम पाळा: ३ प्रती, २ वेगवेगळी माध्यमे, आणि १ प्रत ऑफलाइन किंवा क्लाउडवर ठेवा.',
        'देणगीदार याद्या, अकाउंटिंग व लाभार्थी माहितीचा साप्ताहिक ऑटो-बॅकअप सुरू करा.',
        'दर तीन महिन्यांनी बॅकअप परत उघडून तपासा.',
      ],
    },
  },
  dt_sensitive: {
    priority: 'high',
    effort: { en: 'Moderate (2 days)', mr: 'मध्यम (२ दिवस)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Protect sensitive donor, client, and employee data',
      mr: 'देणगीदार, ग्राहक व कर्मचाऱ्यांच्या संवेदनशील डेटाचे संरक्षण करा',
    },
    summary: {
      en: 'Unprotected ID proofs, phone numbers, and financial records create privacy breaches and legal/reputational damage if leaked.',
      mr: 'असुरक्षित ओळखपत्रे, फोन नंबर आणि आर्थिक माहिती लीक झाल्यास कायदेशीर व प्रतिष्ठेचे नुकसान होते.',
    },
    steps: {
      en: [
        'Turn on full-disk encryption (BitLocker/FileVault) and screen auto-lock (5 min) on all laptops.',
        'Avoid emailing or sending Aadhaar/PAN/bank files in unencrypted group chats.',
        'Collect only the minimum personal information your NGO or business truly needs.',
      ],
      mr: [
        'सर्व लॅपटॉपवर डिस्क एन्क्रिप्शन (BitLocker/FileVault) आणि ५ मिनिटांचा ऑटो-लॉक सुरू करा.',
        'आधार/पॅन/बँक फाइल्स ग्रुप चॅटमध्ये पाठवणे टाळा.',
        'केवळ आवश्यक तेवढीच वैयक्तिक माहिती संकलित करा.',
      ],
    },
  },
  dt_access: {
    priority: 'medium',
    effort: { en: 'Easy (Half day)', mr: 'सोपे (अर्धा दिवस)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Restrict data access using least-privilege permissions',
      mr: 'गरजेपुरताच डेटा प्रवेश (Least Privilege) लागू करा',
    },
    summary: {
      en: 'Not every volunteer or intern needs full access to payroll, donor databases, or private folders.',
      mr: 'प्रत्येक स्वयंसेवक किंवा कर्मचाऱ्याला सर्व गोपनीय फोल्डर्सचा प्रवेश असण्याची गरज नसते.',
    },
    steps: {
      en: [
        'Organize Google Drive/OneDrive folders by team (Finance, Operations, Volunteers).',
        'Replace "Anyone with the link can edit/view" with named-user permissions.',
        'Set sensitive spreadsheets to "View Only" for staff who do not edit them.',
      ],
      mr: [
        'Google Drive / OneDrive मध्ये टीमनुसार स्वतंत्र फोल्डर्स बनवा.',
        '"Anyone with the link" ऐवजी केवळ ठराविक ईमेलना प्रवेश द्या.',
        'संवेदनशील फाइल्स इतरांसाठी "View Only" ठेवा.',
      ],
    },
  },
  aw_phishing: {
    priority: 'high',
    effort: { en: 'Easy (1 hour)', mr: 'सोपे (१ तास)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Train staff to spot phishing emails and WhatsApp scams',
      mr: 'फिशिंग ईमेल व व्हॉट्सअ‍ॅप फसवणूक ओळखण्याचे प्रशिक्षण द्या',
    },
    summary: {
      en: 'Phishing is the #1 attack vector against NGOs and small businesses—often disguised as fake bank alerts, invoices, or grant approvals.',
      mr: 'बनावट बँक अलर्ट, बिले किंवा अनुदानाच्या नावाखाली होणारी फिशिंग फसवणूक ही सर्वात सामान्य समस्या आहे.',
    },
    steps: {
      en: [
        'Teach the 3-second check: inspect sender address, hover over links, and question urgent pressure.',
        'Verify any unexpected payment or bank-detail change by calling a known phone number.',
        'Use the bilingual CyberShield Awareness Center modules in team meetings.',
      ],
      mr: [
        '३-सेकंदांची तपासणी शिकवा: पाठवणाऱ्याचा पत्ता तपासा, लिंक पहा आणि घाईच्या मागण्यांवर संशय घ्या.',
        'पैसा किंवा बँक तपशील बदलण्याची कोणतीही विनंती फोन करून खात्री करा.',
        'टीम मीटिंगमध्ये CyberShield चे मराठी व इंग्रजी जागरूकता धडे वापरा.',
      ],
    },
  },
  aw_reporting: {
    priority: 'low',
    effort: { en: 'Easy (30 min)', mr: 'सोपे (३० मिनिटे)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Create a simple suspicious-email reporting habit',
      mr: 'संशयास्पद ईमेल कळवण्याची सोपी प्रक्रिया तयार करा',
    },
    summary: {
      en: 'A blame-free reporting process lets staff flag suspicious links quickly before anyone else clicks them.',
      mr: 'दोषारोप न करता तक्रार करण्याची सवय लावल्यास इतर कर्मचारी फसव्या लिंकवर क्लिक करण्यापासून वाचतात.',
    },
    steps: {
      en: [
        'Designate one security champion (owner/manager) as the contact for suspicious messages.',
        'Pin the reporting email/number and India cybercrime helpline (1930 / cybercrime.gov.in) in the office.',
        'Thank staff who report suspected scams—even if it turns out to be a false alarm.',
      ],
      mr: [
        'संस्थेतील एका जबाबदार व्यक्तीची सायबर सुरक्षा संपर्क प्रमुख म्हणून निवड करा.',
        'संशयास्पद घटना कळवण्यासाठी राष्ट्रीय सायबर हेल्पलाइन (1930 / cybercrime.gov.in) ऑफिसमध्ये लावा.',
        'संशयास्पद मेसेज कळवणाऱ्या कर्मचाऱ्यांचे कौतुक करा.',
      ],
    },
  },
  aw_training: {
    priority: 'medium',
    effort: { en: 'Easy (Bi-annual)', mr: 'सोपे (दर ६ महिन्यांनी)' },
    cost: { en: 'Free', mr: 'मोफत' },
    title: {
      en: 'Run short bi-annual cybersecurity awareness sessions',
      mr: 'दर ६ महिन्यांनी छोटे सायबर सुरक्षा प्रशिक्षण घ्या',
    },
    summary: {
      en: 'Cyber threats evolve continuously; brief refresher sessions keep safe digital habits fresh for both new and existing staff.',
      mr: 'नवीन सायबर धोके ओळखण्यासाठी जुन्या व नवीन कर्मचाऱ्यांसाठी दर ६ महिन्यांनी उजळणी आवश्यक आहे.',
    },
    steps: {
      en: [
        'Conduct a 30-minute practical briefing during onboarding and every 6 months.',
        'Cover MFA, strong passwords, safe Wi-Fi, backups, and phishing in plain language.',
        'Have each attendee complete one CyberShield Awareness quiz module.',
      ],
      mr: [
        'नवीन जॉइनिंगच्या वेळी आणि दर ६ महिन्यांनी ३० मिनिटांचे सोपे सत्र घ्या.',
        'MFA, पासवर्ड, सुरक्षित वाय-फाय, बॅकअप आणि फिशिंग यावर चर्चा करा.',
        'प्रत्येकाला CyberShield जागरूकता केंद्रातील किमान एक क्विझ पूर्ण करण्यास सांगा.',
      ],
    },
  },
};

export const PRIORITY_META = {
  critical: {
    order: 0,
    label: { en: 'Critical Priority', mr: 'अतितातडीचे प्राधान्य' },
    shortLabel: { en: 'Critical', mr: 'गंभीर' },
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
    dotClass: 'bg-red-500',
    borderClass: 'border-l-red-500',
  },
  high: {
    order: 1,
    label: { en: 'High Priority', mr: 'उच्च प्राधान्य' },
    shortLabel: { en: 'High', mr: 'उच्च' },
    badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
    dotClass: 'bg-orange-500',
    borderClass: 'border-l-orange-500',
  },
  medium: {
    order: 2,
    label: { en: 'Medium Priority', mr: 'मध्यम प्राधान्य' },
    shortLabel: { en: 'Medium', mr: 'मध्यम' },
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    dotClass: 'bg-amber-500',
    borderClass: 'border-l-amber-500',
  },
  low: {
    order: 3,
    label: { en: 'Low Priority', mr: 'कमी प्राधान्य' },
    shortLabel: { en: 'Low', mr: 'कमी' },
    badgeClass: 'bg-sky-50 text-sky-700 border-sky-200',
    dotClass: 'bg-sky-500',
    borderClass: 'border-l-sky-500',
  },
};

/**
 * Generates personalized, prioritized recommendations from assessment answers.
 */
export function generateRecommendations(answers = {}) {
  const recommendations = [];

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    const factor = getAnswerFactor(q, answer);

    if (factor < 1) {
      const template = RECOMMENDATION_LIBRARY[q.id];
      if (!template) return;

      const impactPoints = Math.round((q.weight * (1 - factor)) * 10) / 10;

      // Upgrade priority slightly when answer is definitively risky (factor === 0)
      let priority = template.priority;
      if (factor === 0 && q.id === 'ac_mfa') priority = 'critical';
      if (factor === 0 && q.id === 'dt_backups') priority = 'critical';
      if (factor === 0 && q.id === 'pw_reuse') priority = 'critical';

      recommendations.push({
        id: `rec_${q.id}`,
        questionId: q.id,
        categoryId: q.categoryId,
        answer: answer || 'unanswered',
        isNotSure: answer === 'not_sure',
        priority,
        priorityMeta: PRIORITY_META[priority],
        impactPoints,
        effort: template.effort,
        cost: template.cost,
        title: template.title,
        summary: template.summary,
        steps: template.steps,
      });
    }
  });

  // Sort by priority order, then highest impact points
  recommendations.sort((a, b) => {
    const orderDiff = a.priorityMeta.order - b.priorityMeta.order;
    if (orderDiff !== 0) return orderDiff;
    return b.impactPoints - a.impactPoints;
  });

  return recommendations;
}

export function getRecommendationCounts(recommendations = []) {
  return {
    total: recommendations.length,
    critical: recommendations.filter((r) => r.priority === 'critical').length,
    high: recommendations.filter((r) => r.priority === 'high').length,
    medium: recommendations.filter((r) => r.priority === 'medium').length,
    low: recommendations.filter((r) => r.priority === 'low').length,
    potentialGain: Math.round(recommendations.reduce((s, r) => s + r.impactPoints, 0)),
  };
}
