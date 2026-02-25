import { useTranslation } from 'react-i18next';
import { motion, type Variants } from 'framer-motion';
import { MdSmartToy, MdInfoOutline, MdCode, MdStorage, MdSecurity } from 'react-icons/md';
import { NavButton } from '@/components/shared/NavButton';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import type { SlideProps } from '@/components/Presentation/types';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 120 },
  },
};

const agents = [
  {
    icon: MdCode,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
    borderColor: 'border-emerald-400/30',
    name: 'Frontend Agent',
    model: 'Claude Opus 4.5',
    description: 'React, Vue, Angular specialist',
  },
  {
    icon: MdStorage,
    color: 'text-teal-400',
    bgColor: 'bg-teal-400/10',
    borderColor: 'border-teal-400/30',
    name: 'Backend Agent',
    model: 'Claude Sonnet',
    description: 'APIs, databases, infrastructure',
  },
  {
    icon: MdSecurity,
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
    borderColor: 'border-green-400/30',
    name: 'Security Agent',
    model: 'Claude Opus 4.5',
    description: 'Security review, pentesting, CTF',
  },
];

export function Slide4Agents({ goToPrev, goToNext, currentSlide, totalSlides }: SlideProps) {
  const { t } = useTranslation(['slides']);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100 overflow-hidden">
      <div className="flex flex-col h-full px-8 py-10 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-emerald-400">
              <MdInfoOutline size={24} />
              <span className="text-sm font-bold uppercase tracking-widest">{t('slides:slide4e.title')}</span>
            </div>
          </div>
          <div className="text-white/30 font-mono">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Badge Centered */}
        <div className="flex justify-center mb-4">
          <SectionBadge sectionKey={t('slides:slide4e.section')} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Icon with pulse animation */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: [0.9, 1, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-32 h-32 rounded-3xl bg-emerald-400/10 border-2 border-emerald-400/30 flex items-center justify-center mb-8"
          >
            <MdSmartToy size={64} className="text-emerald-400" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold mb-4 text-center text-emerald-400"
          >
            {t('slides:slide4e.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-emerald-200/70 mb-12"
          >
            {t('slides:slide4e.subtitle')}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-slate-300 mb-16 text-center max-w-3xl"
          >
            {t('slides:slide4e.description')}
          </motion.p>

          {/* Agents Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl"
          >
            {agents.map((agent) => (
              <motion.div
                key={agent.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`p-6 rounded-2xl border ${agent.borderColor} ${agent.bgColor} backdrop-blur-sm cursor-pointer`}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`w-16 h-16 rounded-xl ${agent.bgColor} border ${agent.borderColor} flex items-center justify-center mb-4`}>
                    <agent.icon size={32} className={agent.color} />
                  </div>
                  <h3 className={`text-xl font-bold ${agent.color} mb-1`}>{agent.name}</h3>
                  <p className="text-xs text-slate-500 font-mono mb-3">{agent.model}</p>
                  <p className="text-sm text-slate-400">{agent.description}</p>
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
          <span>{t('slides:slide4e.tip')}</span>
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
