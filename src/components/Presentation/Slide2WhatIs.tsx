import { useTranslation } from 'react-i18next';
import { Terminal } from '@/components/shared/Terminal';
import { NavButton } from '@/components/shared/NavButton';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import claudeImage from '/claude.png';
import {
  MdCloudOff,
  MdFolderOpen,
  MdExtension,
  MdVisibilityOff,
  MdAllInclusive,
  MdFlashOn,
} from 'react-icons/md';
import { SLIDE_2_TERMINAL_LINES } from '@/constants/presentation.constants';
import type { SlideProps } from '@/components/Presentation/types';

interface Slide2Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

export function Slide2WhatIs({ goToPrev, goToNext, currentSlide, totalSlides }: Slide2Props) {
  const { t } = useTranslation(['common', 'slides']);

  const BULLET_POINTS = [
    {
      icon: 'claude',
      title: t('slides:slide2.point1.title'),
      description: t('slides:slide2.point1.description'),
    },
    {
      icon: MdCloudOff,
      title: t('slides:slide2.point2.title'),
      description: t('slides:slide2.point2.description'),
    },
    {
      icon: MdFolderOpen,
      title: t('slides:slide2.point3.title'),
      description: t('slides:slide2.point3.description'),
    },
    {
      icon: MdExtension,
      title: t('slides:slide2.point4.title'),
      description: t('slides:slide2.point4.description'),
    },
  ];

  const BENEFITS = [
    { icon: MdVisibilityOff, text: t('slides:slide2.benefit1') },
    { icon: MdAllInclusive, text: t('slides:slide2.benefit2') },
    { icon: MdFlashOn, text: t('slides:slide2.benefit3') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-stone-200">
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

        {/* Section Title - Moved out of header */}
        <div className="pt-8">
          <SectionBadge sectionKey={t('slides:slide2.section')} />
        </div>

        {/* Main Content */}
        <main className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-8 py-8 items-center">
          {/* Left Side: Content */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-primary font-semibold tracking-widest text-base uppercase">
                {t('slides:slide2.category')}
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                {t('slides:slide2.title')} <br />
                <span className="text-primary">{t('slides:slide2.title_highlight')}</span>
              </h1>
            </div>

            <ul className="space-y-4">
              {BULLET_POINTS.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <div className="mt-1 bg-primary/20 p-2 rounded-lg flex items-center justify-center">
                    {typeof point.icon === 'string' && point.icon === 'claude' ? (
                      <img src={claudeImage} alt="Claude" className="w-6 h-6 object-contain" />
                    ) : (
                      <point.icon className="text-primary" size={22} />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{point.title}</h3>
                    <p className="text-stone-400 text-base">{point.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            {/* Benefits */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-primary font-bold text-lg">{t('slides:slide2.section_title')}</span>
              <div className="flex flex-wrap gap-6 mt-3">
                {BENEFITS.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-base">
                    <benefit.icon className="text-primary/70" size={20} />
                    <span>{benefit.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Terminal UI */}
          <div className="relative">
            <Terminal
              title="zsh — claude-cli — 80x24"
              lines={SLIDE_2_TERMINAL_LINES}
              variant="slide2"
              className="w-full"
            />
          </div>
        </main>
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
