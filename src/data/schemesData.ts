import { Scheme, DocumentItem, MandiPrice } from '../types';

export const DISTRICTS_KARNATAKA = [
  "Bengaluru Rural", "Bengaluru Urban", "Belagavi", "Ballari", "Bidar",
  "Chamarajanagar", "Chikkaballapura", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada",
  "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri",
  "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya",
  "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru",
  "Udupi", "Uttara Kannada", "Vijayapura", "Yadgir", "Bagalkot", "Vijayanagara"
];

export const KARNATAKA_DISTRICT_TALUKS: Record<string, string[]> = {
  "Mysuru": ["Mysuru", "Nanjangud", "Hunsur", "K.R. Nagar", "H.D. Kote", "Periyapatna", "T. Narsipur"],
  "Mandya": ["Mandya", "Maddur", "Malavalli", "Srirangapatna", "Pandavapura", "Nagamangala", "K.R. Pet"],
  "Bengaluru Urban": ["Anekal", "Bengaluru South", "Bengaluru North", "Bengaluru East", "Yelahanka"],
  "Bengaluru Rural": ["Devanahalli", "Doddaballapura", "Nelamangala", "Hoskote"],
  "Belagavi": ["Belagavi", "Bailhongal", "Chikkodi", "Gokak", "Kagwad", "Khanapur", "Raybag", "Savadatti", "Ramdurg", "Athani", "Hukkeri"],
  "Tumakuru": ["Tumakuru", "Gubbi", "Koratagere", "Madhugiri", "Pavagada", "Sira", "Tiptur", "Kunigal", "Challakere", "C.N. Halli"],
  "Hassan": ["Hassan", "Arsikere", "Channarayapatna", "Belur", "Alur", "Sakleshpur", "Arkalgud"],
  "Shivamogga": ["Shivamogga", "Bhadravathi", "Sagara", "Shikaripura", "Soraba", "Thirthahalli", "Hosanagara"],
  "Dakshina Kannada": ["Mangaluru", "Bantwal", "Puttur", "Sullia", "Belthangady", "Moodbidri"],
  "Dharwad": ["Dharwad", "Hubballi", "Navalgund", "Kundgol", "Kalghatgi"],
  "Kalaburagi": ["Kalaburagi", "Aland", "Chincholi", "Chittapur", "Jevargi", "Sedam", "Afzalpur"],
  "Ballari": ["Ballari", "Hospet", "Sandur", "Kudligi", "Siruguppa"],
  "Vijayapura": ["Vijayapura", "Basavan Bagewadi", "Indi", "Muddebihal", "Sindgi"],
  "Raichur": ["Raichur", "Manvi", "Sindhanur", "Devadurga", "Lingsugur"],
  "Bidar": ["Bidar", "Bhalki", "Basavakalyan", "Humnabad", "Aurad"],
  "Udupi": ["Udupi", "Karkala", "Kundapura", "Byndoor"],
  "Uttara Kannada": ["Karwar", "Kumta", "Sirsi", "Siddapur", "Yellapur", "Haliyal", "Joida", "Bhatkal", "Ankola", "Dandeli"],
  "Chikkamagaluru": ["Chikkamagaluru", "Kadur", "Koppa", "Narasimharajapura", "Sringeri", "Mudigere", "Ajjampura"],
  "Chamarajanagar": ["Chamarajanagar", "Gundlupet", "Yelandur", "Kollegal"],
  "Ramanagara": ["Ramanagara", "Channapatna", "Kanakapura", "Magadi"],
  "Kolar": ["Kolar", "Bangarapet", "Malur", "Mulbagal", "Srinivaspur"],
  "Kodagu": ["Madikeri", "Virajpet", "Somwarpet"],
  "Koppal": ["Koppal", "Gangavathi", "Yelburga", "Kushtagi"],
  "Gadag": ["Gadag-Betageri", "Ron", "Shirhatti", "Mundargi", "Nargund"],
  "Haveri": ["Haveri", "Ranebennur", "Byadgi", "Hirekerur", "Shiggaon", "Savanur", "Rattihalli"],
  "Chitradurga": ["Chitradurga", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru", "Challakere"],
  "Chikkaballapura": ["Chikkaballapura", "Bagepalli", "Gauribidanur", "Gudibanda", "Sidlaghatta", "Chintamani"],
  "Yadgir": ["Yadgir", "Shorapur", "Shahpur", "Gurmitkal"],
  "Bagalkot": ["Bagalkot", "Badami", "Hunagund", "Jamkhandi", "Mudhol", "Bilagi"],
  "Vijayanagara": ["Hospet", "Harapanahalli", "Hagaribommanahalli", "Kotturu", "Hoovina Hadagali", "Kudligi"]
};

export const CROPS_LIST = [
  "Sugarcane / ಕಬ್ಬು",
  "Arecanut / ಅಡಿಕೆ",
  "Coconut / ತೆಂಗು",
  "Coffee / ಕಾಫಿ",
  "Turmeric / ಅರಿಶಿನ",
  "Pulses (Toor/Green Gram) / ತೊಗರಿ/ಹೆಸರುಕಾಳು",
  "Groundcat / ಶೇಂಗಾ (ಕಡಲೆಕಾಯಿ)",
  "Horticulture / ತೋಟಗಾರಿಕೆ ಬೆಳೆಗಳು"
];

export const INITIAL_DOCUMENTS: DocumentItem[] = [
  {
    id: 'aadhaar',
    nameEn: 'Aadhaar Card',
    nameKn: 'ಆಧಾರ್ ಕಾರ್ಡ್',
    descriptionEn: 'Mandatory identity proof linked with active mobile number.',
    descriptionKn: 'ಸಕ್ರಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಜೋಡಿಸಲಾದ ಕಡ್ಡಾಯ ಗುರುತಿನ ಪುರಾವೆ.',
    status: 'uploaded',
    fileUrl: '#'
  },
  {
    id: 'rtc',
    nameEn: 'RTC / Pahani (Land Record)',
    nameKn: 'ಆರ್.ಟಿ.ಸಿ / ಪಹಣಿ (ಜಮೀನು ದಾಖಲೆ)',
    descriptionEn: 'Record of Rights, Tenancy and Crops from Bhoomi online.',
    descriptionKn: 'ಭೂಮಿ ಆನ್‌ಲೈನ್‌ನಿಂದ ಹಕ್ಕುಗಳು, ಗುತ್ತಿಗೆ ಮತ್ತು ಬೆಳೆಗಳ ದಾಖಲೆ.',
    status: 'uploaded',
    fileUrl: '#'
  },
  {
    id: 'bank',
    nameEn: 'Bank Passbook (Aadhaar Seeded)',
    nameKn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್ ಬುಕ್ (ಆಧಾರ್ ಜೋಡಣೆ)',
    descriptionEn: 'Savings account details for Direct Benefit Transfer (DBT).',
    descriptionKn: 'ನೇರ ಲಾಭ ವರ್ಗಾವಣೆಗಾಗಿ (DBT) ಉಳಿತಾಯ ಖಾತೆ ವಿವರಗಳು.',
    status: 'uploaded',
    fileUrl: '#'
  },
  {
    id: 'survey',
    nameEn: 'Survey Map / Land Deed',
    nameKn: 'ಸರ್ವೆ ನಕ್ಷೆ / ಭೂಮಿ ಕಾಗದ ಪತ್ರ',
    descriptionEn: 'Property map and ownership deed for verification.',
    descriptionKn: 'ಪರಿಶೀಲನೆಗಾಗಿ ಆಸ್ತಿ ನಕ್ಷೆ ಮತ್ತು ಮಾಲೀಕತ್ವದ ವಿಲೇವಾರಿ ಪತ್ರ.',
    status: 'pending'
  },
  {
    id: 'caste',
    nameEn: 'Caste & Income Certificate (If applicable)',
    nameKn: 'ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)',
    descriptionEn: 'Required for reserved category & SC/ST specific subsidies.',
    descriptionKn: 'ಮೀಸಲು ವರ್ಗ ಮತ್ತು ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ವಿಶೇಷ ಸಬ್ಸಿಡಿಗಳಿಗೆ ಅಗತ್ಯ.',
    status: 'pending'
  }
];

export const SCHEMES_DATABASE: Scheme[] = [
  {
    id: 'pm-kisan',
    titleEn: 'PM-KISAN Samman Nidhi',
    titleKn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN)',
    category: 'Central',
    providerEn: 'Government of India',
    providerKn: 'ಭಾರತ ಸರ್ಕಾರ',
    benefitEn: '₹6,000 per year in 3 equal installments of ₹2,000 directly to bank accounts.',
    benefitKn: 'ವರ್ಷಕ್ಕೆ ₹6,000 ನೇರವಾಗಿ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ₹2,000 ರ 3 ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ.',
    descriptionEn: 'Financial support to all landholding farmer families across the country to supplement financial needs for procuring agricultural inputs.',
    descriptionKn: 'ಕೃಷಿ ಒಳಹರಿವುಗಳನ್ನು ಖರೀದಿಸಲು ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ಯೋಜನೆ.',
    deadline: '2026-12-31',
    eligibilityEn: [
      'All landholding farmers with cultivable land.',
      'Must have Aadhaar seeded bank account.',
      'Excludes institutional landholders and income tax payees.'
    ],
    eligibilityKn: [
      'ಸಾಮರ್ಥ್ಯವಿರುವ ಕೃಷಿ ಭೂಮಿ ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತರು.',
      'ಆಧಾರ್ ಜೋಡಣೆಗೊಂಡ ಬ್ಯಾಂಕ್ ಖಾತೆ ಕಡ್ಡಾಯ.',
      'ಸಂಸ್ಥೆಗಳ ಮಾಲೀಕರು ಮತ್ತು ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.'
    ],
    documents: ['aadhaar', 'rtc', 'bank'],
    officialLink: 'https://pmkisan.gov.in',
    stepsEn: [
      'Visit the PM-KISAN official portal or nearest Gram One / CSC center.',
      'Click on "New Farmer Registration" and enter Aadhaar number.',
      'Fill in land details matching your RTC (Pahani).',
      'Submit verification documents and get acknowledgement number.'
    ],
    stepsKn: [
      'PM-KISAN ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಅಥವಾ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ / CSC ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.',
      '"ಹೊಸ ರೈತ ನೋಂದಣಿ" ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತು ಆಧಾರ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      'ನಿಮ್ಮ ಪಹಣಿ (RTC) ಗೆ ಅನುಗುಣವಾಗಿ ಜಮೀನು ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
      'ಪರಿಶೀಲನಾ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಿ ಮತ್ತು ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಪಡೆಯಿರಿ.'
    ],
    tags: ['Income Support', 'Direct Benefit', 'Central Scheme'],
    featured: true
  },
  {
    id: 'raitha-siri',
    titleEn: 'Raitha Siri Millet Incentive Scheme',
    titleKn: 'ರೈತ ಸಿರಿ ಸಿರಿಧಾನ್ಯ ಪ್ರೋತ್ಸಾಹ ಯೋಜನೆ',
    category: 'State',
    providerEn: 'Govt of Karnataka (Agriculture Dept)',
    providerKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ (ಕೃಷಿ ಇಲಾಖೆ)',
    benefitEn: '₹10,000 per hectare incentive for farmers cultivating millets (Ragi, Jowar, Navane, etc.).',
    benefitKn: 'ಸಿರಿಧಾನ್ಯಗಳಾದ (ರಾಗಿ, ಜೋಳ, ನವಣೆ ಇತ್ಯಾದಿ) ಬೆಳೆಯುವ ರೈತರಿಗೆ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ₹10,000 ಪ್ರೋತ್ಸಾಹಧನ.',
    descriptionEn: 'Promoting nutritional millet crops in Karnataka by providing direct financial incentive to growers.',
    descriptionKn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಸಿರಿಧಾನ್ಯ ಬೆಳೆಯುವ ರೈತರಿಗೆ ಪ್ರೋತ್ಸಾಹಧನ ನೀಡಿ ಪ್ರೋತ್ಸಾಹಿಸುವುದು.',
    deadline: '2026-11-15',
    eligibilityEn: [
      'Must be a resident of Karnataka.',
      'Must cultivate millets (Ragi, Sorghum/Jowar, Little Millet, etc.) on owned land.',
      'Valid RTC showing millet cultivation.'
    ],
    eligibilityKn: [
      'ಕರ್ನಾಟಕದ ನಿವಾಸಿಯಾಗಿರಬೇಕು.',
      'ಸ್ವಂತ ಜಮೀನಿನಲ್ಲಿ ಸಿರಿಧಾನ್ಯಗಳನ್ನು (ರಾಗಿ, ಜೋಳ ಇತ್ಯಾದಿ) ಬೆಳೆಯುತ್ತಿರಬೇಕು.',
      'ಸಿರಿಧಾನ್ಯ ಬೆಳೆ ನಮೂದಾಗಿರುವ ಮಾನ್ಯ RTC ಇರಬೇಕು.'
    ],
    documents: ['aadhaar', 'rtc', 'bank'],
    officialLink: 'https://raitamitra.karnataka.gov.in',
    stepsEn: [
      'Apply during Kharif/Rabi season through Raitha Samparka Kendra (RSK).',
      'Submit land documents and sowing certificate.',
      'Agricultural officer inspects crop and verifies data.',
      'Amount credited via DBT to bank account.'
    ],
    stepsKn: [
      'ಮಳೆಗಾಲ / ಹಿಂಗಾರು ಹಂಗಾಮಿನಲ್ಲಿ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ (RSK) ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಜಮೀನು ದಾಖಲೆಗಳು ಮತ್ತು ಬಿತ್ತನೆ ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸಿ.',
      'ಕೃಷಿ ಅಧಿಕಾರಿಗಳು ಬೆಳೆ ಪರಿಶೀಲನೆ ನಡೆಸುತ್ತಾರೆ.',
      'ನೇರ ಲಾಭ ವರ್ಗಾವಣೆ (DBT) ಮೂಲಕ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹಣ ಜಮೆ.'
    ],
    tags: ['Millets', 'Ragi', 'Karnataka State', 'Subsidies'],
    featured: true
  },
  {
    id: 'krishi-bhagya',
    titleEn: 'Krishi Bhagya (Farm Ponds & Micro-Irrigation)',
    titleKn: 'ಕೃಷಿ ಭಾಗ್ಯ (ಕೃಷಿ ಹೊಂಡ ಮತ್ತು ಸೂಕ್ಷ್ಮ ನೀರಾವರಿ)',
    category: 'Equipment',
    providerEn: 'Govt of Karnataka',
    providerKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    benefitEn: 'Up to 80-90% subsidy for constructing farm ponds, polyhouses, diesel pump sets, and drip irrigation.',
    benefitKn: 'ಕೃಷಿ ಹೊಂಡ ನಿರ್ಮಾಣ, ಪಾಲಿಹೌಸ್, ಡೀಸೆಲ್ ಪಂಪ್‌ಸೆಟ್ ಮತ್ತು ಹನಿ ನೀರಾವರಿಗೆ ಶೇ. 80-90 ರವರೆಗೆ ಸಬ್ಸಿಡಿ.',
    descriptionEn: 'Water conservation and efficient utilization scheme for dryland farmers to secure crops against monsoon failure.',
    descriptionKn: 'ಮಳೆ ಆಶ್ರಿತ ರೈತರಿಗೆ ಮಳೆನೀರು ಸಂಗ್ರಹಣೆ ಹಾಗೂ ಹನಿ ನೀರಾವರಿ ಸೌಲಭ್ಯ ಕಲ್ಪಿಸುವ ಯೋಜನೆ.',
    deadline: '2026-10-30',
    eligibilityEn: [
      'Dryland / rainfed farmers in Karnataka.',
      'Minimum 1 to 2 acres of contiguous land ownership.',
      'Priority for small, marginal, and SC/ST farmers.'
    ],
    eligibilityKn: [
      'ಕರ್ನಾಟಕದ ಮಳೆ ಆಶ್ರಿತ ರೈತರು.',
      'ಕನಿಷ್ಠ 1 ರಿಂದ 2 ಎಕರೆ ನಿರಂತರ ಜಮೀನು ಮಾಲೀಕತ್ವ.',
      'ಸಣ್ಣ, ಅತಿ ಸಣ್ಣ ಹಾಗೂ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ರೈತರಿಗೆ ಆದ್ಯತೆ.'
    ],
    documents: ['aadhaar', 'rtc', 'bank', 'survey', 'caste'],
    officialLink: 'https://raitamitra.karnataka.gov.in',
    stepsEn: [
      'Submit application at District Joint Director of Agriculture office or online portal.',
      'Technical feasibility survey conducted by engineers.',
      'Approval granted and execution initiated with departmental guidance.'
    ],
    stepsKn: [
      'ಜಿಲ್ಲಾ ಜಂಟಿ ಕೃಷಿ ನಿರ್ದೇಶಕರ ಕಚೇರಿಯಲ್ಲಿ ಅಥವಾ ಆನ್‌ಲೈನ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ಇಂಜಿನಿಯರ್‌ಗಳಿಂದ ತಾಂತ್ರಿಕ ಕಾರ್ಯಸಾಧ್ಯತಾ ಸಮೀಕ್ಷೆ.',
      'ಅನುಮೋದನೆ ಪಡೆದು ಇಲಾಖೆಯ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಹೊಂಡ ಅಥವಾ ನೀರಾವರಿ ಅಳವಡಿಕೆ.'
    ],
    tags: ['Water Conservation', 'Drip Irrigation', 'Farm Ponds'],
    featured: true
  },
  {
    id: 'krishi-yantra-dhare',
    titleEn: 'Krishi Yantra Dhare (Custom Hiring Centers)',
    titleKn: 'ಕೃಷಿ ಯಂತ್ರಧಾರೆ (ಯಂತ್ರೋಪಕರಣ ಬಾಡಿಗೆ ಕೇಂದ್ರಗಳು)',
    category: 'Equipment',
    providerEn: 'Karnataka Agriculture Dept & NGOs',
    providerKn: 'ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ ಮತ್ತು ಪಾಲುದಾರರು',
    benefitEn: 'Access to modern machinery (Tractors, Cultivators, Harvesters, Power Tillers) at highly subsidized rental rates.',
    benefitKn: 'ಟ್ರಾಕ್ಟರ್, ಕಲ್ಟಿವೇಟರ್, ಕೊಯ್ಲು ಯಂತ್ರಗಳಂತಹ ಆಧುನಿಕ ಯಂತ್ರೋಪಕರಣಗಳು ಕಡಿಮೆ ಬಾಡಿಗೆ ದರದಲ್ಲಿ ಲಭ್ಯ.',
    descriptionEn: 'Hobli-level rental centers providing high-tech farm equipment so small farmers can afford mechanized farming.',
    descriptionKn: 'ಸಣ್ಣ ರೈತರಿಗೆ ಯಂತ್ರೋಪಕರಣಗಳ ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ಹೋಬಳಿ ಮಟ್ಟದಲ್ಲಿ ಬಾಡಿಗೆ ಕೇಂದ್ರಗಳು.',
    deadline: '2027-03-31',
    eligibilityEn: [
      'All Karnataka farmers, especially small and marginal holders.',
      'Booking in advance through local Yantra Dhare center.'
    ],
    eligibilityKn: [
      'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ರೈತರು, ವಿಶೇಷವಾಗಿ ಸಣ್ಣ ಮತ್ತು ಅತಿ ಸಣ್ಣ ರೈತರು.',
      'ಸ್ಥಳೀಯ ಯಂತ್ರಧಾರೆ ಕೇಂದ್ರದ ಮೂಲಕ ಮುಂಗಡ ಬುಕಿಂಗ್.'
    ],
    documents: ['aadhaar', 'rtc'],
    officialLink: 'https://raitamitra.karnataka.gov.in',
    stepsEn: [
      'Contact your hobli Yantra Dhare center or call helpline.',
      'Provide crop and land details to book equipment for specific dates.',
      'Pay nominal subsidized rental fee and utilize machinery.'
    ],
    stepsKn: [
      'ನಿಮ್ಮ ಹೋಬಳಿಯ ಯಂತ್ರಧಾರೆ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಹೆಲ್ಪ್‌ಲೈನ್‌ಗೆ ಕರೆ ಮಾಡಿ.',
      'ನಿರ್ದಿಷ್ಟ ದಿನಾಂಕಗಳಿಗೆ ಯಂತ್ರಗಳನ್ನು ಬುಕ್ ಮಾಡಲು ಜಮೀನು ವಿವರ ನೀಡಿ.',
      'ನಾಮಮಾತ್ರದ ಸಬ್ಸಿಡಿ ಬಾಡಿಗೆ ಪಾವತಿಸಿ ಯಂತ್ರ ಬಳಸಿ.'
    ],
    tags: ['Machinery', 'Tractors', 'Subsidized Rent'],
    featured: false
  },
  {
    id: 'pm-fasal-bima',
    titleEn: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    titleKn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (ಬೆಳೆ ವಿಮೆ)',
    category: 'Insurance',
    providerEn: 'Ministry of Agriculture & Farmers Welfare',
    providerKn: 'ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ',
    benefitEn: 'Comprehensive risk insurance for crops against natural calamities, pests, and unseasonal rains with low premium (1.5% to 2%).',
    benefitKn: 'ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳು, ಕೀಟಬಾಧೆ ಹಾಗೂ ಅತಿವೃಷ್ಟಿಯಿಂದ ಬೆಳೆ ನಷ್ಟವಾದರೆ ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಸಮಗ್ರ ವಿಮೆ.',
    descriptionEn: 'Financial protection to farmers against crop loss due to non-preventable natural risks from sowing to post-harvest.',
    descriptionKn: 'ಬಿತ್ತನೆಯಿಂದ ಕೊಯ್ಲು ವರೆಗಿನ ನೈಸರ್ಗಿಕ ವಿಕೋಪಗಳಿಂದ ಬೆಳೆ ನಷ್ಟಕ್ಕೆ ಆರ್ಥಿಕ ರಕ್ಷಣೆ.',
    deadline: '2026-07-31',
    eligibilityEn: [
      'All farmers growing notified crops in notified areas including sharecroppers and tenant farmers.',
      'Mandatory for loanee farmers availing crop loans.'
    ],
    eligibilityKn: [
      'ಸೂಚಿಸಲ್ಪಟ್ಟ ಪ್ರದೇಶಗಳಲ್ಲಿ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು, ಗುತ್ತಿಗೆ ರೈತರು.',
      'ಬೆಳೆ ಸಾಲ ಪಡೆದ ರೈತರಿಗೆ ಕಡ್ಡಾಯ.'
    ],
    documents: ['aadhaar', 'rtc', 'bank'],
    officialLink: 'https://pmfby.gov.in',
    stepsEn: [
      'Enroll via National Crop Insurance Portal, bank branch, or Common Service Center (CSC).',
      'Submit crop sowing certificate and land ownership details.',
      'Pay farmer share of premium.'
    ],
    stepsKn: [
      'ರಾಷ್ಟ್ರೀಯ ಬೆಳೆ ವಿಮೆ ಪೋರ್ಟಲ್, ಬ್ಯಾಂಕ್ ಶಾಖೆ ಅಥವಾ CSC ಮೂಲಕ ನೋಂದಾಯಿಸಿ.',
      'ಬೆಳೆ ಬಿತ್ತನೆ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಜಮೀನು ದಾಖಲೆ ಸಲ್ಲಿಸಿ.',
      'ರೈತರ ಪಾಲಿನ ಪ್ರೀಮಿಯಂ ಮೊತ್ತವನ್ನು ಪಾವತಿಸಿ.'
    ],
    tags: ['Crop Insurance', 'Risk Cover', 'Central Scheme'],
    featured: true
  },
  {
    id: 'kisan-credit-card',
    titleEn: 'Kisan Credit Card (KCC) Loan Scheme',
    titleKn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC) ಸಾಲ ಯೋಜನೆ',
    category: 'Financial',
    providerEn: 'Commercial Banks / NABARD',
    providerKn: 'ವಾಣಿಜ್ಯ ಬ್ಯಾಂಕ್‌ಗಳು / ನಬಾರ್ಡ್',
    benefitEn: 'Short-term credit up to ₹3 Lakhs at subsidized interest rate of 4% per annum for timely repayers.',
    benefitKn: 'ಸಕಾಲದಲ್ಲಿ ಮರುಪಾವತಿಸುವ ರೈತರಿಗೆ ವಾರ್ಷಿಕ ಶೇ. 4 ರ ಕಡಿಮೆ ಬಡ್ಡಿದರದಲ್ಲಿ ₹3 ಲಕ್ಷದವರೆಗೆ ಅಲ್ಪಾವಧಿ ಸಾಲ.',
    descriptionEn: 'Adequate and timely credit support from the banking system to farmers for cultivation and other agricultural needs.',
    descriptionKn: 'ಕೃಷಿ ಅವಶ್ಯಕತೆಗಳು ಮತ್ತು ಒಳಹರಿವಿಗೆ ಬ್ಯಾಂಕ್‌ಗಳಿಂದ ಸುಲಭ ಹಾಗೂ ಸಕಾಲಿಕ ಸಾಲ ಸೌಲಭ್ಯ.',
    deadline: '2026-12-31',
    eligibilityEn: [
      'All owner cultivators, tenant farmers, and sharecroppers.',
      'Self Help Groups (SHGs) or Joint Liability Groups (JLGs) of farmers.'
    ],
    eligibilityKn: [
      'ಎಲ್ಲಾ ಸ್ವಂತ ಜಮೀನು ಹೊಂದಿರುವ ರೈತರು, ಗುತ್ತಿಗೆ ರೈತರು.',
      'ರೈತರ ಸ್ವಸಹಾಯ ಸಂಘಗಳು ಅಥವಾ ಜಂಟಿ ಜವಾಬ್ದಾರಿ ಗುಂಪುಗಳು.'
    ],
    documents: ['aadhaar', 'rtc', 'bank', 'survey'],
    officialLink: 'https://www.nabard.org',
    stepsEn: [
      'Download KCC application form or visit local cooperative/commercial bank.',
      'Submit land documents (RTC) and identity proof.',
      'Bank sanctions credit limit and issues KCC Rupay debit card.'
    ],
    stepsKn: [
      'KCC ಅರ್ಜಿ ನಮೂನೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಭೇಟಿ ನೀಡಿ.',
      'ಜಮೀನು ದಾಖಲೆಗಳು (RTC) ಮತ್ತು ಗುರುತಿನ ಪುರಾವೆ ಸಲ್ಲಿಸಿ.',
      'ಬ್ಯಾಂಕ್ ಸಾಲ ಮಿತಿ ಮಂಜೂರು ಮಾಡಿ KCC ರೂಪೇ ಕಾರ್ಡ್ ನೀಡುತ್ತದೆ.'
    ],
    tags: ['Credit', 'Low Interest', 'Bank Loan'],
    featured: false
  },
  {
    id: 'bhoochetana',
    titleEn: 'Bhoochetana Soil Health & Micronutrients',
    titleKn: 'ಭೂಚೇತನ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳ ಯೋಜನೆ',
    category: 'State',
    providerEn: 'Karnataka Agriculture Dept & ICRISAT',
    providerKn: 'ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ',
    benefitEn: 'Subsidized gypsum, micronutrients, bio-fertilizers, and soil testing kits to restore soil fertility.',
    benefitKn: 'ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಹೆಚ್ಚಿಸಲು ಸಬ್ಸಿಡಿ ದರದಲ್ಲಿ ಜಿಪ್ಸಂ, ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು ಮತ್ತು ಮಣ್ಣು ಪರೀಕ್ಷೆ.',
    descriptionEn: 'Science-led watershed and soil management initiative to increase crop productivity across Karnataka districts.',
    descriptionKn: 'ರಾಜ್ಯದಾದ್ಯಂತ ಬೆಳೆ ಉತ್ಪಾದಕತೆ ಹೆಚ್ಚಿಸಲು ವೈಜ್ಞಾನಿಕ ಮಣ್ಣು ನಿರ್ವಹಣಾ ಕಾರ್ಯಕ್ರಮ.',
    deadline: '2026-11-30',
    eligibilityEn: [
      'All farmers in Karnataka willing to test soil and adopt balanced nutrition.'
    ],
    eligibilityKn: [
      'ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿ ಸಮತೋಲಿತ ಪೋಷಕಾಂಶ ಬಳಸಲು ಇಚ್ಛಿಸುವ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ರೈತರು.'
    ],
    documents: ['aadhaar', 'rtc'],
    officialLink: 'https://raitamitra.karnataka.gov.in',
    stepsEn: [
      'Collect soil sample from your farm and submit to local Raitha Samparka Kendra.',
      'Get Soil Health Card with fertilizer recommendations.',
      'Purchase subsidized inputs from RSK.'
    ],
    stepsKn: [
      'ನಿಮ್ಮ ಜಮೀನಿನ ಮಣ್ಣಿನ ಮಾದರಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರಕ್ಕೆ ನೀಡಿ.',
      'ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳೊಂದಿಗೆ ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.',
      'RSK ನಿಂದ ಸಬ್ಸಿಡಿ ಒಳಹರಿವುಗಳನ್ನು ಖರೀದಿಸಿ.'
    ],
    tags: ['Soil Health', 'Fertilizers', 'State Scheme'],
    featured: false
  },
  {
    id: 'enam-market',
    titleEn: 'e-NAM National Agricultural Market',
    titleKn: 'ಇ-ನಾಮ್ ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ ಪೋರ್ಟಲ್',
    category: 'Central',
    providerEn: 'SFAC, Ministry of Agriculture, Govt of India',
    providerKn: 'ಭಾರತ ಸರ್ಕಾರ',
    benefitEn: 'Online trading platform connecting Karnataka APMCs with national buyers for transparent bidding and better prices.',
    benefitKn: 'ರಾಜ್ಯದ ಎಪಿಎಂಸಿಗಳನ್ನು ರಾಷ್ಟ್ರೀಯ ಮಾರುಕಟ್ಟೆಯೊಂದಿಗೆ ಜೋಡಿಸಿ ಉತ್ತಮ ಬೆಲೆ ಮತ್ತು ಪಾರದರ್ಶಕ ಬಿಡ್ಡಿಂಗ್.',
    descriptionEn: 'Pan-India electronic trading portal for agricultural commodities creating a unified national market.',
    descriptionKn: 'ಕೃಷಿ ಉತ್ಪನ್ನಗಳಿಗೆ ದೇಶಾದ್ಯಂತ ಏಕರೂಪ ಹಾಗೂ ಸ್ಪರ್ಧಾತ್ಮಕ ಮಾರುಕಟ್ಟೆ ಬೆಲೆ ಕಲ್ಪಿಸುವ ಇ-ವೇದಿಕೆ.',
    deadline: '2027-03-31',
    eligibilityEn: [
      'All registered farmers and farmer producer organizations (FPOs) in Karnataka.'
    ],
    eligibilityKn: [
      'ನೋಂದಾಯಿತ ಎಲ್ಲಾ ರೈತರು ಮತ್ತು ರೈತ ಉತ್ಪಾದಕ ಸಂಸ್ಥೆಗಳು (FPOs).'
    ],
    documents: ['aadhaar', 'bank'],
    officialLink: 'https://enam.gov.in',
    stepsEn: [
      'Register on e-NAM portal or mobile app with Aadhaar and bank details.',
      'Bring produce to nearby e-NAM integrated APMC yard (e.g., Yeshwanthpur, Mysuru, Hubballi).',
      'Quality assaying done and lot put up for open online auction.'
    ],
    stepsKn: [
      'ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳೊಂದಿಗೆ ಇ-ನಾಮ್ ಪೋರ್ಟಲ್ ಅಥವಾ ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
      'ನಿಮ್ಮ ಉತ್ಪನ್ನವನ್ನು ಹತ್ತಿರದ ಇ-ನಾಮ್ ಸಂಯೋಜಿತ APMC ಮಾರುಕಟ್ಟೆಗೆ ತನ್ನಿ.',
      'ಗುಣಮಟ್ಟ ಪರಿಶೀಲನೆ ನಡೆಸಿ ಆನ್‌ಲೈನ್ ಹರಾಜಿನಲ್ಲಿ ಮಾರಾಟ ಮಾಡಿ.'
    ],
    tags: ['APMC', 'Market Price', 'Online Trading'],
    featured: false
  },
  {
    id: 'pm-kusum-solar',
    titleEn: 'PM-KUSUM Solar Pump Set Subsidy (NEW)',
    titleKn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕುಸುಮ್ ಸೋಲಾರ್ ಪಂಪ್‌ಸೆಟ್ ಸಬ್ಸಿಡಿ ಯೋಜನೆ (ಹೊಸದು)',
    category: 'Equipment',
    providerEn: 'Ministry of New and Renewable Energy & Govt of Karnataka',
    providerKn: 'ನವೀಕರಿಸಬಹುದಾದ ಇಂಧನ ಸಚಿವಾಲಯ ಹಾಗೂ ಕರ್ನಾಟಕ ಸರ್ಕಾರ',
    benefitEn: 'Up to 90% subsidy for installation of standalone solar irrigation pumps (3HP to 10HP).',
    benefitKn: '3HP ನಿಂದ 10HP ವರೆಗಿನ ಸೋಲಾರ್ ನೀರಾವರಿ ಪಂಪ್‌ಸೆಟ್‌ಗಳ ಅಳವಡಿಕೆಗೆ ಶೇ. 90 ರವರೆಗೆ ಸಬ್ಸಿಡಿ.',
    descriptionEn: 'Providing reliable daytime solar power to farmers for irrigation and reducing diesel/electricity dependency.',
    descriptionKn: 'ರೈತರಿಗೆ ಹಗಲು ಹೊತ್ತಿನಲ್ಲಿ ವಿಶ್ವಾಸಾರ್ಹ ಸೋಲಾರ್ ವಿದ್ಯುತ್ ಒದಗಿಸುವ ಹಾಗೂ ಡೀಸೆಲ್ ಮೇಲಿನ ಅವಲಂಬನೆ ಕಡಿಮೆ ಮಾಡುವ ಹೊಸ ಯೋಜನೆ.',
    deadline: '2026-12-15',
    eligibilityEn: [
      'All farmers in Karnataka with cultivable land and deep borewell/water source.',
      'Priority for farmers in off-grid or power deficit areas.'
    ],
    eligibilityKn: [
      'ಕೃಷಿ ಭೂಮಿ ಹಾಗೂ ಬೋರ್‌ವೆಲ್ ಹೊಂದಿರುವ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ ರೈತರು.',
      'ವಿದ್ಯುತ್ ಸೌಲಭ್ಯವಿರದ ಅಥವಾ ಕೊರತೆಯಿರುವ ಪ್ರದೇಶದ ರೈತರಿಗೆ ಆದ್ಯತೆ.'
    ],
    documents: ['aadhaar', 'rtc', 'bank', 'survey'],
    officialLink: 'https://pmkusum.mnre.gov.in',
    stepsEn: [
      'Apply online on PM-KUSUM Karnataka portal with RTC and Aadhaar.',
      'Pay farmer contribution share upon technical approval.',
      'Department empanelled vendor installs the solar pump system.'
    ],
    stepsKn: [
      'ಆಧಾರ್ ಮತ್ತು ಪಹಣಿಯೊಂದಿಗೆ PM-KUSUM ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
      'ತಾಂತ್ರಿಕ ಅನುಮೋದನೆಯ ನಂತರ ರೈತರ ಪಾಲಿನ ವಂತಿಕೆ ಪಾವತಿಸಿ.',
      'ಅಧಿಕೃತ ಗುತ್ತಿಗೆದಾರರಿಂದ ಸೋಲಾರ್ ಪಂಪ್ ಅಳವಡಿಕೆ.'
    ],
    tags: ['Solar', 'Irrigation', 'New Scheme', 'Electricity'],
    featured: true,
    isNew: true
  },
  {
    id: 'organic-certification-subsidy',
    titleEn: 'Karnataka Organic Farming & Certification Subsidy (NEW)',
    titleKn: 'ಕರ್ನಾಟಕ ಸಾವಯವ ಕೃಷಿ ಮತ್ತು ಪ್ರಮಾಣೀಕರಣ ಪ್ರೋತ್ಸಾಹ ಯೋಜನೆ (ಹೊಸದು)',
    category: 'Organic',
    providerEn: 'Govt of Karnataka (Horticulture & Agriculture Dept)',
    providerKn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ (ತೋಟಗಾರಿಕೆ ಮತ್ತು ಕೃಷಿ ಇಲಾಖೆ)',
    benefitEn: 'Financial assistance of ₹15,000 per hectare for 3 years for third-party organic certification and bio-inputs.',
    benefitKn: 'ಸಾವಯವ ಪ್ರಮಾಣೀಕರಣ ಮತ್ತು ಜೈವಿಕ ಒಳಹರಿವಿಗಾಗಿ 3 ವರ್ಷಗಳವರೆಗೆ ಪ್ರತಿ ಹೆಕ್ಟೇರ್‌ಗೆ ₹15,000 ಆರ್ಥಿಕ ನೆರವು.',
    descriptionEn: 'Supporting farmers transitioning to chemical-free organic farming and providing market linkage for organic produce.',
    descriptionKn: 'ರಾಸಾಯನಿಕ ಮುಕ್ತ ಸಾವಯವ ಕೃಷಿಗೆ ಪರಿವರ್ತನೆಗೊಳ್ಳುವ ರೈತರಿಗೆ ಆರ್ಥಿಕ ನೆರವು ಹಾಗೂ ಮಾರುಕಟ್ಟೆ ಬೆಂಬಲ.',
    deadline: '2026-11-30',
    eligibilityEn: [
      'Farmers practicing or willing to adopt certified organic farming in Karnataka.',
      'Minimum 1 acre land holding.'
    ],
    eligibilityKn: [
      'ಕರ್ನಾಟಕದಲ್ಲಿ ಸಾವಯವ ಕೃಷಿ ಮಾಡುತ್ತಿರುವ ಅಥವಾ ಮಾಡಲು ಇಚ್ಛಿಸುವ ರೈತರು.',
      'ಕನಿಷ್ಠ 1 ಎಕರೆ ಜಮೀನು ಹೊಂದಿರಬೇಕು.'
    ],
    documents: ['aadhaar', 'rtc', 'bank'],
    officialLink: 'https://raitamitra.karnataka.gov.in',
    stepsEn: [
      'Register at local Raitha Samparka Kendra under Organic Farming cell.',
      'Submit soil test report and undertaking for chemical-free farming.',
      'Inspection by certification agency and subsidy disbursement.'
    ],
    stepsKn: [
      'ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಸಾವಯವ ಕೃಷಿ ವಿಭಾಗದಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
      'ಮಣ್ಣು ಪರೀಕ್ಷೆ ವರದಿ ಮತ್ತು ರಾಸಾಯನಿಕ ಮುಕ್ತ ಕೃಷಿ ವಚನ ಪತ್ರ ಸಲ್ಲಿಸಿ.',
      'ಪ್ರಮಾಣೀಕರಣ ಸಂಸ್ಥೆಯಿಂದ ಪರಿಶೀಲನೆ ಹಾಗೂ ಸಬ್ಸಿಡಿ ಜಮೆ.'
    ],
    tags: ['Organic', 'New Scheme', 'Certification', 'Subsidies'],
    featured: true,
    isNew: true
  }
];

export interface OfficialPortal {
  id: string;
  nameEn: string;
  nameKn: string;
  url: string;
  descEn: string;
  descKn: string;
  whatToFindEn: string;
  whatToFindKn: string;
}

export const OFFICIAL_SCHEME_PORTALS: OfficialPortal[] = [
  {
    id: 'bhoomi',
    nameEn: 'Bhoomi Karnataka (Land Records)',
    nameKn: 'ಭೂಮಿ ಕರ್ನಾಟಕ (ಜಮೀನು ದಾಖಲೆಗಳು)',
    url: 'https://landrecords.karnataka.gov.in',
    descEn: 'Official portal to view RTC (Pahani), mutation status, and land survey maps.',
    descKn: 'ಆರ್.ಟಿ.ಸಿ (ಪಹಣಿ), ಮ್ಯುಟೇಶನ್ ಮತ್ತು ಸರ್ವೆ ನಕ್ಷೆಗಳನ್ನು ವೀಕ್ಷಿಸಲು ಅಧಿಕೃತ ತಾಣ.',
    whatToFindEn: 'RTC, Pahani, Land Ownership, Survey Number Verification',
    whatToFindKn: 'RTC, ಪಹಣಿ, ಭೂಮಿ ಮಾಲೀಕತ್ವ, ಸರ್ವೆ ನಂಬರ್ ಪರಿಶೀಲನೆ'
  },
  {
    id: 'raitamitra',
    nameEn: 'Raitha Mitra Karnataka Agriculture Dept',
    nameKn: 'ರೈತ ಮಿತ್ರ ಕರ್ನಾಟಕ ಕೃಷಿ ಇಲಾಖೆ ಪೋರ್ಟಲ್',
    url: 'https://raitamitra.karnataka.gov.in',
    descEn: 'Central portal for all state-level schemes, Krishi Bhagya, Raitha Siri, and equipment subsidies.',
    descKn: 'ರಾಜ್ಯ ಸರ್ಕಾರದ ಎಲ್ಲಾ ಯೋಜನೆಗಳು, ಕೃಷಿ ಭಾಗ್ಯ, ರೈತ ಸಿರಿ ಮತ್ತು ಸಬ್ಸಿಡಿಗಳ ಮುಖ್ಯ ತಾಣ.',
    whatToFindEn: 'State Schemes, Eligibility, Required Documents, Deadlines',
    whatToFindKn: 'ರಾಜ್ಯ ಯೋಜನೆಗಳು, ಅರ್ಹತೆ, ಅಗತ್ಯ ದಾಖಲೆಗಳು, ಕೊನೆಯ ದಿನಾಂಕ'
  },
  {
    id: 'pmkisan',
    nameEn: 'PM-KISAN Official Portal',
    nameKn: 'PM-ಕಿಸಾನ್ ಅಧಿಕೃತ ಪೋರ್ಟಲ್',
    url: 'https://pmkisan.gov.in',
    descEn: 'Check installment status, new farmer registration, and beneficiary list.',
    descKn: 'ಕಂತುಗಳ ಬಿಡುಗಡೆ ಸ್ಥಿತಿ, ಹೊಸ ರೈತ ನೋಂದಣಿ ಮತ್ತು ಫಲಾನುಭವಿಗಳ ಪಟ್ಟಿ ಪರಿಶೀಲಿಸಿ.',
    whatToFindEn: 'Beneficiary Status, Installment Dates, Registration',
    whatToFindKn: 'ಫಲಾನುಭವಿ ಸ್ಥಿತಿ, ಕಂತುಗಳ ದಿನಾಂಕ, ನೋಂದಣಿ'
  },
  {
    id: 'pmfby',
    nameEn: 'National Crop Insurance Portal (PMFBY)',
    nameKn: 'ರಾಷ್ಟ್ರೀಯ ಬೆಳೆ ವಿಮೆ ಪೋರ್ಟಲ್ (PMFBY)',
    url: 'https://pmfby.gov.in',
    descEn: 'Calculate crop insurance premium, check notified crops, and track claim status.',
    descKn: 'ಬೆಳೆ ವಿಮೆ ಪ್ರೀಮಿಯಂ ಲೆಕ್ಕಾಚಾರ, ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳು ಮತ್ತು ಕ್ಲೈಮ್ ಸ್ಥಿತಿ.',
    whatToFindEn: 'Crop Insurance Premium Calculator, Claim Status, Last Dates',
    whatToFindKn: 'ಬೆಳೆ ವಿಮೆ ಪ್ರೀಮಿಯಂ ಕ್ಯಾಲ್ಕುಲೇಟರ್, ಕ್ಲೈಮ್ ಸ್ಥಿತಿ, ಕೊನೆಯ ದಿನಾಂಕಗಳು'
  },
  {
    id: 'enam',
    nameEn: 'e-NAM National Agriculture Market',
    nameKn: 'ಇ-ನಾಮ್ ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ',
    url: 'https://enam.gov.in',
    descEn: 'Live mandi prices across Karnataka and India with online trading options.',
    descKn: 'ಕರ್ನಾಟಕ ಹಾಗೂ ಭಾರತದಾದ್ಯಂತ APMC ಮಾರುಕಟ್ಟೆಗಳ ನೇರ ಬೆಲೆಗಳು.',
    whatToFindEn: 'Live APMC Mandi Prices, Commodity Trends, Trader Bids',
    whatToFindKn: 'ನೇರ APMC ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು, ಬೆಳೆ ಪ್ರವೃತ್ತಿ, ಬಿಡ್ಡಿಂಗ್'
  }
];


export const MANDI_PRICES_KARNATAKA: MandiPrice[] = [
  {
    cropEn: 'Ragi (Finger Millet)',
    cropKn: 'ರಾಗಿ',
    marketEn: 'Mysuru APMC',
    marketKn: 'ಮೈಸೂರು ಎಪಿಎಂಸಿ',
    pricePerQuintal: 4250,
    trend: 'up',
    date: '2026-10-01'
  },
  {
    cropEn: 'Paddy (Sona Masuri)',
    cropKn: 'ಭತ್ತ (ಸೋನಾ ಮಸೂರಿ)',
    marketEn: 'Raichur APMC',
    marketKn: 'ರಾಯಚೂರು ಎಪಿಎಂಸಿ',
    pricePerQuintal: 3100,
    trend: 'stable',
    date: '2026-10-01'
  },
  {
    cropEn: 'Arecanut (Supari)',
    cropKn: 'ಅಡಿಕೆ (ಚಾಲಿ)',
    marketEn: 'Shivamogga APMC',
    marketKn: 'ಶಿವಮೊಗ್ಗ ಎಪಿಎಂಸಿ',
    pricePerQuintal: 38500,
    trend: 'up',
    date: '2026-10-01'
  },
  {
    cropEn: 'Maize (Corn)',
    cropKn: 'ಜೋಳ (ಮೆಕ್ಕೆಜೋಳ)',
    marketEn: 'Davanagere APMC',
    marketKn: 'ದಾವಣಗೆರೆ ಎಪಿಎಂಸಿ',
    pricePerQuintal: 2420,
    trend: 'down',
    date: '2026-10-01'
  },
  {
    cropEn: 'Tur (Pigeon Pea)',
    cropKn: 'ತೊಗರಿ ಬೇಳೆ',
    marketEn: 'Kalaburagi APMC',
    marketKn: 'ಕಲಬುರಗಿ ಎಪಿಎಂಸಿ',
    pricePerQuintal: 7600,
    trend: 'up',
    date: '2026-10-01'
  },
  {
    cropEn: 'Coconut',
    cropKn: 'ತೆಂಗಿನಕಾಯಿ (ಪ್ರತಿ ಸಹಸ್ರ)',
    marketEn: 'Tiptur APMC',
    marketKn: 'ತಿಪಟೂರು ಎಪಿಎಂಸಿ',
    pricePerQuintal: 28000,
    trend: 'stable',
    date: '2026-10-01'
  }
];
