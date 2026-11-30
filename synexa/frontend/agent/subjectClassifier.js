// Simulated rule-based subject classifier (SELF, FAMILY_MEMBER, UNKNOWN)

const FAMILY_KEYWORDS = ['my father', 'my mother', 'family', 'parent', 'বাবা', 'মা', 'পরিবারের', 'পরিবার'];
const SELF_KEYWORDS = ['i have', 'remind me', 'my medicine', 'আমার', 'আমাকে'];

export function classifySubject(message, intent) {
  const normalized = (message || '').toLowerCase();

  if (FAMILY_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return {
      subject: 'FAMILY_MEMBER',
      reasonEn: 'Message references a family member.',
      reasonBn: 'বার্তাটি পরিবারের একজন সদস্যকে নির্দেশ করে।',
    };
  }

  if (SELF_KEYWORDS.some((kw) => normalized.includes(kw))) {
    return {
      subject: 'SELF',
      reasonEn: 'First-person reference indicates the user themselves.',
      reasonBn: 'প্রথম-পুরুষ উল্লেখ ব্যবহারকারীকে নির্দেশ করে।',
    };
  }

  // Environmental or general queries without a person reference map to UNKNOWN
  if (intent === 'Environmental') {
    return {
      subject: 'UNKNOWN',
      reasonEn: 'No specific person referenced; district-level environmental query.',
      reasonBn: 'কোনো নির্দিষ্ট ব্যক্তির উল্লেখ নেই; জেলা-ভিত্তিক পরিবেশগত অনুসন্ধান।',
    };
  }

  return {
    subject: 'UNKNOWN',
    reasonEn: 'Subject not explicitly specified in the message.',
    reasonBn: 'বার্তায় নির্দিষ্ট ব্যক্তি উল্লেখ করা হয়নি।',
  };
}
