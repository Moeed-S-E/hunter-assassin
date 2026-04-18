import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';

const resources = {
  en: {
    translation: {
      "ASSIGNMENT": "YOUR ASSIGNMENT",
      "HUNTER": "HUNTER",
      "ASSASSIN": "ASSASSIN",
      "CIVILIAN": "CIVILIAN",
      "EXPOSE": "EXPOSE",
      "STRIKE": "STRIKE",
      "ACCUSE": "ACCUSE",
      "WIN": "VICTORY",
      "LOSS": "DEFEATED",
      "FEED_OBSERVING": "Bots observing...",
      "LEVEL": "LEVEL"
    }
  },
  ur: {
    translation: {
      "ASSIGNMENT": "آپ کا مشن",
      "HUNTER": "شکاری",
      "ASSASSIN": "قاتل",
      "CIVILIAN": "شہری",
      "EXPOSE": "بے نقاب",
      "STRIKE": "حملہ",
      "ACCUSE": "الزام",
      "WIN": "فتح",
      "LOSS": "شکست",
      "FEED_OBSERVING": "بوٹس دیکھ رہے ہیں...",
      "LEVEL": "لیول"
    }
  },
  ar: {
    translation: {
      "ASSIGNMENT": "مهمتك",
      "HUNTER": "صياد",
      "ASSASSIN": "قاتل",
      "CIVILIAN": "مدني",
      "EXPOSE": "كشف",
      "STRIKE": "ضربة",
      "ACCUSE": "اتهام",
      "WIN": "نصر",
      "LOSS": "هزيمة",
      "FEED_OBSERVING": "الروبوتات تراقب...",
      "LEVEL": "مستوى"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

// Handle RTL for Urdu/Arabic
export const changeLanguage = (lng: string) => {
  i18n.changeLanguage(lng);
  const isRTL = lng === 'ur' || lng === 'ar';
  I18nManager.forceRTL(isRTL);
};

export default i18n;
