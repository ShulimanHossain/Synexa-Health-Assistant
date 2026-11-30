// Maps classified intent to the corresponding SYNEXA system tool and route

const TOOL_MAP = {
  Symptom: {
    toolNameEn: 'Symptom Assessment Tool',
    toolNameBn: 'উপসর্গ মূল্যায়ন টুল',
    targetRoute: 'symptoms',
    responseEn:
      'Routed to Symptom Assessment Tool. You can review follow-up questions and triage guidance in Health & Symptom Checker.',
    responseBn:
      'উপসর্গ মূল্যায়ন টুলে পাঠানো হয়েছে। আপনি স্বাস্থ্য ও উপসর্গ যাচাই বিভাগে ফলো-আপ প্রশ্ন ও নির্দেশনা দেখতে পারেন।',
  },
  Emergency: {
    toolNameEn: 'Emergency Assistance Tool',
    toolNameBn: 'জরুরি সহায়তা টুল',
    targetRoute: 'emergency',
    responseEn:
      'Urgent situation detected. Routed to Emergency Assistance Tool for immediate warning guidance, 999 call shortcut, and nearby hospitals.',
    responseBn:
      'জরুরি পরিস্থিতি শনাক্ত হয়েছে। তাৎক্ষণিক সতর্কতা, ৯৯৯ কল শর্টকাট এবং নিকটস্থ হাসপাতালের জন্য জরুরি সহায়তা টুলে পাঠানো হয়েছে।',
  },
  Medicine: {
    toolNameEn: 'Medicine Management Tool',
    toolNameBn: 'ওষুধ ব্যবস্থাপনা টুল',
    targetRoute: 'medicines',
    responseEn:
      'Routed to Medicine Management Tool to view your saved medicines and configure local reminders.',
    responseBn:
      'আপনার সংরক্ষিত ওষুধ দেখতে এবং লোকাল রিমাইন্ডার সেট করতে ওষুধ ব্যবস্থাপনা টুলে পাঠানো হয়েছে।',
  },
  Environmental: {
    toolNameEn: 'Environmental Risk Tool',
    toolNameBn: 'পরিবেশগত ঝুঁকি টুল',
    targetRoute: 'environment',
    responseEn:
      'Routed to Environmental Risk Tool to inspect district-level heat, flood, air quality, and dengue alerts.',
    responseBn:
      'জেলা-ভিত্তিক তাপপ্রবাহ, বন্যা, বায়ুর মান ও ডেঙ্গু সতর্কতা দেখতে পরিবেশগত ঝুঁকি টুলে পাঠানো হয়েছে।',
  },
  Family: {
    toolNameEn: 'Family Care Tool',
    toolNameBn: 'পারিবারিক যত্ন টুল',
    targetRoute: 'family',
    responseEn:
      'Routed to Family Care Tool to manage consent-based family sharing preferences and simulated device links.',
    responseBn:
      'সম্মতি-ভিত্তিক পারিবারিক তথ্য শেয়ারিং ও সিমুলেটেড ডিভাইস সংযোগ পরিচালনা করতে পারিবারিক যত্ন টুলে পাঠানো হয়েছে।',
  },
};

export function selectTool(intent) {
  return TOOL_MAP[intent] || TOOL_MAP.Symptom;
}
