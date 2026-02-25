import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

interface SectionBadgeProps {
  sectionKey: string;
}

export function SectionBadge({ sectionKey }: SectionBadgeProps) {
  const { t } = useTranslation(['slides']);

  // Resolve the section text from the translation key
  const sectionText = t(`slides:sections.${sectionKey}`);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-4"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      <span className="text-[10px] sm:text-xs font-bold text-primary tracking-[0.2em] uppercase">
        {sectionText}
      </span>
    </motion.div>
  );
}
