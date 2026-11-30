export const DISTRICTS = [
  'Dhaka',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Rangpur',
  'Mymensingh',
];

export const SYMPTOM_EXAMPLES = [
  {
    id: 'sym-headache-fever',
    titleEn: 'Headache and Fever',
    titleBn: 'মাথাব্যথা এবং জ্বর',
    descEn: 'Headache and fever since yesterday, no emergency warning signs.',
    descBn: 'গতকাল থেকে মাথাব্যথা ও জ্বর, কোনো জরুরি সতর্কতা লক্ষণ নেই।',
    baseLevel: 'doctor_soon',
    isEmergency: false,
    questions: [
      {
        id: 'duration',
        labelEn: 'How long have the symptoms lasted?',
        labelBn: 'উপসর্গগুলো কতদিন ধরে চলছে?',
        options: [
          { value: '1_day', labelEn: 'Since yesterday (1–2 days)', labelBn: 'গতকাল থেকে (১–২ দিন)' },
          { value: '3_plus', labelEn: '3 or more days', labelBn: '৩ দিন বা তার বেশি' },
        ],
      },
      {
        id: 'severity',
        labelEn: 'How severe is the fever/headache?',
        labelBn: 'জ্বর বা মাথাব্যথার তীব্রতা কেমন?',
        options: [
          { value: 'moderate', labelEn: 'Moderate discomfort', labelBn: 'মাঝারি অস্বস্তি' },
          { value: 'high', labelEn: 'High fever or worsening pain', labelBn: 'উচ্চ জ্বর বা তীব্র ব্যথা' },
        ],
      },
    ],
    guidanceEn: [
      'Stay hydrated with clean water or oral rehydration fluids.',
      'Rest in a cool, quiet room and monitor temperature.',
      'Schedule a visit with a qualified physician soon, especially if fever persists beyond 48 hours.',
    ],
    guidanceBn: [
      'পর্যাপ্ত বিশুদ্ধ পানি বা ওরস্যালাইন পান করে শরীর আর্দ্র রাখুন।',
      'ঠান্ডা ও শান্ত ঘরে বিশ্রাম নিন এবং তাপমাত্রা পর্যবেক্ষণ করুন।',
      'জ্বর ৪৮ ঘণ্টার বেশি স্থায়ী হলে দ্রুত একজন চিকিৎসকের পরামর্শ নিন।',
    ],
  },
  {
    id: 'sym-mild-cough',
    titleEn: 'Mild Cough',
    titleBn: 'হালকা কাশি',
    descEn: 'Mild cough of short duration with no breathing difficulty.',
    descBn: 'স্বল্প সময়ের হালকা কাশি, শ্বাসকষ্ট নেই।',
    baseLevel: 'self_care',
    isEmergency: false,
    questions: [
      {
        id: 'breathing',
        labelEn: 'Are you experiencing any breathing difficulty?',
        labelBn: 'আপনার কি কোনো শ্বাসকষ্ট হচ্ছে?',
        options: [
          { value: 'no', labelEn: 'No breathing difficulty', labelBn: 'শ্বাসকষ্ট নেই' },
          { value: 'yes', labelEn: 'Yes, shortness of breath', labelBn: 'হ্যাঁ, শ্বাসকষ্ট হচ্ছে' },
        ],
      },
      {
        id: 'duration',
        labelEn: 'How long has the cough lasted?',
        labelBn: 'কাশি কতদিন ধরে হচ্ছে?',
        options: [
          { value: 'short', labelEn: '1–3 days (short duration)', labelBn: '১–৩ দিন (স্বল্প সময়)' },
          { value: 'week', labelEn: 'More than a week', labelBn: 'এক সপ্তাহের বেশি' },
        ],
      },
    ],
    guidanceEn: [
      'Drink warm fluids and rest your throat.',
      'Avoid smoke, dust, and sudden cold air exposure.',
      'Monitor for fever or shortness of breath; consult a doctor if symptoms worsen.',
    ],
    guidanceBn: [
      'হালকা গরম পানীয় পান করুন এবং গলাকে বিশ্রাম দিন।',
      'ধোঁয়া, ধুলাবালি এবং হঠাৎ ঠান্ডা বাতাস এড়িয়ে চলুন।',
      'জ্বর বা শ্বাসকষ্ট দেখা দিলে বা উপসর্গ বাড়লে চিকিৎসকের পরামর্শ নিন।',
    ],
  },
  {
    id: 'sym-chest-pain',
    titleEn: 'Severe Chest Pain',
    titleBn: 'তীব্র বুক ব্যথা',
    descEn: 'Severe chest pain accompanied by difficulty breathing.',
    descBn: 'তীব্র বুক ব্যথা এবং শ্বাস নিতে কষ্ট হওয়া।',
    baseLevel: 'emergency',
    isEmergency: true,
    questions: [
      {
        id: 'breathing',
        labelEn: 'Is there difficulty breathing or sweating?',
        labelBn: 'শ্বাসকষ্ট বা অতিরিক্ত ঘাম হচ্ছে কি?',
        options: [
          { value: 'yes', labelEn: 'Yes, difficulty breathing', labelBn: 'হ্যাঁ, শ্বাসকষ্ট হচ্ছে' },
          { value: 'radiating', labelEn: 'Pain spreading to arm/jaw', labelBn: 'ব্যথা হাত বা চোয়ালে ছড়াচ্ছে' },
        ],
      },
    ],
    guidanceEn: [
      'This scenario matches high-risk emergency warning signs.',
      'Seek immediate emergency medical care or call 999 right away.',
      'Do not attempt to drive yourself to the hospital.',
    ],
    guidanceBn: [
      'এই দৃশ্যকল্পটি উচ্চ-ঝুঁকিপূর্ণ জরুরি সতর্কতার লক্ষণ নির্দেশ করে।',
      'অবিলম্বে জরুরি চিকিৎসা সেবা নিন অথবা ৯৯৯-এ কল করুন।',
      'নিজে গাড়ি চালিয়ে হাসপাতালে যাওয়ার চেষ্টা করবেন না।',
    ],
  },
];

export const EMERGENCY_EXAMPLES = [
  {
    id: 'em-chest-pain',
    titleEn: 'Severe Chest Pain',
    titleBn: 'তীব্র বুক ব্যথা',
    descEn: 'User experiences sudden, severe chest pressure or pain.',
    descBn: 'ব্যবহারকারী হঠাৎ তীব্র বুক ব্যথা বা চাপ অনুভব করছেন।',
    subject: 'SELF',
    warningEn: 'Immediate cardiac/emergency evaluation recommended. Call 999 or visit the nearest emergency department.',
    warningBn: 'তাৎক্ষণিক জরুরি চিকিৎসা মূল্যায়ন প্রয়োজন। ৯৯৯-এ কল করুন অথবা নিকটস্থ জরুরি বিভাগে যান।',
    stepsEn: ['Sit or rest calmly while awaiting help', 'Call 999 or alert your emergency contact', 'Keep airway clear and avoid physical exertion'],
    stepsBn: ['সাহায্য আসার আগ পর্যন্ত শান্তভাবে বসুন বা বিশ্রাম নিন', '৯৯৯-এ কল করুন বা জরুরি যোগাযোগ নম্বরকে জানান', 'শারীরিক পরিশ্রম এড়িয়ে চলুন'],
  },
  {
    id: 'em-breathing',
    titleEn: 'Breathing Difficulty',
    titleBn: 'তীব্র শ্বাসকষ্ট',
    descEn: 'User has severe difficulty breathing or gasping for air.',
    descBn: 'ব্যবহারকারীর তীব্র শ্বাসকষ্ট হচ্ছে বা শ্বাস নিতে খুব কষ্ট হচ্ছে।',
    subject: 'SELF',
    warningEn: 'Severe respiratory distress requires urgent medical attention. Call 999 immediately.',
    warningBn: 'তীব্র শ্বাসকষ্টের জন্য জরুরি চিকিৎসা প্রয়োজন। অবিলম্বে ৯৯৯-এ কল করুন।',
    stepsEn: ['Sit upright to ease breathing', 'Loosen tight clothing around chest/neck', 'Seek emergency medical transport immediately'],
    stepsBn: ['শ্বাস নিতে সুবিধা হতে সোজা হয়ে বসুন', 'বুক ও গলার আঁটসাঁট পোশাক ঢিলা করুন', 'তাৎক্ষণিক জরুরি অ্যাম্বুলেন্স/চিকিৎসা সহায়তা নিন'],
  },
  {
    id: 'em-speech',
    titleEn: 'Sudden Speech Difficulty',
    titleBn: 'হঠাৎ কথা বলতে অসুবিধা',
    descEn: 'A family member suddenly cannot speak properly or has slurred speech.',
    descBn: 'পরিবারের একজন সদস্য হঠাৎ সঠিকভাবে কথা বলতে পারছেন না বা কথা জড়িয়ে যাচ্ছে।',
    subject: 'FAMILY_MEMBER',
    warningEn: 'Sudden speech difficulty may indicate a time-critical neurological emergency. Call 999 immediately.',
    warningBn: 'হঠাৎ কথা বলতে অসুবিধা সময়-সংবেদনশীল স্নায়বিক জরুরি অবস্থার লক্ষণ হতে পারে। অবিলম্বে ৯৯৯-এ কল করুন।',
    stepsEn: ['Note the exact time symptoms started', 'Keep the family member safe and seated/lying safely', 'Call 999 and go to an emergency stroke-ready hospital'],
    stepsBn: ['উপসর্গ শুরু হওয়ার সঠিক সময় লিখে রাখুন', 'পরিবারের সদস্যকে নিরাপদ অবস্থানে রাখুন', '৯৯৯-এ কল করুন এবং জরুরি হাসপাতালে নিয়ে যান'],
  },
];

export const SAMPLE_HOSPITALS = {
  Dhaka: [
    { name: 'Dhaka Medical College Hospital (Sample)', address: 'Secretariat Rd, Dhaka 1000', distance: '2.4 km', phone: '+880-2-55165088', mapX: 48, mapY: 54 },
    { name: 'Evercare Hospital Dhaka (Sample)', address: 'Plot 81, Block E, Bashundhara R/A', distance: '6.8 km', phone: '+880-2-8431661', mapX: 74, mapY: 28 },
    { name: 'Square Hospital (Sample)', address: '18/F Bir Uttam Qazi Nuruzzaman Sarak', distance: '3.9 km', phone: '+880-2-8144400', mapX: 32, mapY: 42 },
  ],
  Chattogram: [
    { name: 'Chattogram Medical College Hospital (Sample)', address: '57 K.B. Fazlul Kader Rd, Chattogram', distance: '2.1 km', phone: '+880-31-619597', mapX: 45, mapY: 48 },
    { name: 'Evercare Hospital Chattogram (Sample)', address: 'H1, Ananna R/A, Oxygen-Kuwaish Rd', distance: '5.5 km', phone: '+880-31-2550000', mapX: 70, mapY: 32 },
  ],
  Default: [
    { name: 'District Sadar General Hospital (Sample)', address: 'Hospital Road, District Center', distance: '2.8 km', phone: '999 / Local Desk', mapX: 50, mapY: 50 },
    { name: 'Central Emergency Clinic (Sample)', address: 'Main Station Road, Sector 2', distance: '4.1 km', phone: '+880-1700-000999', mapX: 68, mapY: 35 },
  ],
};

export const ENV_SCENARIOS = [
  {
    id: 'env-dhaka-heat',
    district: 'Dhaka',
    titleEn: 'Dhaka – High Heat Risk',
    titleBn: 'ঢাকা – উচ্চ তাপপ্রবাহ ঝুঁকি',
    descEn: 'Elevated afternoon heat index with moderate flood, air, and dengue levels.',
    descBn: 'বিকালে উচ্চ তাপমাত্রা সূচক এবং মাঝারি বন্যা, বায়ু ও ডেঙ্গু ঝুঁকি।',
    risks: {
      heat: { level: 'High', indicator: '41°C Feels Like', expEn: 'Severe daytime heat stress expected.', expBn: 'দিনের বেলায় তীব্র তাপজনিত চাপের সম্ভাবনা।' },
      flood: { level: 'Moderate', indicator: '24 mm/24h', expEn: 'Localized waterlogging possible.', expBn: 'স্বল্পস্থায়ী জলাবদ্ধতা হতে পারে।' },
      air: { level: 'Moderate', indicator: 'AQI 118', expEn: 'Sensitive groups should limit prolonged outdoor exertion.', expBn: 'সংবেদনশীল ব্যক্তিদের দীর্ঘক্ষণ বাইরে থাকা সীমিত করা উচিত।' },
      dengue: { level: 'Moderate', indicator: 'Seasonal Alert', expEn: 'Standing water checks advised.', expBn: 'জমে থাকা পানি পরিষ্কার রাখা উচিত।' },
    },
    recsEn: [
      'Avoid direct sun exposure between 11:00 AM and 4:00 PM.',
      'Drink water regularly even before feeling thirsty.',
      'Wear light, breathable cotton clothing.',
    ],
    recsBn: [
      'সকাল ১১টা থেকে বিকাল ৪টা পর্যন্ত সরাসরি রোদ এড়িয়ে চলুন।',
      'তৃষ্ণা পাওয়ার আগেই নিয়মিত বিশুদ্ধ পানি পান করুন।',
      'হালকা ও আরামদায়ক সুতি পোশাক পরিধান করুন।',
    ],
  },
  {
    id: 'env-ctg-flood',
    district: 'Chattogram',
    titleEn: 'Chattogram – Flood Risk',
    titleBn: 'চট্টগ্রাম – বন্যা ঝুঁকি',
    descEn: 'Heavy coastal rainfall raising flood risk in low-lying areas.',
    descBn: 'ভারী উপকূলীয় বৃষ্টিপাতের কারণে নিম্নাঞ্চলে বন্যার ঝুঁকি বৃদ্ধি।',
    risks: {
      heat: { level: 'Moderate', indicator: '32°C Feels Like', expEn: 'Humid coastal conditions.', expBn: 'আর্দ্র উপকূলীয় আবহাওয়া।' },
      flood: { level: 'High', indicator: '145 mm/24h', expEn: 'High risk of urban flooding and waterlogging.', expBn: 'নগর বন্যা ও জলাবদ্ধতার উচ্চ ঝুঁকি।' },
      air: { level: 'Moderate', indicator: 'AQI 85', expEn: 'Air quality remains acceptable.', expBn: 'বায়ুর মান মোটামুটি গ্রহণযোগ্য।' },
      dengue: { level: 'Moderate', indicator: 'Post-Rain Watch', expEn: 'Clear rainwater containers after rain.', expBn: 'বৃষ্টির পর জমে থাকা পানি ফেলে দিন।' },
    },
    recsEn: [
      'Avoid walking or driving through flooded streets.',
      'Keep emergency contacts, medicines, and drinking water in a dry place.',
      'Boil or purify drinking water if local supply is affected.',
    ],
    recsBn: [
      'প্লাবিত রাস্তা দিয়ে হাঁটা বা গাড়ি চালানো থেকে বিরত থাকুন।',
      'জরুরি যোগাযোগ নম্বর, ওষুধ এবং বিশুদ্ধ পানি শুষ্ক স্থানে রাখুন।',
      'পানি সরবরাহ বিঘ্নিত হলে পানি ফুটিয়ে বা বিশুদ্ধ করে পান করুন।',
    ],
  },
  {
    id: 'env-dhaka-air',
    district: 'Dhaka',
    titleEn: 'Dhaka – Poor Air Quality',
    titleBn: 'ঢাকা – খারাপ বায়ুর মান',
    descEn: 'Elevated PM2.5 particulates creating unhealthy air quality.',
    descBn: 'PM2.5 কণার আধিক্যের কারণে অস্বাস্থ্যকর বায়ুর মান।',
    risks: {
      heat: { level: 'Moderate', indicator: '33°C Feels Like', expEn: 'Warm dry afternoon.', expBn: 'উষ্ণ ও শুষ্ক বিকাল।' },
      flood: { level: 'Low', indicator: '0 mm/24h', expEn: 'No flood risk expected.', expBn: 'বন্যার কোনো ঝুঁকি নেই।' },
      air: { level: 'High', indicator: 'AQI 235', expEn: 'Unhealthy particulate concentration outdoors.', expBn: 'বাইরের বাতাসে অস্বাস্থ্যকর ধূলিকণা।' },
      dengue: { level: 'Moderate', indicator: 'Standard Watch', expEn: 'Use mosquito nets during rest.', expBn: 'বিশ্রামের সময় মশারি ব্যবহার করুন।' },
    },
    recsEn: [
      'Wear a well-fitted mask when commuting outdoors.',
      'Keep windows closed during peak traffic hours.',
      'People with asthma or respiratory conditions should keep inhalers accessible.',
    ],
    recsBn: [
      'বাইরে যাতায়াতের সময় ভালো মানের মাস্ক ব্যবহার করুন।',
      'ব্যস্ত যানজটের সময় ঘরের জানালা বন্ধ রাখুন।',
      'অ্যাজমা বা শ্বাসকষ্ট থাকলে ইনহেলার হাতের কাছে রাখুন।',
    ],
  },
];

export const MEDICINE_EXAMPLES = [
  {
    id: 'med-paracetamol',
    name: 'Paracetamol',
    ingredient: 'Acetaminophen (Paracetamol)',
    useEn: 'Commonly used for mild-to-moderate pain relief and fever reduction.',
    useBn: 'সাধারণত হালকা থেকে মাঝারি ব্যথা এবং জ্বর কমানোর জন্য ব্যবহৃত হয়।',
    precautionsEn: 'Avoid exceeding recommended daily limits or combining with other products containing paracetamol. Consult a doctor if you have liver conditions.',
    precautionsBn: 'দৈনিক নির্ধারিত সীমা অতিক্রম করবেন না এবং লিভারের সমস্যা থাকলে চিকিৎসকের পরামর্শ নিন।',
    sideEffectsEn: 'Generally well tolerated; rare allergic rash or stomach discomfort.',
    sideEffectsBn: 'সাধারণত সহনীয়; কদাচিৎ অ্যালার্জি বা পেটে অস্বস্তি হতে পারে।',
  },
  {
    id: 'med-cetirizine',
    name: 'Cetirizine',
    ingredient: 'Cetirizine Hydrochloride',
    useEn: 'Antihistamine commonly used to relieve allergy symptoms such as sneezing or itching.',
    useBn: 'হাঁচি, চুলকানি বা অ্যালার্জির উপসর্গ উপশমে ব্যবহৃত অ্যান্টিহিস্টামিন।',
    precautionsEn: 'May cause mild drowsiness in some individuals; use caution when driving.',
    precautionsBn: 'কিছু ক্ষেত্রে হালকা ঘুম ভাব হতে পারে; গাড়ি চালানোর সময় সতর্ক থাকুন।',
    sideEffectsEn: 'Mild drowsiness, dry mouth, or fatigue.',
    sideEffectsBn: 'হালকা ঘুম ভাব, মুখ শুকিয়ে যাওয়া বা ক্লান্তি।',
  },
  {
    id: 'med-metformin',
    name: 'Metformin',
    ingredient: 'Metformin Hydrochloride',
    useEn: 'Commonly prescribed to help manage blood sugar levels in type 2 diabetes.',
    useBn: 'টাইপ ২ ডায়াবেটিসে রক্তের শর্করা নিয়ন্ত্রণে সাধারণত ব্যবহৃত হয়।',
    precautionsEn: 'Requires ongoing medical supervision. Inform your doctor before any imaging procedure or if experiencing severe dehydration.',
    precautionsBn: 'নিয়মিত চিকিৎসকের তত্ত্বাবধান প্রয়োজন। তীব্র পানিশূন্যতা হলে চিকিৎসককে জানান।',
    sideEffectsEn: 'Mild nausea, stomach upset, or appetite changes, especially when starting.',
    sideEffectsBn: 'শুরুতে হালকা বমি ভাব, পেট খারাপ বা ক্ষুধামন্দা হতে পারে।',
  },
];

export const SAMPLE_PHARMACIES = [
  { id: 'ph-1', name: 'Lazz Pharma – Kalabagan (Sample)', address: '63/A Lake Circus, Kalabagan, Dhaka', phone: '+880-2-9110864', hours: 'Open 24 Hours (Sample)', mapX: 35, mapY: 46 },
  { id: 'ph-2', name: 'Tamanna Pharmacy (Sample)', address: 'House 12, Road 27, Dhanmondi, Dhaka', phone: '+880-1711-000112', hours: '8:00 AM – 11:30 PM (Sample)', mapX: 58, mapY: 62 },
  { id: 'ph-3', name: 'Arogga Care Point (Sample)', address: 'Plot 14, Gulshan Avenue, Dhaka', phone: '+880-1800-000224', hours: '9:00 AM – 11:00 PM (Sample)', mapX: 76, mapY: 30 },
];

export const FAMILY_EXAMPLES = [
  {
    id: 'fam-emergency',
    titleEn: 'Emergency Alert Sharing',
    titleBn: 'জরুরি সতর্কতা শেয়ারিং',
    descEn: 'Demonstrate sharing an immediate emergency alert with a linked family caregiver.',
    descBn: 'লিংক করা পারিবারিক যত্নকারীর সাথে তাৎক্ষণিক জরুরি সতর্কতা শেয়ারিং দেখুন।',
    category: 'emergencyAlerts',
    payloadEn: 'Simulated Alert Sent to Caregiver (Rahima Begum): "Emergency Assistance triggered. Please check in."',
    payloadBn: 'যত্নকারীকে (রহিমা বেগম) পাঠানো সিমুলেটেড সতর্কতা: "জরুরি সহায়তা চালু হয়েছে। অনুগ্রহ করে যোগাযোগ করুন।"',
  },
  {
    id: 'fam-health',
    titleEn: 'Health Update Sharing',
    titleBn: 'স্বাস্থ্য আপডেট শেয়ারিং',
    descEn: 'Demonstrate sharing a consented summary update after a symptom check.',
    descBn: 'উপসর্গ যাচাইয়ের পর সম্মতি-ভিত্তিক সারসংক্ষেপ আপডেট শেয়ারিং দেখুন।',
    category: 'healthUpdates',
    payloadEn: 'Simulated Update Sent: "Symptom check completed (See a Doctor Soon). Rest & hydration advised."',
    payloadBn: 'পাঠানো সিমুলেটেড আপডেট: "উপসর্গ যাচাই সম্পন্ন (শীঘ্রই ডাক্তার দেখান)। বিশ্রাম ও পানি পানের পরামর্শ।"',
  },
  {
    id: 'fam-medicine',
    titleEn: 'Medicine Reminder Sharing',
    titleBn: 'ওষুধের রিমাইন্ডার শেয়ারিং',
    descEn: 'Demonstrate notifying a family member about a scheduled medicine reminder.',
    descBn: 'নির্ধারিত ওষুধের রিমাইন্ডার সম্পর্কে পরিবারের সদস্যকে জানানোর নমুনা দেখুন।',
    category: 'medicineReminders',
    payloadEn: 'Simulated Reminder Status Shared: "Evening medicine reminder acknowledged at 8:00 PM."',
    payloadBn: 'শেয়ার করা সিমুলেটেড রিমাইন্ডার: "রাত ৮:০০ টার ওষুধের রিমাইন্ডার সম্পন্ন হয়েছে।"',
  },
];

export const PRIVACY_EXAMPLES = [
  {
    id: 'priv-weather',
    titleEn: 'Weather Request',
    titleBn: 'আবহাওয়া অনুরোধ',
    descEn: 'District: Dhaka, Name: Rahim, Age: 45, Condition: Diabetes.',
    descBn: 'জেলা: ঢাকা, নাম: রহিম, বয়স: ৪৫, অবস্থা: ডায়াবেটিস।',
    purpose: 'Fetch district-level weather forecast',
    requiresLocation: false,
    incoming: [
      { field: 'District', value: 'Dhaka', classification: 'Restricted', allowed: true },
      { field: 'Name', value: 'Rahim', classification: 'Sensitive', allowed: false },
      { field: 'Age', value: '45', classification: 'Sensitive', allowed: false },
      { field: 'Health Condition', value: 'Diabetes', classification: 'Sensitive', allowed: false },
    ],
    sanitizedPayload: { district: 'Dhaka', scope: 'public_weather' },
    explanationEn: 'Only the generalized District field is permitted for weather lookup. Name, Age, and Health Condition are stripped locally.',
    explanationBn: 'আবহাওয়া তথ্যের জন্য শুধুমাত্র জেলা অনুমোদিত। নাম, বয়স ও স্বাস্থ্য তথ্য লোকালভাবে ব্লক করা হয়েছে।',
  },
  {
    id: 'priv-maps',
    titleEn: 'Maps Request',
    titleBn: 'মানচিত্র (Maps) অনুরোধ',
    descEn: 'Exact location, Name, Phone number for nearby hospital directions.',
    descBn: 'নিকটস্থ হাসপাতালের দিকনির্দেশনার জন্য সঠিক অবস্থান, নাম ও ফোন নম্বর।',
    purpose: 'Find nearby hospital directions',
    requiresLocation: true,
    incoming: [
      { field: 'Approximate Coordinates', value: '23.746° N, 90.376° E (Permitted)', classification: 'Restricted', allowed: true },
      { field: 'Name', value: 'Rahim', classification: 'Sensitive', allowed: false },
      { field: 'Phone Number', value: '+880-17XX-XXXXXX', classification: 'Sensitive', allowed: false },
    ],
    sanitizedPayload: { locationPermission: 'granted_session_only', query: 'nearest_hospital' },
    explanationEn: 'Location permission is explicitly required for map directions. Personal identity fields (Name, Phone) are blocked.',
    explanationBn: 'মানচিত্রের জন্য লোকেশন অনুমতি প্রয়োজন। নাম ও ফোন নম্বরের মতো ব্যক্তিগত তথ্য ব্লক করা হয়েছে।',
  },
  {
    id: 'priv-env',
    titleEn: 'Environmental Risk Request',
    titleBn: 'পরিবেশগত ঝুঁকি অনুরোধ',
    descEn: 'District: Dhaka, Health condition: Asthma, Age: 65.',
    descBn: 'জেলা: ঢাকা, স্বাস্থ্য অবস্থা: অ্যাজমা, বয়স: ৬৫।',
    purpose: 'District-level environmental risk lookup',
    requiresLocation: false,
    incoming: [
      { field: 'District', value: 'Dhaka', classification: 'Restricted', allowed: true },
      { field: 'Health Condition', value: 'Asthma', classification: 'Sensitive', allowed: false },
      { field: 'Age', value: '65', classification: 'Sensitive', allowed: false },
    ],
    sanitizedPayload: { district: 'Dhaka', metrics: ['heat', 'flood', 'air', 'dengue'] },
    explanationEn: 'Environmental risk is queried at District level only. Personalization with Asthma and Age happens locally on your device.',
    explanationBn: 'পরিবেশগত ঝুঁকি কেবল জেলা পর্যায়ে অনুসন্ধান করা হয়। অ্যাজমা ও বয়স দিয়ে সতর্কতা তৈরি হয় আপনার ডিভাইসেই।',
  },
];
