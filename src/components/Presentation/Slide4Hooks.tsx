import { useTranslation } from 'react-i18next';
import { motion, type Variants } from 'framer-motion';
import {
  MdCode,
  MdInfoOutline,
  MdSettings,
  MdNotifications,
  MdTerminal,
  MdExtension,
  MdCheckCircle,
} from 'react-icons/md';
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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { type: 'spring', stiffness: 100 },
  },
};

const hookTypes = [
  {
    icon: MdTerminal,
    color: 'text-cyan-400',
    bgColor: 'bg-cyan-400/10',
    borderColor: 'border-cyan-400/30',
    title: 'PostToolUse',
    description: 'Trigger after each tool execution completes',
    example: 'notify-send "Tool completed"',
  },
  {
    icon: MdNotifications,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/30',
    title: 'SessionEnd',
    description: 'Trigger when Claude finishes a response',
    example: 'notify-send "Response done"',
  },
  {
    icon: MdExtension,
    color: 'text-pink-400',
    bgColor: 'bg-pink-400/10',
    borderColor: 'border-pink-400/30',
    title: 'SubagentStop',
    description: 'Trigger when a subagent finishes its task',
    example: 'Custom cleanup scripts',
  },
];

const benefits = [
  { icon: MdCheckCircle, text: 'automated_workflow' },
  { icon: MdCode, text: 'custom_triggers' },
];

export function Slide4Hooks({ goToPrev, goToNext, currentSlide, totalSlides }: SlideProps) {
  const { t } = useTranslation(['slides']);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100 overflow-hidden">
      <div className="flex flex-col h-full px-8 py-10 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-cyan-400">
              <MdInfoOutline size={24} />
              <span className="text-sm font-bold uppercase tracking-widest">{t('slides:slide4f.title')}</span>
            </div>
          </div>
          <div className="text-white/30 font-mono">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Badge Centered */}
        <div className="flex justify-center mb-4">
          <SectionBadge sectionKey={t('slides:slide4f.section')} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="w-32 h-32 rounded-3xl bg-cyan-400/10 border-2 border-cyan-400/30 flex items-center justify-center mb-8"
          >
            <MdCode size={64} className="text-cyan-400" />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-extrabold mb-4 text-center text-cyan-400"
          >
            {t('slides:slide4f.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-cyan-200/70 mb-6"
          >
            {t('slides:slide4f.subtitle')}
          </motion.p>

          {/* Theory Section - What is Hooks */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-3xl text-center mb-10"
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              {t('slides:slide4f.theory')}
            </p>
          </motion.div>

          {/* Benefits */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.text}
                variants={itemVariants}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-400/5 border border-cyan-400/20"
              >
                <benefit.icon size={18} className="text-cyan-400" />
                <span className="text-sm text-slate-300">{t(`slides:slide4f.${benefit.text}`)}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Hook Types */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mb-8"
          >
            {hookTypes.map((hook) => (
              <motion.div
                key={hook.title}
                variants={itemVariants}
                className={`p-6 rounded-2xl border ${hook.borderColor} ${hook.bgColor} backdrop-blur-sm hover:scale-105 transition-transform`}
              >
                <div className={`w-14 h-14 rounded-xl ${hook.bgColor} border ${hook.borderColor} flex items-center justify-center mb-4`}>
                  <hook.icon size={28} className={hook.color} />
                </div>
                <h3 className={`text-xl font-bold ${hook.color} mb-2`}>{hook.title}</h3>
                <p className="text-sm text-slate-400 mb-3">{hook.description}</p>
                <code className="text-xs bg-black/30 px-2 py-1 rounded text-cyan-300/80 block">
                  {hook.example}
                </code>
              </motion.div>
            ))}
          </motion.div>

          {/* Configuration Tip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-3xl text-center"
          >
            <div className="flex items-center justify-center gap-3 text-cyan-200/50">
              <MdSettings size={20} />
              <p className="text-lg italic">
                "{t('slides:slide4f.tip')}"
              </p>
            </div>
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
          <span>{t('slides:slide4f.location')}</span>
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
