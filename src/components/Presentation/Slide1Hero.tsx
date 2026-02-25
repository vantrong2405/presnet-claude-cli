import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Terminal } from '@/components/shared/Terminal';
import { NavButton } from '@/components/shared/NavButton';
import { SlideIndicator } from '@/components/shared/SlideIndicator';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { PRESENTATION_META } from '@/constants/presentation.constants';
import type { SlideProps } from '@/components/Presentation/types';
import claudeImage from '/claude.png';

interface Slide1HeroProps extends SlideProps {
  currentSlide: number;
  totalSlides: number;
  goToNext: () => void;
}

export function Slide1Hero({ goToNext, currentSlide, totalSlides }: Slide1HeroProps) {
  const { t } = useTranslation(['common', 'slides']);

  const terminalLines = [
    { type: 'prompt' as const, content: '~/dev/projects' },
    { type: 'command' as const, content: 'npx @anthropic-ai/claude-code' },
    { type: 'info' as const, content: '✓ Claude CLI v1.0 initialized' },
    { type: 'info' as const, content: '✓ Connected to Claude Sonnet 4.5' },
    { type: 'prompt' as const, content: '~/dev/projects' },
    { type: 'command' as const, content: 'claude' },
    { type: 'prompt' as const, content: '~/dev/projects' },
    { type: 'user' as const, content: t('slides:slide1.terminal.greeting') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.intro') },
    { type: 'user' as const, content: t('slides:slide1.terminal.question') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.intro_response') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.rules') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.skills') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.sub_agents') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.slash_commands') },
    { type: 'assistant' as const, content: t('slides:slide1.terminal.hooks') },
  ];

  return (
    <div className="relative w-screen h-screen flex flex-col overflow-hidden bg-background-dark selection:bg-primary/30 selection:text-primary">
      {/* Top Bar - Synced */}
      <div className="absolute top-0 left-0 right-0 px-8 py-6 flex justify-between items-center z-20">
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
      </div>

      {/* Main Content - 2 Columns */}
      <div className="flex-grow flex items-center px-8 pt-24 pb-8">
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Title & Presenter Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 pr-8"
          >
            {/* PRESENTATION Title */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-6xl md:text-7xl font-black text-green-400 uppercase tracking-tighter mb-2">
                {t('slides:slide1.title')}
              </h1>
              <div className="h-2 w-40 bg-primary rounded-full mb-6" />
            </motion.div>

            {/* Topic */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                {t('slides:slide1.topic')}
              </h2>
              <p className="text-xl text-white/60">{t('slides:slide1.subtitle')}</p>
            </motion.div>

            {/* Divider */}
            <div className="w-full h-px bg-white/10 my-6" />

            {/* Presenter Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-3"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-white/40 text-sm uppercase tracking-wider">{t('common:presenter')}</span>
                <span className="text-white text-xl font-semibold">{PRESENTATION_META.author}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-white/40 text-sm uppercase tracking-wider">{t('common:company_label')}</span>
                <span className="text-white/80 text-lg">{PRESENTATION_META.company}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-white/40 text-sm uppercase tracking-wider">{t('common:team_label')}</span>
                <span className="text-red-400 text-lg font-medium">{t('common:team')}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Terminal Demo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative pl-4"
          >
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-[80px] pointer-events-none" />

            {/* Terminal Card */}
            <div className="relative">
              <div className="bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                <Terminal
                  title=""
                  lines={terminalLines}
                  variant="slide1"
                  className="w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-10 right-10 flex items-center gap-4">
        <NavButton direction="next" onClick={goToNext} variant="primary" />
        <LanguageSwitcher />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-10">
        <SlideIndicator current={currentSlide} total={totalSlides} variant="dots" />
      </div>
    </div>
  );
}
