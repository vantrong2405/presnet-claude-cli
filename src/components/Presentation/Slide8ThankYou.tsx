import { useTranslation } from 'react-i18next';
import claudeImage from '/claude.png';
import { MdConnectWithoutContact, MdLightbulb, MdCode } from 'react-icons/md';
import type { SlideProps } from '@/components/Presentation/types';
import { NavButton } from '@/components/shared/NavButton';
import { SlideIndicator } from '@/components/shared/SlideIndicator';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import { PRESENTATION_META } from '@/constants/presentation.constants';

interface Slide8Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

export function Slide8ThankYou({ goToPrev, currentSlide, totalSlides }: Slide8Props) {
  const { t } = useTranslation(['common', 'slides']);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark overflow-hidden">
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
        <div className="flex justify-center pt-8">
          <SectionBadge sectionKey={t('slides:slide12.section')} />
        </div>

        {/* Main Content */}
        <div className="flex-grow flex flex-col items-center justify-center text-center py-8">
          {/* Ambient Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

          {/* Call to Actions */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-4">
            <a
              href="https://claude.ai/code"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-full transition-all duration-300"
            >
              <MdConnectWithoutContact className="text-primary" size={24} />
              <span className="text-white text-lg font-medium">Try Claude CLI</span>
            </a>
            <a
              href="https://www.aitmpl.com/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 rounded-full transition-all duration-300"
            >
              <MdCode className="text-blue-400" size={24} />
              <span className="text-white text-lg font-medium">Community Skills</span>
            </a>
            <a
              href="https://docs.anthropic.com/en/docs/build-with-claude/claude-for-developers"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all duration-300"
            >
              <MdLightbulb className="text-white/60" size={24} />
              <span className="text-white/80 text-lg font-medium">Documentation</span>
            </a>
          </div>
        </div>

        {/* Author & Company Footer */}
        <footer className="text-center py-4 space-y-2">
          <div className="flex items-center justify-center gap-4 text-white/50 text-base">
            <span>{PRESENTATION_META.author}</span>
            <span className="text-white/20">|</span>
            <span>{PRESENTATION_META.company}</span>
          </div>
          <p className="text-sm text-white/30">
            Made with Claude CLI + React + Tailwind CSS v4
          </p>
          <p className="text-lg text-primary font-medium">
            Cảm ơn mấy anh đã theo dõi đến cuối nhé!
          </p>
        </footer>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(217, 121, 87, 0.3) 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Navigation */}
      <div className="fixed bottom-10 right-10 flex gap-4">
        <NavButton direction="prev" onClick={goToPrev} />
        <LanguageSwitcher />
      </div>

      {/* Slide Indicator */}
      <div className="fixed bottom-10 left-10">
        <SlideIndicator current={currentSlide} total={totalSlides} variant="dots" />
      </div>
    </div>
  );
}
