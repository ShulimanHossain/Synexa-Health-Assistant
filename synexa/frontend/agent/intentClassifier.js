// Simulated rule-based intent classifier for SYNEXA Agent Core

const INTENT_RULES = [
  {
    intent: 'Emergency',
    keywords: ['chest pain', 'cannot speak', 'breathing', 'বুক ব্যথা', 'শ্বাসকষ্ট', 'জরুরি'],
    explanationEn: 'Detected urgent emergency symptom keywords indicating potential immediate risk.',
    explanationBn: 'জরুরি শারীরিক ঝুঁকি নির্দেশক কীওয়ার্ড শনাক্ত হয়েছে।',
  },
  {
    intent: 'Symptom',
    keywords: ['headache', 'fever', 'cough', 'মাথাব্যথা', 'জ্বর', 'কাশি'],
    explanationEn: 'Detected common symptom descriptors suitable for structured symptom intake.',
    explanationBn: 'সাধারণ উপসর্গের বিবরণ শনাক্ত হয়েছে যা উপসর্গ যাচাইয়ের জন্য উপযুক্ত।',
  },
  {
    intent: 'Medicine',
    keywords: ['medicine', 'remind', 'pill', 'tablet', 'ওষুধ', 'রিমাইন্ডার'],
    explanationEn: 'Detected medication or reminder keywords.',
    explanationBn: 'ওষুধ বা রিমাইন্ডার সংক্রান্ত কীওয়ার্ড শনাক্ত হয়েছে।',
  },
  {
    intent: 'Environmental',
    keywords: ['heatwave', 'flood', 'air quality', 'dhaka', 'তাপপ্রবাহ', 'বন্যা', 'ঢাকা'],
    explanationEn: 'Detected environmental or district-level hazard keywords.',
    explanationBn: 'পরিবেশগত বা জেলা-ভিত্তিক ঝুঁকির কীওয়ার্ড শনাক্ত হয়েছে।',
  },
  {
    intent: 'Family',
    keywords: ['share', 'family', 'update', 'পরিবার', 'শেয়ার'],
    explanationEn: 'Detected family care or consent-based sharing keywords.',
    explanationBn: 'পারিবারিক যত্ন বা তথ্য শেয়ারিং সংক্রান্ত কীওয়ার্ড শনাক্ত হয়েছে।',
  },
];

export function classifyIntent(message) {
  const normalized = (message || '').toLowerCase();
  for (const rule of INTENT_RULES) {
    if (rule.keywords.some((kw) => normalized.includes(kw))) {
      return {
        intent: rule.intent,
        explanationEn: rule.explanationEn,
        explanationBn: rule.explanationBn,
      };
    }
  }
  return {
    intent: 'Symptom',
    explanationEn: 'Defaulted to general symptom guidance.',
    explanationBn: 'সাধারণ উপসর্গ নির্দেশনায় নির্ধারিত হয়েছে।',
  };
}
