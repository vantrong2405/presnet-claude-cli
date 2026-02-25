import { useTranslation } from 'react-i18next';
import { motion, type Variants } from 'framer-motion';
import { MdExtension, MdInfoOutline, MdCode, MdBrush, MdSettings } from 'react-icons/md';
import { NavButton } from '@/components/shared/NavButton';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import type { SlideProps } from '@/components/Presentation/types';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 150 },
  },
};

const skills = [
  {
    icon: MdCode,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30',
    name: 'openspec',
    description: 'Spec-driven development workflow',
  },
  {
    icon: MdBrush,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/30',
    name: 'ui-ux',
    description: 'UI/UX design intelligence',
  },
  {
    icon: MdSettings,
    color: 'text-indigo-400',
    bgColor: 'bg-indigo-400/10',
    borderColor: 'border-indigo-400/30',
    name: 'custom',
    description: 'Project-specific skills',
  },
];

export function Slide4Skills({ goToPrev, goToNext, currentSlide, totalSlides }: SlideProps) {
  const { t } = useTranslation(['slides']);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100 overflow-hidden">
      <div className="flex flex-col h-full px-8 py-10 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-purple-400">
              <MdInfoOutline size={24} />
              <span className="text-sm font-bold uppercase tracking-widest">{t('slides:slide4c.title')}</span>
            </div>
          </div>
          <div className="text-white/30 font-mono">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Badge Centered */}
        <div className="flex justify-center mb-4">
          <SectionBadge sectionKey={t('slides:slide4c.section')} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Icon */}
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="w-28 h-28 rounded-3xl bg-purple-400/10 border-2 border-purple-400/30 flex items-center justify-center mb-8"
          >
            <MdExtension size={56} className="text-purple-400" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold mb-4 text-center text-purple-400"
          >
            {t('slides:slide4c.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-purple-200/70 mb-8"
          >
            {t('slides:slide4c.subtitle')}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-300 mb-16 text-center max-w-3xl"
          >
            {t('slides:slide4c.description')}
          </motion.p>

          {/* Skills Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl"
          >
            {skills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                className={`p-8 rounded-2xl border-2 ${skill.borderColor} ${skill.bgColor} backdrop-blur-sm cursor-pointer`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-20 h-20 rounded-2xl ${skill.bgColor} border ${skill.borderColor} flex items-center justify-center mb-5`}>
                    <skill.icon size={36} className={skill.color} />
                  </div>
                  <h3 className={`text-2xl font-bold ${skill.color} mb-3`}>{skill.name}</h3>
                  <p className="text-sm text-slate-400">{skill.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-auto pt-8 text-center text-white/40 text-sm flex items-center justify-center gap-2"
        >
          <div className="h-px w-12 bg-white/10" />
          <span>{t('slides:slide4c.tip')}</span>
          <div className="h-px w-12 bg-white/10" />
        </motion.div>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-10 right-10 flex gap-4">
        <NavButton direction="prev" onClick={goToPrev} />
        <NavButton direction="next" onClick={goToNext} variant="primary" />
        <LanguageSwitcher />
      </div>
    </div>
  );
}
