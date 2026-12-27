import type { LanguageCode } from './types';

export interface UiStrings {
  appName: string;
  tagline: string;
  liveRates: string;
  statesAndCities: string;
  calculator: string;
  compare: string;
  alerts: string;
  gold24k: string;
  gold22k: string;
  gold18k: string;
  silver999: string;
  platinum999: string;
  todayVsYesterday: string;
  buyMode: string;
  oldGoldMode: string;
  finalPayable: string;
  netPayout: string;
  disclaimer: string;
}

export const UI_TRANSLATIONS: Record<LanguageCode, UiStrings> = {
  en: {
    appName: 'TodayGoldRate',
    tagline: 'Live India, State & City Gold, Silver & Platinum Rates',
    liveRates: 'Live Rates',
    statesAndCities: 'States & Cities',
    calculator: 'Deduction Calculator',
    compare: 'Compare Cities',
    alerts: 'Price Alerts',
    gold24k: '24K Pure Gold',
    gold22k: '22K Jewellery Gold',
    gold18k: '18K Gold',
    silver999: '999 Fine Silver',
    platinum999: '999 Platinum',
    todayVsYesterday: 'vs yesterday',
    buyMode: 'Buy Jewellery (+GST & Making)',
    oldGoldMode: 'Old Gold Auto-Deduction',
    finalPayable: 'Final Payable (incl. 3% GST)',
    netPayout: 'Net Exchange / Cash Payout',
    disclaimer:
      'Rates are indicative market benchmarks derived from spot, FX, and regional bullion spreads. Retail jeweler bills vary by making charges and 3% GST.',
  },
  hi: {
    appName: 'टुडे गोल्ड रेट',
    tagline: 'भारत, सभी राज्यों और शहरों के लाइव सोना, चांदी और प्लैटिनम भाव',
    liveRates: 'लाइव भाव',
    statesAndCities: 'राज्य और शहर',
    calculator: 'कटौती कैलकुलेटर',
    compare: 'शहर तुलना',
    alerts: 'रेट अलर्ट',
    gold24k: '24K शुद्ध सोना',
    gold22k: '22K आभूषण सोना',
    gold18k: '18K सोना',
    silver999: '999 शुद्ध चांदी',
    platinum999: '999 प्लैटिनम',
    todayVsYesterday: 'कल से बदलाव',
    buyMode: 'नया आभूषण खरीदें (+GST)',
    oldGoldMode: 'पुराना सोना कटौती कैलकुलेटर',
    finalPayable: 'कुल देय राशि (3% GST सहित)',
    netPayout: 'शुद्ध नकद / एक्सचेंज मूल्य',
    disclaimer:
      'ये सांकेतिक बाजार दरें हैं। वास्तविक जौहरी बिल मेकिंग चार्ज और 3% GST के अनुसार भिन्न हो सकते हैं।',
  },
  ta: {
    appName: 'டுடே கோல்ட் ரேட்',
    tagline: 'இந்தியா, மாநிலம் & நகரங்களின் நேரலை தங்கம், வெள்ளி, பிளாட்டினம் விலை',
    liveRates: 'நேரலை விலை',
    statesAndCities: 'மாநிலம் & நகரங்கள்',
    calculator: 'கழிவு கணிப்பான்',
    compare: 'நகர ஒப்பீடு',
    alerts: 'விலை எச்சரிக்கை',
    gold24k: '24K சுத்த தங்கம்',
    gold22k: '22K ஆபரண தங்கம்',
    gold18k: '18K தங்கம்',
    silver999: '999 சுத்த வெள்ளி',
    platinum999: '999 பிளாட்டினம்',
    todayVsYesterday: 'நேற்றைய விட',
    buyMode: 'நகை வாங்க (+GST & செய்கூலி)',
    oldGoldMode: 'பழைய தங்கம் கழிவு கணிப்பான்',
    finalPayable: 'மொத்த தொகை (3% GST உட்பட)',
    netPayout: 'நிகர பரிமாற்றத் தொகை',
    disclaimer:
      'இவை சந்தை குறியீட்டு விலைகள் மட்டுமே. நகைக்கடைகளில் செய்கூலி மற்றும் 3% GST அடிப்படையில் விலை மாறுபடும்.',
  },
};
