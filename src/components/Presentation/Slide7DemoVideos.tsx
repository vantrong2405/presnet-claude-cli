import { useState, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import {
  MdSmartToy,
  MdExtension,
  MdTerminal as MdTerminalIcon,
  MdPlayCircleOutline,
} from 'react-icons/md';
import { NavButton } from '@/components/shared/NavButton';
import { SlideIndicator } from '@/components/shared/SlideIndicator';
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher';
import { SectionBadge } from '@/components/shared/SectionBadge';
import type { SlideProps } from '@/components/Presentation/types';

interface Slide7Props extends SlideProps {
  currentSlide: number;
  totalSlides: number;
}

// Video panel component
interface VideoPanelProps {
  title: string;
  description: string;
  details: string[];
  videoSrc: string;
  icon: ComponentType<{ size?: number; className?: string }>;
  variant: 'subagent' | 'mcp';
}

function VideoPanel({ title, description, details, videoSrc, icon: Icon, variant }: VideoPanelProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      {/* Panel Header */}
      <div
        className={`h-12 border-b flex items-center px-4 gap-2 shrink-0 ${variant === 'subagent'
          ? 'bg-primary/10 border-primary/30'
          : 'bg-blue-500/10 border-blue-500/30'
          }`}
      >
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center ${variant === 'subagent' ? 'bg-primary/20' : 'bg-blue-500/20'
            }`}
        >
          <Icon className={variant === 'subagent' ? 'text-primary' : 'text-blue-400'} size={18} />
        </div>
        <span className="text-sm font-semibold text-white">{title}</span>
      </div>

      {/* Video Player */}
      <div className="flex-1 bg-black relative group">
        <video
          preload="metadata"
          controls
          className="w-full h-full min-h-[280px] object-cover"
          onLoadStart={() => setIsLoaded(true)}
        >
          <source src={videoSrc} type="video/webm" />
          <p className="text-white">
            Trình duyệt của bạn không hỗ trợ video element.{' '}
            <a href={videoSrc} className="text-primary underline">
              Tải video
            </a>
          </p>
        </video>

        {/* Loading indicator */}
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
            <MdPlayCircleOutline className="text-zinc-600 animate-pulse" size={48} />
          </div>
        )}
      </div>

      {/* Description */}
      <div className="p-4 bg-zinc-900/50 border-t border-zinc-800">
        <p className="text-zinc-400 text-sm leading-relaxed mb-3">{description}</p>
        <ul className="space-y-2">
          {details.map((detail, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-zinc-500">
              <span className="text-primary mt-0.5">•</span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Slide7DemoVideos({ goToPrev, goToNext, currentSlide, totalSlides }: Slide7Props) {
  const { t } = useTranslation(['common', 'slides']);

  const VIDEOS = [
    {
      title: t('slides:slide11.subagent_title'),
      description: t('slides:slide11.subagent_desc'),
      details: [
        'Tạo subagent qua /agents với prompt định nghĩa vai trò',
        'Phân quyền tools call (ví dụ: MCP Playwright)',
        'Ví dụ subagent: review UI/UX, kiểm tra logic flow, testing UI, review PR',
      ],
      videoSrc: '/review-ui-ux.webm',
      icon: MdSmartToy,
      variant: 'subagent' as const,
    },
    {
      title: t('slides:slide11.mcp_title'),
      description: t('slides:slide11.mcp_desc'),
      details: [
        'Demo: 2 subagent ui-ux-reviewer và ui-tester',
        'Claude tự động lựa chọn subagent phù hợp',
        'Kết hợp MCP Playwright để thao tác UI',
      ],
      videoSrc: '/ui-tester.webm',
      icon: MdExtension,
      variant: 'mcp' as const,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background-dark-2 text-stone-200">
      {/* Container */}
      <div className="flex flex-col h-full px-8 py-6 max-w-7xl mx-auto">
        {/* Header - Synced */}
        <header className="flex justify-between items-center pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <MdTerminalIcon className="text-white" size={22} />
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
          <SectionBadge sectionKey={t('slides:slide11.section')} />
        </div>

        {/* Main Content */}
        <main className="flex-grow py-8 overflow-y-auto">
          {/* Key Concept */}
          <div className="mb-6 bg-primary/5 border border-primary/20 rounded-xl p-4">
            <p className="text-sm text-zinc-300 leading-relaxed">
              <span className="text-primary font-semibold">Khi nhận yêu cầu từ người dùng</span>, Claude sẽ{' '}
              <span className="text-white font-semibold">tự động lựa chọn subagent phù hợp</span> và sử dụng
              các tools đã được gán sẵn cho subagent đó (ví dụ MCP Playwright).
            </p>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-h-[calc(100vh-320px)]">
            {VIDEOS.map((video) => (
              <VideoPanel
                key={video.title}
                title={video.title}
                description={video.description}
                details={video.details}
                videoSrc={video.videoSrc}
                icon={video.icon}
                variant={video.variant}
              />
            ))}
          </div>
        </main>
      </div>

      {/* Navigation */}
      <div className="fixed bottom-10 right-10 flex gap-4">
        <NavButton direction="prev" onClick={goToPrev} />
        <NavButton direction="next" onClick={goToNext} variant="primary" />
        <LanguageSwitcher />
      </div>

      {/* Slide Indicator */}
      <div className="fixed bottom-10 left-10">
        <SlideIndicator current={currentSlide} total={totalSlides} variant="dots" />
      </div>
    </div>
  );
}
