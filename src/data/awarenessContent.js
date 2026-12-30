/**
 * CyberShield Bilingual Cyber Awareness Center
 * Contains all 8 required educational modules in simple English & Marathi,
 * complete with real-world NGO/SMB examples, checklists, and interactive quizzes.
 */

export const AWARENESS_MODULES = [
  {
    id: 'what-is-cybersecurity',
    icon: 'Shield',
    accent: '#2196F3',
    readTime: '3 min',
    level: { en: 'Beginner', mr: 'प्राथमिक' },
    tag: { en: 'Fundamentals', mr: 'मूलभूत' },
    title: {
      en: 'What is Cybersecurity?',
      mr: 'सायबर सुरक्षा म्हणजे काय?',
    },
    summary: {
      en: 'Learn why NGOs and small local businesses need everyday digital safety just like locking their office doors.',
      mr: 'ऑफिसला कुलूप लावण्याप्रमाणेच एनजीओ आणि लहान व्यवसायांना दैनंदिन डिजिटल सुरक्षा का गरजेची आहे ते शिका.',
    },
    explanation: {
      en: 'Cybersecurity is the practice of protecting your computers, phones, email accounts, donor records, and customer information from theft, scams, or accidental loss. Just as you lock your office at night, digital hygiene keeps unauthorized people out of your online systems.',
      mr: 'सायबर सुरक्षा म्हणजे आपले संगणक, मोबाईल, ईमेल खाती, देणगीदार नोंदी आणि ग्राहकांची माहिती चोरी, फसवणूक किंवा अपघाती नुकसानापासून वाचवणे. ज्याप्रमाणे आपण रात्री ऑफिसला कुलूप लावतो, त्याचप्रमाणे सायबर सुरक्षा आपल्या ऑनलाइन प्रणालीचे रक्षण करते.',
    },
    realWorldExample: {
      en: 'A small community clinic in Pune kept patient registers on a shared office PC without a lock screen or backups. When ransomware infected it, appointment schedules disappeared for two weeks.',
      mr: 'पुण्यातील एका छोट्या क्लिनिकने रुग्णांच्या नोंदी पासवर्ड लॉक आणि बॅकअपशिवाय ऑफिसच्या संगणकावर ठेवल्या होत्या. रॅन्समवेअर आल्यानंतर दोन आठवडे सर्व कामकाज थांबले.',
    },
    takeaways: {
      en: [
        'Small organizations are targeted often because attackers assume basic defenses are missing.',
        'Simple habits—MFA, updates, backups, and awareness—prevent most common incidents.',
        'Security is everyone’s job, not just the person who manages the computer.',
      ],
      mr: [
        'मूलभूत सुरक्षा कमकुवत असते या विचाराने हॅकर्स अनेकदा लहान संस्थांना लक्ष्य करतात.',
        'MFA, अपडेट्स, बॅकअप आणि जागरूकता या सोप्या सवयी बहुतेक सामान्य धोके टाळतात.',
        'सुरक्षा ही फक्त संगणक सांभाळणाऱ्याची नव्हे तर संपूर्ण टीमची जबाबदारी आहे.',
      ],
    },
    checklist: {
      en: [
        'Set a screen lock (PIN/password) on every work phone and laptop.',
        'Assign one person as the basic Cyber Safety Coordinator.',
        'Bookmark the national cybercrime helpline: 1930 / cybercrime.gov.in.',
      ],
      mr: [
        'प्रत्येक कामाच्या फोन आणि लॅपटॉपवर स्क्रीन लॉक (PIN/पासवर्ड) ठेवा.',
        'टीममधील एका सदस्याची सायबर सुरक्षा समन्वयक म्हणून निवड करा.',
        'राष्ट्रीय सायबर हेल्पलाइन लक्षात ठेवा: १९३० / cybercrime.gov.in.',
      ],
    },
    quiz: {
      question: {
        en: 'Why do cybercriminals often target NGOs and small local businesses?',
        mr: 'सायबर गुन्हेगार अनेकदा एनजीओ आणि लहान व्यवसायांना लक्ष्य का करतात?',
      },
      options: {
        en: [
          'They have stronger security than banks',
          'They often lack dedicated security teams and basic safeguards',
          'They never use email or smartphones',
        ],
        mr: [
          'त्यांची सुरक्षा बँकांपेक्षा मजबूत असते',
          'त्यांच्याकडे स्वतंत्र सुरक्षा टीम आणि मूलभूत उपाय नसतात',
          'ते कधीही ईमेल किंवा स्मार्टफोन वापरत नाहीत',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Correct! Automated attacks look for easy gaps like reused passwords, missing MFA, or outdated computers.',
        mr: 'बरोबर! ऑटोमॅटिक हल्ले नेहमी कमकुवत पासवर्ड, MFA चा अभाव किंवा जुन्या सिस्टीमसारख्या त्रुटी शोधतात.',
      },
    },
  },
  {
    id: 'password-safety',
    icon: 'KeyRound',
    accent: '#0EA5E9',
    readTime: '4 min',
    level: { en: 'Essential', mr: 'आवश्यक' },
    tag: { en: 'Passwords', mr: 'पासवर्ड' },
    title: {
      en: 'Password Safety',
      mr: 'पासवर्ड सुरक्षा',
    },
    summary: {
      en: 'Build uncrackable passphrases, stop reusing passwords across apps, and organize logins with a password manager.',
      mr: 'मजबूत पासफ्रेज तयार करा, पासवर्डचा पुनर्वापर थांबवा आणि पासवर्ड मॅनेजरचा सुरक्षित वापर करा.',
    },
    explanation: {
      en: 'A weak or reused password is like using the same cheap key for your home, office, and bank locker. Use long passphrases (12+ characters), never share passwords in open WhatsApp groups, and rely on a trusted password manager to keep every account unique.',
      mr: 'कमकुवत किंवा तोच पासवर्ड पुन्हा वापरणे म्हणजे घर, ऑफिस आणि बँक लॉकरसाठी एकच साधी चावी वापरण्यासारखे आहे. १२+ अक्षरांचा लांब पासफ्रेज वापरा आणि व्हॉट्सअ‍ॅप ग्रुपवर पासवर्ड शेअर करू नका.',
    },
    realWorldExample: {
      en: 'A local stationery shop reused its Facebook page password for its business Gmail. When an old vendor app leaked, attackers hijacked both accounts within minutes.',
      mr: 'एका स्थानिक दुकानाने फेसबुक पेजचाच पासवर्ड व्यवसायाच्या Gmail साठी वापरला होता. जुने अ‍ॅप लीक होताच हॅकर्सनी दोन्ही खाती काही मिनिटांत ताब्यात घेतली.',
    },
    takeaways: {
      en: [
        'Length beats complexity: "Mango!River#Clock42" is stronger and easier to recall than "P@ss1".',
        'Every important account needs a completely unique password.',
        'Never store passwords in sticky notes, plain Excel files, or chat messages.',
      ],
      mr: [
        'लांब पासवर्ड अधिक मजबूत असतो: उदाहरणार्थ ३-४ वेगळे शब्द + अंक + चिन्हे.',
        'प्रत्येक महत्त्वाच्या खात्यासाठी पूर्णपणे वेगळा पासवर्ड वापरा.',
        'पासवर्ड स्टिकी नोट्स, साध्या एक्सेल फाइल किंवा चॅटमध्ये ठेवू नका.',
      ],
    },
    checklist: {
      en: [
        'Change any password shared with former volunteers or employees.',
        'Try our local browser Password Strength Checker below (never shares data!).',
        'Evaluate free password managers like Bitwarden or KeePassXC.',
      ],
      mr: [
        'जुन्या स्वयंसेवक किंवा कर्मचाऱ्यांकडे असलेले पासवर्ड बदला.',
        'खालील लोकल पासवर्ड स्ट्रेंथ चेकर वापरून नमुना पासवर्डची ताकद तपासा.',
        'Bitwarden किंवा KeePassXC सारखा मोफत पासवर्ड मॅनेजर वापरून पहा.',
      ],
    },
    quiz: {
      question: {
        en: 'Which password habit is safest for a small organization?',
        mr: 'लहान संस्थेसाठी कोणती पासवर्ड सवय सर्वात सुरक्षित आहे?',
      },
      options: {
        en: [
          'Using one strong password for every account',
          'Writing all passwords on a whiteboard near the reception desk',
          'Unique 12+ character passphrases stored in a password manager',
        ],
        mr: [
          'सर्व खात्यांसाठी एकच मजबूत पासवर्ड वापरणे',
          'सर्व पासवर्ड रिसेप्शनजवळील बोर्डवर लिहून ठेवणे',
          'प्रत्येक खात्यासाठी वेगळा १२+ अक्षरांचा पासवर्ड मॅनेजरमध्ये ठेवणे',
        ],
      },
      correctIndex: 2,
      explanation: {
        en: 'Correct! Unique passphrases prevent one leak from compromising all your accounts.',
        mr: 'बरोबर! वेगवेगळे पासफ्रेज वापरल्याने एक खाते लीक झाल्यास इतर खाती सुरक्षित राहतात.',
      },
    },
  },
  {
    id: 'phishing-attacks',
    icon: 'Fish',
    accent: '#F97316',
    readTime: '4 min',
    level: { en: 'Essential', mr: 'आवश्यक' },
    tag: { en: 'Scams', mr: 'फसवणूक' },
    title: {
      en: 'Phishing Attacks',
      mr: 'फिशिंग हल्ले (Phishing)',
    },
    summary: {
      en: 'Spot fake emails, SMS texts, and WhatsApp links impersonating banks, couriers, donors, or government portals.',
      mr: 'बँक, कुरिअर, देणगीदार किंवा सरकारी पोर्टलच्या नावाखाली येणारे बनावट ईमेल, SMS आणि व्हॉट्सअ‍ॅप लिंक ओळखा.',
    },
    explanation: {
      en: 'Phishing tricks people into revealing passwords, OTPs, or transferring money by pretending to be someone trustworthy. Attackers create panic with urgent messages like "Account will be suspended in 2 hours!" or "Urgent grant verification needed."',
      mr: 'फिशिंगमध्ये विश्वासार्ह संस्थेच्या नावाखाली खोटे संदेश पाठवून पासवर्ड, OTP किंवा पैसे उकळले जातात. "तुमचे खाते २ तासांत बंद होईल!" अशी घाई निर्माण करून लोकांना फसवले जाते.',
    },
    realWorldExample: {
      en: 'An NGO accountant received a spoofed email claiming to be from their director requesting an urgent ₹45,000 vendor transfer. Calling the director directly exposed the scam before money left the bank.',
      mr: 'एका एनजीओच्या अकाउंटंटला संचालकांच्या नावाने ₹४५,००० तात्काळ पाठवण्याचा बनावट ईमेल आला. पैसे पाठवण्यापूर्वी फोन करून खात्री केल्यामुळे मोठा आर्थिक तोटा टळला.',
    },
    takeaways: {
      en: [
        'Check the actual sender email address—not just the display name.',
        'Never click suspicious links or open unexpected ZIP/PDF attachments.',
        'Always verify urgent payment requests via a known phone number.',
      ],
      mr: [
        'केवळ दाखवलेले नाव न पाहता खरा ईमेल पत्ता काळजीपूर्वक तपासा.',
        'संशयास्पद लिंकवर क्लिक करू नका किंवा अनोळखी फाइल्स उघडू नका.',
        'पैशांच्या कोणत्याही घाईच्या विनंतीची फोन करून खात्री करा.',
      ],
    },
    checklist: {
      en: [
        'Hover over links to inspect the real web address before clicking.',
        'Watch for spelling mistakes, odd grammar, and extreme urgency.',
        'Never share OTPs or UPI PINs with anyone claiming to be bank support.',
      ],
      mr: [
        'लिंकवर क्लिक करण्यापूर्वी खरी वेबसाइट URL तपासा.',
        'स्पेलिंगमधील चुका आणि अनावश्यक घाई करणाऱ्या मेसेजपासून सावध रहा.',
        'बँक अधिकारी म्हणून फोन करणाऱ्या कोणालाही OTP किंवा UPI PIN देऊ नका.',
      ],
    },
    quiz: {
      question: {
        en: 'You receive an urgent email asking you to log in via a link to keep your bank account active. What should you do first?',
        mr: 'तुमचे बँक खाते चालू ठेवण्यासाठी एका लिंकवरून लॉगिन करण्याचा तातडीचा ईमेल आला तर तुम्ही प्रथम काय कराल?',
      },
      options: {
        en: [
          'Click the link immediately to avoid suspension',
          'Ignore the link and check directly through the official bank app or website',
          'Forward your password to confirm identity',
        ],
        mr: [
          'खाते बंद होऊ नये म्हणून लगेच लिंकवर क्लिक कराल',
          'लिंककडे दुर्लक्ष करून अधिकृत बँक अ‍ॅप किंवा वेबसाइटवर जाऊन तपासाल',
          'ओळख पटवण्यासाठी पासवर्ड ईमेल कराल',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Spot on! Always navigate independently using the official app or typed URL.',
        mr: 'अगदी बरोबर! नेहमी अधिकृत अ‍ॅप किंवा स्वतः टाईप केलेल्या वेबसाइटवरूनच खात्री करा.',
      },
    },
  },
  {
    id: 'malware-awareness',
    icon: 'Bug',
    accent: '#EF4444',
    readTime: '3 min',
    level: { en: 'Beginner', mr: 'प्राथमिक' },
    tag: { en: 'Devices', mr: 'उपकरणे' },
    title: {
      en: 'Malware Awareness',
      mr: 'मालवेअर जागरूकता',
    },
    summary: {
      en: 'Understand viruses, spyware, and ransomware—and how simple updates and safe downloads keep devices clean.',
      mr: 'व्हायरस, स्पायवेअर आणि रॅन्समवेअर म्हणजे काय ते समजून घ्या आणि उपकरणे कशी सुरक्षित ठेवावीत ते शिका.',
    },
    explanation: {
      en: 'Malware (malicious software) enters computers and phones through fake attachments, pirated software, infected USB drives, or unsafe websites. Ransomware is especially harmful because it locks all your files and demands money to unlock them.',
      mr: 'मालवेअर (धोकादायक सॉफ्टवेअर) खोट्या अटॅचमेंट्स, पायरेटेड सॉफ्टवेअर, व्हायरसयुक्त पेन ड्राईव्ह किंवा असुरक्षित वेबसाइटद्वारे उपकरणांत शिरते. रॅन्समवेअर तुमच्या सर्व फाइल्स लॉक करून खंडणी मागते.',
    },
    realWorldExample: {
      en: 'Downloading a "free cracked" PDF editor infected a small printing business PC with spyware, slowing down systems and stealing saved browser logins.',
      mr: '"मोफत क्रॅक केलेले" PDF सॉफ्टवेअर डाउनलोड केल्यामुळे एका प्रिंटिंग दुकानाच्या संगणकात स्पायवेअर आले आणि ब्राउझरमधील पासवर्ड चोरीला गेले.',
    },
    takeaways: {
      en: [
        'Download software and mobile apps only from official stores or vendor websites.',
        'Keep antivirus (such as Windows Security) and operating systems updated.',
        'Scan unknown USB flash drives before opening files.',
      ],
      mr: [
        'सॉफ्टवेअर व मोबाईल अ‍ॅप्स फक्त अधिकृत स्टोअर किंवा वेबसाइटवरूनच डाउनलोड करा.',
        'अँटीव्हायरस आणि ऑपरेटिंग सिस्टीम नेहमी अपडेट ठेवा.',
        'अनोळखी पेन ड्राईव्ह वापरण्यापूर्वी स्कॅन करा.',
      ],
    },
    checklist: {
      en: [
        'Remove pirated or unlicensed software from office computers.',
        'Confirm automatic OS updates and antivirus real-time protection are ON.',
        'Maintain an offline backup copy in case of ransomware.',
      ],
      mr: [
        'ऑफिसच्या संगणकावरून पायरेटेड सॉफ्टवेअर काढून टाका.',
        'ऑटोमॅटिक अपडेट आणि अँटीव्हायरस चालू असल्याची खात्री करा.',
        'रॅन्समवेअरपासून बचावासाठी ऑफलाइन बॅकअप ठेवा.',
      ],
    },
    quiz: {
      question: {
        en: 'What is the most reliable defense against losing all files to ransomware?',
        mr: 'रॅन्समवेअरमुळे फाइल्स गमावण्यापासून बचाव करणारा सर्वात विश्वासार्ह उपाय कोणता?',
      },
      options: {
        en: [
          'Downloading free cracked antivirus software',
          'Keeping regular, tested offline/cloud backups',
          'Turning off your monitor when leaving',
        ],
        mr: [
          'मोफत क्रॅक केलेला अँटीव्हायरस डाउनलोड करणे',
          'नियमित आणि तपासलेले ऑफलाइन/क्लाउड बॅकअप ठेवणे',
          'काम संपल्यावर फक्त मॉनिटर बंद करणे',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Exactly! Clean backups allow you to restore data safely without paying attackers.',
        mr: 'अगदी बरोबर! स्वच्छ बॅकअपमुळे खंडणी न देता डेटा परत मिळवता येतो.',
      },
    },
  },
  {
    id: 'social-engineering',
    icon: 'UserX',
    accent: '#8B5CF6',
    readTime: '3 min',
    level: { en: 'Intermediate', mr: 'मध्यम' },
    tag: { en: 'Human Factor', mr: 'मानवी घटक' },
    title: {
      en: 'Social Engineering',
      mr: 'सोशल इंजिनिअरिंग',
    },
    summary: {
      en: 'Recognize psychological tricks attackers use on phone calls, messages, and in-person visits to bypass security.',
      mr: 'फोन कॉल, मेसेज किंवा प्रत्यक्ष भेटीत लोकांच्या विश्वासाचा गैरफायदा घेणाऱ्या युक्त्या ओळखा.',
    },
    explanation: {
      en: 'Social engineering manipulates human trust, fear, or helpfulness rather than hacking software. Attackers may pose as IT technicians, KYC agents, government inspectors, or helpful donors to gather sensitive data or remote access.',
      mr: 'सोशल इंजिनिअरिंगमध्ये संगणक हॅक करण्याऐवजी माणसांचा विश्वास, भीती किंवा मदत करण्याच्या स्वभावाचा वापर केला जातो. हॅकर्स आयटी तंत्रज्ञ, केवायसी एजंट किंवा देणगीदार असल्याचे भासवतात.',
    },
    realWorldExample: {
      en: 'A caller pretending to be "courier support" convinced a shop staffer to install a remote-control app (AnyDesk) to fix a fake delivery error—then accessed online banking.',
      mr: 'बनावट कुरिअर सपोर्ट म्हणून आलेल्या कॉलरने डिलिव्हरीची चूक दुरुस्त करण्याच्या बहाण्याने कर्मचाऱ्याच्या फोनमध्ये रिमोट अ‍ॅप (AnyDesk) इन्स्टॉल करायला लावले.',
    },
    takeaways: {
      en: [
        'Never install remote-access apps (like AnyDesk/TeamViewer) at an unknown caller’s request.',
        'Legitimate banks and agencies never ask for passwords, PINs, or OTPs over the phone.',
        'Pause, verify independently, and consult a colleague when something feels rushed.',
      ],
      mr: [
        'अनोळखी कॉलरच्या सांगण्यावरून AnyDesk/TeamViewer सारखे रिमोट अ‍ॅप्स इन्स्टॉल करू नका.',
        'खऱ्या बँका किंवा संस्था फोनवर कधीही पासवर्ड, PIN किंवा OTP मागत नाहीत.',
        'काही संशयास्पद किंवा घाईचे वाटल्यास थांबा आणि सहकाऱ्याशी चर्चा करा.',
      ],
    },
    checklist: {
      en: [
        'Post a short "Stop & Verify before sharing OTPs or installing apps" card near reception.',
        'Require two-person approval before changing vendor bank account details.',
        'Ask unexpected visitors for official ID and verify directly.',
      ],
      mr: [
        'ऑफिसमध्ये "OTP शेअर करण्यापूर्वी थांबा व खात्री करा" अशी सूचना लावा.',
        'विक्रेत्याचा बँक खाते क्रमांक बदलण्यापूर्वी दोन व्यक्तींची मंजुरी घ्या.',
        'अनोळखी व्यक्तींकडून अधिकृत ओळखपत्र तपासा.',
      ],
    },
    quiz: {
      question: {
        en: 'A caller claiming to be from KYC support asks you to install a screen-sharing app. What should you do?',
        mr: 'KYC सपोर्टच्या नावाखाली आलेला कॉलर स्क्रीन-शेअरिंग अ‍ॅप इन्स्टॉल करायला सांगत आहे. तुम्ही काय कराल?',
      },
      options: {
        en: [
          'Disconnect the call and verify using an official customer care number',
          'Install the app quickly so KYC finishes',
          'Read out the OTP so they can help faster',
        ],
        mr: [
          'कॉल कट करून अधिकृत कस्टमर केअर नंबरवर खात्री कराल',
          'लगेच अ‍ॅप इन्स्टॉल कराल',
          'पटकन काम व्हावे म्हणून OTP सांगाल',
        ],
      },
      correctIndex: 0,
      explanation: {
        en: 'Great! Screen-sharing apps give scammers full visibility and control over your device.',
        mr: 'छान! स्क्रीन-शेअरिंग अ‍ॅपमुळे फसवणूक करणाऱ्याला तुमच्या फोनचा संपूर्ण ताबा मिळू शकतो.',
      },
    },
  },
  {
    id: 'data-privacy',
    icon: 'Lock',
    accent: '#1D4ED8',
    readTime: '4 min',
    level: { en: 'Intermediate', mr: 'मध्यम' },
    tag: { en: 'Privacy', mr: 'गोपनीयता' },
    title: {
      en: 'Data Privacy',
      mr: 'डेटा गोपनीयता',
    },
    summary: {
      en: 'Protect donor, beneficiary, and customer personal details responsibly—and collect only what you truly need.',
      mr: 'देणगीदार, लाभार्थी आणि ग्राहकांची वैयक्तिक माहिती जबाबदारीने जपा आणि आवश्यक तेवढीच माहिती गोळा करा.',
    },
    explanation: {
      en: 'NGOs and local businesses handle sensitive records like phone numbers, addresses, ID proofs, health notes, and payment receipts. Keeping that data private builds community trust and reduces harm if a device is lost or stolen.',
      mr: 'एनजीओ आणि व्यवसायांकडे फोन नंबर, पत्ते, ओळखपत्रे व आर्थिक नोंदींसारखा संवेदनशील डेटा असतो. ही माहिती गोपनीय ठेवल्याने समाजाचा विश्वास वाढतो आणि फोन हरवल्यास होणारे नुकसान टळते.',
    },
    realWorldExample: {
      en: 'A youth NGO shared a beneficiary attendance sheet using "Anyone with the link can view." Search engines indexed the list, accidentally exposing dozens of phone numbers.',
      mr: 'एका संस्थेने लाभार्थ्यांची यादी "Anyone with the link" अशी ओपन ठेवून शेअर केली, त्यामुळे अनेकांचे फोन नंबर इंटरनेटवर सार्वजनिक झाले.',
    },
    takeaways: {
      en: [
        'Data minimization: do not collect sensitive IDs unless strictly required.',
        'Limit access on Google Drive/OneDrive folders to specific team emails only.',
        'Lock away physical paper registers containing personal data.',
      ],
      mr: [
        'गरजेपेक्षा जास्त वैयक्तिक माहिती किंवा ओळखपत्रे गोळा करू नका.',
        'Google Drive/OneDrive फोल्डर्स फक्त ठराविक टीम सदस्यांसाठीच मर्यादित ठेवा.',
        'वैयक्तिक माहिती असणाऱ्या कागदी वह्या कुलूपबंद कपाटात ठेवा.',
      ],
    },
    checklist: {
      en: [
        'Audit shared cloud links and remove unnecessary public access.',
        'Avoid posting beneficiary or client personal documents in group chats.',
        'Enable device encryption on laptops storing financial/donor data.',
      ],
      mr: [
        'क्लाउडवरील शेअर केलेल्या लिंक्स तपासून ओपन प्रवेश बंद करा.',
        'ग्राहक किंवा लाभार्थ्यांची कागदपत्रे ग्रुप चॅटमध्ये पाठवू नका.',
        'लॅपटॉपवर डिस्क एन्क्रिप्शन सुरू करा.',
      ],
    },
    quiz: {
      question: {
        en: 'Which cloud sharing setting is safest for a donor contact spreadsheet?',
        mr: 'देणगीदारांच्या संपर्काची माहिती असलेली फाइल शेअर करण्यासाठी कोणती सेटिंग सर्वात सुरक्षित आहे?',
      },
      options: {
        en: [
          'Anyone on the internet with the link can edit',
          'Restricted — only specific authorized team members',
          'Posted publicly on the website footer',
        ],
        mr: [
          'लिंक असलेला कोणीही एडिट करू शकतो',
          'मर्यादित (Restricted) — केवळ ठराविक अधिकृत टीम सदस्य',
          'वेबसाइटवर सार्वजनिक ठेवणे',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Correct! Least-privilege sharing prevents accidental leaks and unauthorized edits.',
        mr: 'बरोबर! मर्यादित प्रवेशामुळे डेटा लीक आणि अनधिकृत बदल टळतात.',
      },
    },
  },
  {
    id: 'safe-internet-practices',
    icon: 'Globe',
    accent: '#06B6D4',
    readTime: '3 min',
    level: { en: 'Beginner', mr: 'प्राथमिक' },
    tag: { en: 'Browsing', mr: 'इंटरनेट वापर' },
    title: {
      en: 'Safe Internet Practices',
      mr: 'सुरक्षित इंटरनेट वापरण्याच्या सवयी',
    },
    summary: {
      en: 'Stay safe on public Wi-Fi, spot secure HTTPS websites, and avoid risky pop-ups and downloads.',
      mr: 'सार्वजनिक वाय-फायवर सुरक्षित रहा, HTTPS वेबसाइट ओळखा आणि धोकादायक पॉप-अप टाळा.',
    },
    explanation: {
      en: 'Everyday browsing carries risks on unprotected Wi-Fi networks or fake look-alike websites. Check for HTTPS locks before entering details, keep your router password changed from the default, and avoid doing banking on café or railway Wi-Fi.',
      mr: 'असुरक्षित वाय-फाय किंवा बनावट वेबसाइटमुळे दैनंदिन इंटरनेट वापरात धोका निर्माण होऊ शकतो. माहिती भरण्यापूर्वी HTTPS तपासा आणि सार्वजनिक वाय-फायवर बँकिंग करणे टाळा.',
    },
    realWorldExample: {
      en: 'A small café owner connected to a look-alike free Wi-Fi network to check GST portal credentials. Using mobile data (hotspot) for banking avoids such eavesdropping risks.',
      mr: 'एका व्यवसाय मालकाने मोफत सार्वजनिक वाय-फायवर बँकिंग लॉगिन केले. त्याऐवजी स्वतःचा मोबाईल डेटा (hotspot) वापरणे नेहमी सुरक्षित असते.',
    },
    takeaways: {
      en: [
        'Use your own mobile hotspot instead of open public Wi-Fi for banking or admin logins.',
        'Always change your office Wi-Fi router’s default admin password and use WPA2/WPA3.',
        'Verify the exact website spelling (avoid look-alikes like "gmai1.com").',
      ],
      mr: [
        'बँकिंग किंवा अ‍ॅडमिन लॉगिनसाठी सार्वजनिक वाय-फायऐवजी स्वतःचा मोबाईल डेटा वापरा.',
        'ऑफिस वाय-फाय राउटरचा डिफॉल्ट पासवर्ड बदला आणि WPA2/WPA3 सुरक्षा वापरा.',
        'वेबसाइटचे स्पेलिंग नीट तपासा (बनावट डोमेनपासून सावध रहा).',
      ],
    },
    checklist: {
      en: [
        'Create a separate Guest Wi-Fi network for visitors if supported.',
        'Log out of shared computers after checking email or banking.',
        'Clear suspicious browser pop-up notifications immediately.',
      ],
      mr: [
        'पाहुण्यांसाठी स्वतंत्र Guest Wi-Fi नेटवर्क तयार करा.',
        'सामायिक संगणकावरून काम झाल्यावर लॉग-आउट करायला विसरू नका.',
        'संशयास्पद पॉप-अप नोटिफिकेशन्स लगेच बंद करा.',
      ],
    },
    quiz: {
      question: {
        en: 'You need to make an urgent organization bank transfer while at a railway station. Which connection is safest?',
        mr: 'रेल्वे स्थानकावर असताना तुम्हाला संस्थेचे बँक पेमेंट करायचे आहे. कोणते इंटरनेट कनेक्शन सर्वात सुरक्षित आहे?',
      },
      options: {
        en: [
          'Free open public Wi-Fi without a password',
          'Your own cellular mobile data (4G/5G)',
          'An unknown café Wi-Fi network',
        ],
        mr: [
          'पासवर्ड नसलेले मोफत सार्वजनिक वाय-फाय',
          'तुमचा स्वतःचा मोबाईल डेटा (4G/5G)',
          'अनोळखी कॅफेचे वाय-फाय',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Correct! Mobile cellular connections are much harder for nearby attackers to intercept.',
        mr: 'बरोबर! बँकिंगसाठी स्वतःचा मोबाईल डेटा सार्वजनिक वाय-फायपेक्षा अधिक सुरक्षित असतो.',
      },
    },
  },
  {
    id: 'mfa-guide',
    icon: 'Smartphone',
    accent: '#10B981',
    readTime: '3 min',
    level: { en: 'Essential', mr: 'आवश्यक' },
    tag: { en: 'Account Lock', mr: 'खाते संरक्षण' },
    title: {
      en: 'Multi-Factor Authentication (MFA)',
      mr: 'मल्टी-फॅक्टर ऑथेंटिकेशन (MFA / 2FA)',
    },
    summary: {
      en: 'Add a free second lock to Gmail, WhatsApp, banking, and social accounts in under 5 minutes.',
      mr: 'Gmail, WhatsApp, बँकिंग आणि सोशल मीडिया खात्यांवर अवघ्या ५ मिनिटांत मोफत दुसरे सुरक्षा कुलूप लावा.',
    },
    explanation: {
      en: 'Multi-Factor Authentication (also called 2FA or 2-Step Verification) asks for a second proof of identity after your password—usually a 6-digit code from an app on your phone. Even if someone steals your password, they still cannot log in without your second factor.',
      mr: 'MFA (२-स्टेप व्हेरिफिकेशन) मध्ये पासवर्डसोबत दुसरा पुरावा—साधारणपणे मोबाईल अ‍ॅपमधील ६ अंकी कोड—लागतो. तुमचा पासवर्ड चोरीला गेला तरी दुसऱ्या पुराव्याशिवाय कोणीही लॉगिन करू शकत नाही.',
    },
    realWorldExample: {
      en: 'When a volunteer accidentally typed the NGO Gmail password into a phishing page, 2-Step Verification blocked the hacker’s login alert and saved the entire donor drive.',
      mr: 'एका स्वयंसेवकाचा Gmail पासवर्ड फसव्या पेजवर लीक झाला, पण २-स्टेप व्हेरिफिकेशनमुळे हॅकरचा लॉगिन प्रयत्न तात्काळ थांबला.',
    },
    takeaways: {
      en: [
        'Enable MFA on email first—it is the master key to resetting every other account.',
        'Authenticator apps are safer than SMS codes because they resist SIM-swap attacks.',
        'Keep printed backup recovery codes locked safely in case a phone is replaced.',
      ],
      mr: [
        'प्रथम ईमेलवर MFA सुरू करा—कारण सर्व खात्यांचा पासवर्ड ईमेलवरून बदलता येतो.',
        'SMS पेक्षा Authenticator अ‍ॅप वापरणे अधिक सुरक्षित आहे.',
        'फोन हरवल्यास उपयोगी पडण्यासाठी बॅकअप कोड सुरक्षित ठिकाणी जतन करा.',
      ],
    },
    checklist: {
      en: [
        'Turn on 2-Step Verification in Gmail / Microsoft 365 settings today.',
        'Enable Two-Step Verification PIN inside WhatsApp Business.',
        'Check social media pages (Facebook/Instagram) for Login Alerts & 2FA.',
      ],
      mr: [
        'आजच Gmail / Microsoft 365 मध्ये २-स्टेप व्हेरिफिकेशन सुरू करा.',
        'WhatsApp Business मध्ये Two-Step Verification PIN ठेवा.',
        'फेसबुक/इंस्टाग्राम पेजवर लॉगिन अलर्ट आणि 2FA चालू करा.',
      ],
    },
    quiz: {
      question: {
        en: 'Why should you enable MFA on your organization’s primary email account first?',
        mr: 'संस्थेच्या मुख्य ईमेल खात्यावर प्रथम MFA का सुरू करावे?',
      },
      options: {
        en: [
          'It makes emails load faster',
          'Email is often used to reset passwords for banking, cloud, and social accounts',
          'It removes the need for a password forever',
        ],
        mr: [
          'त्यामुळे ईमेल लवकर उघडतात',
          'बँकिंग, क्लाउड व सोशल खात्यांचे पासवर्ड रीसेट करण्यासाठी ईमेल वापरला जातो',
          'त्यामुळे पासवर्डची अजिबात गरज उरत नाही',
        ],
      },
      correctIndex: 1,
      explanation: {
        en: 'Exactly right! Protecting your primary email protects the reset gateway to all other accounts.',
        mr: 'एकदम बरोबर! मुख्य ईमेल सुरक्षित ठेवल्याने इतर सर्व खात्यांचे संरक्षण मजबूत होते.',
      },
    },
  },
];
