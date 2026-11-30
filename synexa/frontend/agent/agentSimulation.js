import { classifyIntent } from './intentClassifier.js';
import { classifySubject } from './subjectClassifier.js';
import { selectTool } from './toolSelector.js';

export const AGENT_EXAMPLE_SETS = {
  primary: [
    {
      id: 'ex-symptom',
      category: 'Symptom',
      titleEn: 'Symptom Check',
      titleBn: 'উপসর্গ যাচাই',
      messageEn: 'I have a headache and fever.',
      messageBn: 'আমার মাথাব্যথা এবং জ্বর হয়েছে।',
      isEmergency: false,
    },
    {
      id: 'ex-emergency',
      category: 'Emergency',
      titleEn: 'Emergency Alert',
      titleBn: 'জরুরি সতর্কতা',
      messageEn: 'My father has severe chest pain.',
      messageBn: 'আমার বাবার তীব্র বুক ব্যথা হচ্ছে।',
      isEmergency: true,
    },
    {
      id: 'ex-medicine',
      category: 'Medicine',
      titleEn: 'Medicine Reminder',
      titleBn: 'ওষুধের রিমাইন্ডার',
      messageEn: 'Remind me to take my medicine.',
      messageBn: 'আমাকে আমার ওষুধ খাওয়ার কথা মনে করিয়ে দিন।',
      isEmergency: false,
    },
  ],
  secondary: [
    {
      id: 'ex-environment',
      category: 'Environmental',
      titleEn: 'Environmental Risk',
      titleBn: 'পরিবেশগত ঝুঁকি',
      messageEn: 'Heatwave warning in Dhaka.',
      messageBn: 'ঢাকায় তাপপ্রবাহের সতর্কতা।',
      isEmergency: false,
    },
    {
      id: 'ex-family',
      category: 'Family',
      titleEn: 'Family Care Sharing',
      titleBn: 'পারিবারিক তথ্য শেয়ারিং',
      messageEn: 'Share health updates with family.',
      messageBn: 'পরিবারের সাথে স্বাস্থ্য আপডেট শেয়ার করুন।',
      isEmergency: false,
    },
  ],
};

export function detectLanguageLabel(message) {
  const hasBengali = /[\u0980-\u09FF]/.test(message || '');
  return hasBengali ? 'Bengali (বাংলা)' : 'English';
}

export function runAgentSimulation(example, lang = 'en') {
  const message = lang === 'bn' ? example.messageBn : example.messageEn;
  const detectedLanguage = detectLanguageLabel(message);
  const intentResult = classifyIntent(message);
  const subjectResult = classifySubject(message, intentResult.intent);
  const toolResult = selectTool(intentResult.intent);

  return {
    exampleId: example.id,
    message,
    detectedLanguage,
    intent: intentResult.intent,
    subject: subjectResult.subject,
    subjectReason: lang === 'bn' ? subjectResult.reasonBn : subjectResult.reasonEn,
    toolName: lang === 'bn' ? toolResult.toolNameBn : toolResult.toolNameEn,
    targetRoute: toolResult.targetRoute,
    status: lang === 'bn' ? 'সম্পন্ন (সিমুলেটেড নিয়ম)' : 'Completed (Simulated Rules)',
    explanation: lang === 'bn' ? intentResult.explanationBn : intentResult.explanationEn,
    response: lang === 'bn' ? toolResult.responseBn : toolResult.responseEn,
  };
}
