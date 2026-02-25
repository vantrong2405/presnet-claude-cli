import { MdTerminal as MdTerminalIcon } from 'react-icons/md';

interface PresentationHeaderProps {
  currentSlide: number;
  totalSlides: number;
  subtitle?: string;
}

export function PresentationHeader({ currentSlide, totalSlides, subtitle }: PresentationHeaderProps) {
  return (
    <header className="flex justify-between items-center pb-6 border-b border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
          <MdTerminalIcon className="text-white" size={22} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white leading-tight">Claude CLI</h2>
          <p className="text-xs text-white/50 uppercase tracking-wider">{subtitle}</p>
        </div>
      </div>
      <div className="text-white/50 font-mono text-base">
        {String(currentSlide).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
      </div>
    </header>
  );
}
