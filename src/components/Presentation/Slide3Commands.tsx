import { useTranslation } from 'react-i18next';
import claudeImage from '/claude.png';
import {
  MdPlayArrow,
  MdMemory,
  MdSettings,
  MdLightbulb,
} from 'react-icons/md';
import { motion, type Variants } from 'framer-motion';
import { NavButton } from '@/components/shared/NavButton';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import type { SlideProps } from '@/components/Presentation/types';

interface Slide5Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring' as const, stiffness: 300, damping: 24 },
  },
};

export function Slide5Commands({ goToPrev, goToNext, currentSlide, totalSlides }: Slide5Props) {
  const { t } = useTranslation(['common', 'slides']);

  const COMMAND_GROUPS = {
    essential: {
      title: t('slides:slide9.essential.title'),
      icon: 'claude',
      commands: [
        { cmd: '/init', desc: t('slides:slide9.essential.cmd1') },
        { cmd: '/clear', desc: t('slides:slide9.essential.cmd2') },
        { cmd: '/compact', desc: t('slides:slide9.essential.cmd3') },
      ],
    },
    session: {
      title: t('slides:slide9.session.title'),
      icon: MdMemory,
      commands: [
        { cmd: 'claude', desc: t('slides:slide9.session.cmd1') },
        { cmd: 'claude -c', desc: t('slides:slide9.session.cmd2') },
        { cmd: 'claude -r', desc: t('slides:slide9.session.cmd3') },
      ],
    },
    config: {
      title: t('slides:slide9.config.title'),
      icon: MdSettings,
      commands: [
        { cmd: 'config set', desc: t('slides:slide9.config.cmd1') },
        { cmd: 'permission.allow', desc: t('slides:slide9.config.cmd2') },
        { cmd: '--skip-permissions', desc: t('slides:slide9.config.cmd3') },
      ],
    },
    agent: {
      title: t('slides:slide9.agent.title'),
      icon: MdLightbulb,
      commands: [
        { cmd: 'rules/', desc: t('slides:slide9.agent.cmd1') },
        { cmd: 'agents/', desc: t('slides:slide9.agent.cmd2') },
        { cmd: 'skills/', desc: t('slides:slide9.agent.cmd3') },
      ],
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-slate-100">
      {/* Container */}
      <div className="flex flex-col h-full px-8 py-6 max-w-7xl mx-auto">
        {/* Header - Synced */}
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
        <div className="flex justify-center pt-6">
          <SectionBadge sectionKey={t('slides:slide9.section')} />
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center py-3 flex flex-col items-center gap-2"
        >
          <div className="flex items-center gap-2 px-4 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Live Demo</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-1">
            <span className="text-primary">⚡</span> {t('slides:slide9.title')}
          </h1>
        </motion.div>

        {/* Commands Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-5 py-4"
        >
          {Object.values(COMMAND_GROUPS).map((group, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ scale: 1.02, borderColor: 'rgba(217, 121, 87, 0.3)' }}
              className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden"
            >
              {/* Group Header */}
              <div className="bg-zinc-900 px-5 py-3 flex items-center gap-2 border-b border-zinc-800">
                {typeof group.icon === 'string' && group.icon === 'claude' ? (
                  <img src={claudeImage} alt="Claude" className="w-6 h-6 object-contain" />
                ) : (
                  <group.icon className="text-primary" size={22} />
                )}
                <h3 className="text-white font-bold text-base">{group.title}</h3>
              </div>

              {/* Commands List */}
              <div className="p-4 space-y-3">
                {group.commands.map((cmd, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <MdPlayArrow className="text-primary mt-1" size={18} />
                    <div className="flex-1">
                      <code className="text-primary font-mono text-sm bg-primary/10 px-3 py-1.5 rounded block">
                        {cmd.cmd}
                      </code>
                      <p className="text-slate-300 text-sm mt-1">{cmd.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center py-2"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-lg px-4 py-2">
            <MdLightbulb className="text-primary" size={18} />
            <p className="text-sm italic text-white">
              {t('slides:slide9.quote')} <span className="text-primary font-bold">{t('slides:slide9.quote_highlight')}</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(#d97959 0.5px, transparent 0.5px)',
            backgroundSize: '24px 24px',
          }}
        />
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
