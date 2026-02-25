import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useLocaleFromUrl } from '@/hooks/useLocaleFromUrl';

type Locale = 'en' | 'vi';

const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  vi: 'VI',
};

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { t } = useTranslation('common');
  const { currentLocale, setLocale } = useLocaleFromUrl();

  const toggleLocale = () => {
    const newLocale: Locale = currentLocale === 'en' ? 'vi' : 'en';
    setLocale(newLocale);
  };

  const otherLocale: Locale = currentLocale === 'en' ? 'vi' : 'en';
  const switchLabel = otherLocale === 'en'
    ? t('switchToEnglish')
    : t('switchToVietnamese');

  return (
    <motion.button
      onClick={toggleLocale}
      className={`px-4 py-2 bg-primary/10 border border-primary/30 rounded-lg text-white/80 hover:bg-primary/20 hover:text-white transition-colors cursor-pointer ${className}`}
      aria-label={switchLabel}
      title={switchLabel}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="font-semibold text-sm">{LOCALE_LABELS[currentLocale]}</span>
    </motion.button>
  );
}
