import { useEffect, useState } from 'react';
import i18n from '../i18n/config';

type Locale = 'en' | 'vi';

export function useLocaleFromUrl() {
  const [currentLocale, setCurrentLocale] = useState<Locale>(() => {
    const params = new URLSearchParams(window.location.search);
    const lang = params.get('lang');
    return (lang === 'en' || lang === 'vi') ? lang : 'en';
  });

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const lang = params.get('lang');
      if (lang === 'en' || lang === 'vi') {
        setCurrentLocale(lang);
        i18n.changeLanguage(lang);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLocale = (locale: Locale) => {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    window.history.pushState({}, '', url);
    setCurrentLocale(locale);
    i18n.changeLanguage(locale);
  };

  return {
    currentLocale,
    setLocale,
  };
}
