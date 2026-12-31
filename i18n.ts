export type AppLanguage = 'en' | 'bn' | 'hi';

export interface Translations {
  tagline: string;
  tabEncode: string;
  tabDecode: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  showPassword: string;
  hidePassword: string;
  secretTextLabel: string;
  secretTextPlaceholder: string;
  generateCode: string;
  encrypting: string;
  yourSecretCode: string;
  copy: string;
  copied: string;
  share: string;
  save: string;
  saved: string;
  clear: string;
  securityLine1: string;
  securityLine2: string;
  pasteCodeLabel: string;
  pasteCodePlaceholder: string;
  decodeMessage: string;
  decoding: string;
  decryptedMessage: string;
  revealedPlaceholder: string;
  successTitle: string;
  successBody: string;
  wrongPasswordHint: string;
  navHome: string;
  navHistory: string;
  navFavorites: string;
  navAbout: string;
  historyEmpty: string;
  favoritesEmpty: string;
  savedCount: string;
  secretCodeItem: string;
  decodedNoteItem: string;
  decodeAction: string;
  aboutSubtitle: string;
  aboutBody: string;
  aboutOffline: string;
  aboutLanguages: string;
  aboutSecurity: string;
  languageHeading: string;
  languageChanged: string;
  errEnterPassword: string;
  errEnterMessage: string;
  errPasteCode: string;
  errEncryptFailed: string;
  toastGenerated: string;
  toastCopied: string;
  toastSaved: string;
  toastCleared: string;
  toastDecoded: string;
  toastRemoved: string;
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    tagline: 'Keep Your Message Safe',
    tabEncode: 'Encode Message',
    tabDecode: 'Decode Message',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password...',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    secretTextLabel: 'Secret Text',
    secretTextPlaceholder: 'Type your secret message...',
    generateCode: 'Generate Code',
    encrypting: 'Encrypting...',
    yourSecretCode: 'Your Secret Code:',
    copy: 'Copy',
    copied: 'Copied',
    share: 'Share',
    save: 'Save',
    saved: 'Saved',
    clear: 'Clear',
    securityLine1: 'This code is secure.',
    securityLine2: 'Only with the correct password can it be decoded.',
    pasteCodeLabel: 'Paste Your Code',
    pasteCodePlaceholder: 'Enter or paste code here...',
    decodeMessage: 'Decode Message',
    decoding: 'Decoding...',
    decryptedMessage: 'Decrypted Message:',
    revealedPlaceholder: 'Your revealed message will appear here...',
    successTitle: 'Success!',
    successBody: 'Your message has been revealed.',
    wrongPasswordHint: 'Please check the password and full code.',
    navHome: 'Home',
    navHistory: 'History',
    navFavorites: 'Favorites',
    navAbout: 'About',
    historyEmpty: 'No saved codes yet. Tap Save after generating or decoding a message.',
    favoritesEmpty: 'Tap the star icon on any item in History to keep it here.',
    savedCount: 'saved',
    secretCodeItem: 'Secret Code',
    decodedNoteItem: 'Decoded Note',
    decodeAction: 'Decode',
    aboutSubtitle: '100% Offline AES-256-GCM + Emoji Encoding',
    aboutBody:
      'Every secret message is encrypted locally with AES-256-GCM, PBKDF2-SHA256 key stretching, a random salt, and a random IV—then converted losslessly into unique emojis (or Base64 text). No servers, no internet, and no passwords are ever stored.',
    aboutOffline: 'Works 100% offline directly on your device',
    aboutLanguages: 'Supports Bangla, Hindi, English, and all emojis',
    aboutSecurity: 'Wrong passwords can never reveal your message',
    languageHeading: 'Select Language',
    languageChanged: 'Language changed to English.',
    errEnterPassword: 'Please enter a password first.',
    errEnterMessage: 'Please enter a secret message to encode.',
    errPasteCode: 'Please paste an encrypted code.',
    errEncryptFailed: 'Encryption failed. Please try again.',
    toastGenerated: 'Secret code generated securely.',
    toastCopied: 'Copied to clipboard.',
    toastSaved: 'Saved to History offline.',
    toastCleared: 'Cleared fields.',
    toastDecoded: 'Message decoded successfully.',
    toastRemoved: 'Removed from saved list.',
  },
  bn: {
    tagline: 'আপনার মেসেজ নিরাপদ রাখুন',
    tabEncode: 'মেসেজ এনকোড',
    tabDecode: 'মেসেজ ডিকোড',
    passwordLabel: 'পাসওয়ার্ড',
    passwordPlaceholder: 'আপনার পাসওয়ার্ড লিখুন...',
    showPassword: 'পাসওয়ার্ড দেখান',
    hidePassword: 'পাসওয়ার্ড লুকান',
    secretTextLabel: 'গোপন মেসেজ',
    secretTextPlaceholder: 'আপনার গোপন মেসেজ লিখুন...',
    generateCode: 'কোড তৈরি করুন',
    encrypting: 'এনক্রিপ্ট হচ্ছে...',
    yourSecretCode: 'আপনার গোপন কোড:',
    copy: 'কপি',
    copied: 'কপি হয়েছে',
    share: 'শেয়ার',
    save: 'সেভ',
    saved: 'সেভ হয়েছে',
    clear: 'মুছুন',
    securityLine1: 'এই কোডটি সম্পূর্ণ নিরাপদ।',
    securityLine2: 'শুধুমাত্র সঠিক পাসওয়ার্ড দিয়েই এটি খোলা যাবে।',
    pasteCodeLabel: 'আপনার কোড পেস্ট করুন',
    pasteCodePlaceholder: 'এখানে কোড লিখুন বা পেস্ট করুন...',
    decodeMessage: 'মেসেজ ডিকোড করুন',
    decoding: 'ডিকোড হচ্ছে...',
    decryptedMessage: 'আসল মেসেজ:',
    revealedPlaceholder: 'আপনার আসল মেসেজ এখানে দেখা যাবে...',
    successTitle: 'সফল!',
    successBody: 'আপনার গোপন মেসেজটি খোলা হয়েছে।',
    wrongPasswordHint: 'দয়া করে সঠিক পাসওয়ার্ড এবং পুরো কোডটি চেক করুন।',
    navHome: 'হোম',
    navHistory: 'হিস্ট্রি',
    navFavorites: 'পছন্দ',
    navAbout: 'সম্পর্কে',
    historyEmpty: 'এখনো কোনো সেভ করা কোড নেই। কোড তৈরি বা ডিকোড করার পর Save ট্যাপ করুন।',
    favoritesEmpty: 'হিস্ট্রিতে যেকোনো আইটেমের স্টার আইকনে ট্যাপ করে এখানে রাখুন।',
    savedCount: 'টি সেভ',
    secretCodeItem: 'গোপন কোড',
    decodedNoteItem: 'ডিকোড মেসেজ',
    decodeAction: 'ডিকোড',
    aboutSubtitle: '১০০% অফলাইন AES-256-GCM + ইমোজি এনকোডিং',
    aboutBody:
      'প্রতিটি গোপন মেসেজ আপনার ডিভাইসেই AES-256-GCM, PBKDF2-SHA256, র‍্যান্ডম সল্ট ও র‍্যান্ডম IV দিয়ে এনক্রিপ্ট হয় এবং ইউনিক ইমোজিতে (বা Base64 টেক্সটে) রূপান্তরিত হয়। কোনো সার্ভার, ইন্টারনেট বা পাসওয়ার্ড সংরক্ষণ করা হয় না।',
    aboutOffline: 'ইন্টারনেট ছাড়াই ১০০% অফলাইনে কাজ করে',
    aboutLanguages: 'বাংলা, হিন্দি, ইংরেজি ও সব ইমোজি সাপোর্ট করে',
    aboutSecurity: 'ভুল পাসওয়ার্ডে কখনোই মেসেজ খুলবে না',
    languageHeading: 'ভাষা নির্বাচন করুন',
    languageChanged: 'ভাষা বাংলায় পরিবর্তন করা হয়েছে।',
    errEnterPassword: 'অনুগ্রহ করে প্রথমে পাসওয়ার্ড লিখুন।',
    errEnterMessage: 'অনুগ্রহ করে একটি গোপন মেসেজ লিখুন।',
    errPasteCode: 'অনুগ্রহ করে এনক্রিপ্টেড কোডটি পেস্ট করুন।',
    errEncryptFailed: 'এনক্রিপ্ট করা যায়নি। আবার চেষ্টা করুন।',
    toastGenerated: 'গোপন কোড নিরাপদে তৈরি হয়েছে।',
    toastCopied: 'ক্লিপবোর্ডে কপি করা হয়েছে।',
    toastSaved: 'হিস্ট্রিতে অফলাইনে সেভ হয়েছে।',
    toastCleared: 'সব ঘর পরিষ্কার করা হয়েছে।',
    toastDecoded: 'মেসেজ সফলভাবে ডিকোড হয়েছে।',
    toastRemoved: 'তালিকা থেকে মুছে ফেলা হয়েছে।',
  },
  hi: {
    tagline: 'अपना संदेश सुरक्षित रखें',
    tabEncode: 'मैसेज एनकोड',
    tabDecode: 'मैसेज डिकोड',
    passwordLabel: 'पासवर्ड',
    passwordPlaceholder: 'अपना पासवर्ड दर्ज करें...',
    showPassword: 'पासवर्ड दिखाएं',
    hidePassword: 'पासवर्ड छुपाएं',
    secretTextLabel: 'सीक्रेट टेक्स्ट',
    secretTextPlaceholder: 'अपना गुप्त संदेश लिखें...',
    generateCode: 'कोड बनाएं',
    encrypting: 'एन्क्रिप्ट हो रहा है...',
    yourSecretCode: 'आपका सीक्रेट कोड:',
    copy: 'कॉपी',
    copied: 'कॉपी हुआ',
    share: 'शेयर',
    save: 'सेव',
    saved: 'सेव हुआ',
    clear: 'साफ़ करें',
    securityLine1: 'यह कोड पूरी तरह सुरक्षित है।',
    securityLine2: 'केवल सही पासवर्ड से ही इसे डिकोड किया जा सकता है।',
    pasteCodeLabel: 'अपना कोड पेस्ट करें',
    pasteCodePlaceholder: 'यहाँ कोड लिखें या पेस्ट करें...',
    decodeMessage: 'मैसेज डिकोड करें',
    decoding: 'डिकोड हो रहा है...',
    decryptedMessage: 'डिक्रिप्ट किया गया संदेश:',
    revealedPlaceholder: 'आपका असली संदेश यहाँ दिखाई देगा...',
    successTitle: 'सफलता!',
    successBody: 'आपका गुप्त संदेश खुल गया है।',
    wrongPasswordHint: 'कृपया सही पासवर्ड और पूरा कोड जांचें।',
    navHome: 'होम',
    navHistory: 'हिस्ट्री',
    navFavorites: 'पसंदीदा',
    navAbout: 'जानकारी',
    historyEmpty: 'अभी कोई सेव कोड नहीं है। कोड बनाने या डिकोड करने के बाद Save दबाएं।',
    favoritesEmpty: 'हिस्ट्री में किसी आइटम के स्टार आइकन पर टैप करके यहाँ रखें।',
    savedCount: 'सेव',
    secretCodeItem: 'सीक्रेट कोड',
    decodedNoteItem: 'डिकोड संदेश',
    decodeAction: 'डिकोड',
    aboutSubtitle: '100% ऑफ़लाइन AES-256-GCM + इमोजी एन्कोडिंग',
    aboutBody:
      'हर गुप्त संदेश आपके डिवाइस पर ही AES-256-GCM, PBKDF2-SHA256, रैंडम सॉल्ट और रैंडम IV से एन्क्रिप्ट होता है और यूनिक इमोजी (या Base64) में बदलता है। कोई सर्वर, इंटरनेट या पासवर्ड सेव नहीं होता।',
    aboutOffline: 'बिना इंटरनेट के 100% ऑफ़लाइन काम करता है',
    aboutLanguages: 'बांग्ला, हिंदी, अंग्रेज़ी और सभी इमोजी का समर्थन',
    aboutSecurity: 'गलत पासवर्ड से संदेश कभी नहीं खुल सकता',
    languageHeading: 'भाषा चुनें',
    languageChanged: 'भाषा हिंदी में बदल दी गई है।',
    errEnterPassword: 'कृपया पहले पासवर्ड दर्ज करें।',
    errEnterMessage: 'कृपया एक गुप्त संदेश लिखें।',
    errPasteCode: 'कृपया एन्क्रिप्टेड कोड पेस्ट करें।',
    errEncryptFailed: 'एन्क्रिप्शन विफल रहा। कृपया फिर से प्रयास करें।',
    toastGenerated: 'सीक्रेट कोड सुरक्षित रूप से बन गया।',
    toastCopied: 'क्लिपबोर्ड पर कॉपी हो गया।',
    toastSaved: 'हिस्ट्री में ऑफ़लाइन सेव हो गया।',
    toastCleared: 'सभी फ़ील्ड साफ़ किए गए।',
    toastDecoded: 'संदेश सफलतापूर्वक डिकोड हो गया।',
    toastRemoved: 'सूची से हटा दिया गया।',
  },
};

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string }[] = [
  { code: 'bn', label: 'বাংলা' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'en', label: 'English' },
];
