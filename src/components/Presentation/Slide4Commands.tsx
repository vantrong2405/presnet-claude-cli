import { useTranslation } from 'react-i18next';
import { motion, type Variants } from 'framer-motion';
import { MdTerminal, MdInfoOutline, MdPlayArrow, MdRefresh, MdAddCircle, MdFlashOn, MdKeyboard } from 'react-icons/md';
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

const commandCategories = [
  {
    icon: MdPlayArrow,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
    borderColor: 'border-blue-400/20',
    title: 'System Commands',
    commands: ['/init', '/clear', '/help'],
    description: 'Core CLI operations',
  },
  {
    icon: MdRefresh,
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
    borderColor: 'border-purple-400/20',
    title: 'Session Commands',
    commands: ['/resume', '/status', '/context'],
    description: 'Manage your sessions',
  },
  {
    icon: MdAddCircle,
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-400/10',
    borderColor: 'border-emerald-400/20',
    title: 'Custom Commands',
    commands: ['/opsx:new', '/opsx:apply', '/opsx:archive'],
    description: 'OpenSpec workflow',
  },
];

const features = [
  { icon: MdFlashOn, text: 'fast_execution' },
  { icon: MdKeyboard, text: 'keyboard_shortcuts' },
];

export function Slide4Commands({ goToPrev, goToNext, currentSlide, totalSlides }: SlideProps) {
  const { t } = useTranslation(['slides']);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100 overflow-hidden">
      <div className="flex flex-col h-full px-8 py-10 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-blue-400">
              <MdInfoOutline size={24} />
              <span className="text-sm font-bold uppercase tracking-widest">{t('slides:slide4b.title')}</span>
            </div>
          </div>
          <div className="text-white/30 font-mono">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Badge Centered */}
        <div className="flex justify-center mb-4">
          <SectionBadge sectionKey={t('slides:slide4b.section')} />
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center mb-8"
          >
            <div className="w-24 h-24 rounded-2xl bg-blue-400/10 border-2 border-blue-400/30 flex items-center justify-center mr-6">
              <MdTerminal size={48} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-blue-400">{t('slides:slide4b.title')}</h1>
              <p className="text-blue-200/70 text-lg">{t('slides:slide4b.subtitle')}</p>
            </div>
          </motion.div>

          {/* Theory Section - What is Commands */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              {t('slides:slide4b.theory')}
            </p>
          </motion.div>

          {/* Features */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-4 mb-10"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.text}
                variants={itemVariants}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-blue-400/5 border border-blue-400/20"
              >
                <feature.icon size={18} className="text-blue-400" />
                <span className="text-sm text-slate-300">{t(`slides:slide4b.${feature.text}`)}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-slate-400 text-center mb-8 max-w-2xl mx-auto text-sm"
          >
            {t('slides:slide4b.description')}
          </motion.p>

          {/* Command Categories */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1"
          >
            {commandCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className={`p-6 rounded-2xl border ${category.borderColor} ${category.bgColor} backdrop-blur-sm`}
              >
                <div className="flex flex-col h-full">
                  <div className={`w-12 h-12 rounded-xl ${category.bgColor} border ${category.borderColor} flex items-center justify-center mb-4`}>
                    <category.icon size={24} className={category.color} />
                  </div>
                  <h3 className={`text-lg font-bold ${category.color} mb-2`}>{category.title}</h3>
                  <p className="text-slate-400 text-sm mb-4">{category.description}</p>
                  <div className="flex-1">
                    {category.commands.map((cmd) => (
                      <code
                        key={cmd}
                        className="block text-sm font-mono text-slate-300 bg-black/20 px-3 py-1.5 rounded mb-2"
                      >
                        {cmd}
                      </code>
                    ))}
                  </div>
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
          <span>{t('slides:slide4b.tip')}</span>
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
