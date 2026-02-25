import { useTranslation } from 'react-i18next';
import {
  MdCheckCircle,
  MdRemoveCircleOutline,
  MdLightbulb,
} from 'react-icons/md';
import { motion, type Transition } from 'framer-motion';
import type { SlideProps } from '@/components/Presentation/types';
import { NavButton } from '@/components/shared/NavButton';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import claudeImage from '/claude.png';
import cursorImage from '/cursor.png';

interface Slide4Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      type: 'spring' as const,
      stiffness: 200,
      damping: 20,
    } satisfies Transition,
  }),
};

const listItemVariants = {
  hidden: { opacity: 0, x: -10 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.3,
    } satisfies Transition,
  }),
};

export function Slide3Comparison({ goToPrev, goToNext, currentSlide, totalSlides }: Slide4Props) {
  const { t } = useTranslation(['common', 'slides']);

  const claudeStrengths = t('slides:slide3.claude_strengths', { returnObjects: true }) as string[];
  const claudeLimitations = t('slides:slide3.claude_limitations', { returnObjects: true }) as string[];
  const cursorStrengths = t('slides:slide3.cursor_strengths', { returnObjects: true }) as string[];
  const cursorLimitations = t('slides:slide3.cursor_limitations', { returnObjects: true }) as string[];

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100">
      <div className="flex flex-col h-full px-8 py-6 max-w-7xl mx-auto">
        <header className="flex justify-between items-center pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center overflow-hidden">
              <img src={claudeImage} alt="Claude CLI" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white leading-tight">Claude CLI</h2>
            </div>
          </div>
          <div className="text-white/50 font-mono text-base">
            {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </div>
        </header>

        {/* Section Title Centered */}
        <div className="flex justify-center pt-8">
          <SectionBadge sectionKey={t('slides:slide3.section')} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center py-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            {t('slides:slide3.title')}
          </h1>
        </motion.div>

        <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-8 py-6">
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-b from-primary/30 to-transparent rounded-xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            <div className="relative flex flex-col h-full bg-slate-900/40 border border-primary/20 rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 overflow-hidden"
                  >
                    <img src={claudeImage} alt="Claude CLI" className="w-10 h-10 object-contain" />
                  </motion.div>
                  <h2 className="text-3xl font-bold tracking-tight">
                    {t('slides:slide3.claude_cli')}
                  </h2>
                </div>
                <span className="px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-bold uppercase">
                  {t('slides:slide3.claude_badge')}
                </span>
              </div>
              <p className="text-slate-400 text-lg leading-relaxed">
                {t('slides:slide3.claude_description')}
              </p>

              <div className="space-y-3">
                <h3 className="text-primary text-sm font-bold uppercase tracking-wider">
                  {t('slides:slide3.strengths')}
                </h3>
                <ul className="space-y-3">
                  {claudeStrengths.map((strength, index) => (
                    <motion.li
                      key={index}
                      custom={index}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex items-start space-x-3"
                    >
                      <MdCheckCircle className="text-primary mt-0.5" size={18} />
                      <span className="text-base font-medium">{strength}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-primary/10">
                <h3 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-3">
                  {t('slides:slide3.limitations')}
                </h3>
                <ul className="space-y-3 opacity-70">
                  {claudeLimitations.map((limitation, index) => (
                    <motion.li
                      key={index}
                      custom={index + 4}
                      variants={listItemVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex items-start space-x-3"
                    >
                      <MdRemoveCircleOutline size={18} className="mt-0.5" />
                      <span className="text-base">{limitation}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.02 }}
            className="relative flex flex-col h-full bg-slate-900/20 border border-slate-800 rounded-xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-14 h-14 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700 overflow-hidden"
                >
                  <img src={cursorImage} alt="Cursor" className="w-10 h-10 object-contain" />
                </motion.div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-300">
                  {t('slides:slide3.cursor')}
                </h2>
              </div>
              <span className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-sm font-bold uppercase">
                {t('slides:slide3.cursor_badge')}
              </span>
            </div>
            <p className="text-slate-500 text-base leading-relaxed">
              {t('slides:slide3.cursor_description')}
            </p>

            <div className="space-y-3">
              <h3 className="text-slate-400 text-sm font-bold uppercase tracking-wider">
                {t('slides:slide3.strengths')}
              </h3>
              <ul className="space-y-3">
                {cursorStrengths.map((strength, index) => (
                  <motion.li
                    key={index}
                    custom={index}
                    variants={listItemVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex items-start space-x-3"
                  >
                    <MdCheckCircle className="text-slate-500 mt-0.5" size={18} />
                    <span className="text-base font-medium text-slate-300">{strength}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <h3 className="text-slate-600 text-sm font-bold uppercase tracking-wider mb-3">
                {t('slides:slide3.limitations')}
              </h3>
              <ul className="space-y-3 opacity-70">
                {cursorLimitations.map((limitation, index) => (
                  <motion.li
                    key={index}
                    custom={index + 4}
                    variants={listItemVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex items-start space-x-3"
                  >
                    <MdRemoveCircleOutline size={18} className="mt-0.5" />
                    <span className="text-base">{limitation}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </main>

        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="py-4"
        >
          <div className="bg-primary/10 border border-primary/30 rounded-xl px-6 py-4 flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            >
              <MdLightbulb className="text-primary" size={22} />
            </motion.div>
            <p className="text-base italic">
              "{t('slides:slide3.quote')}{' '}
              <span className="text-primary font-bold">
                {t('slides:slide3.quote_highlight')}
              </span>"
            </p>
          </div>
        </motion.footer>
      </div>

      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden opacity-20">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.05, 0.1, 0.05],
          }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]"
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(#d97959 0.5px, transparent 0.5px)',
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="fixed bottom-10 right-10 flex gap-4">
        <NavButton direction="prev" onClick={goToPrev} />
        <NavButton direction="next" onClick={goToNext} variant="primary" />
        <LanguageSwitcher />
      </div>
    </div>
  );
}
