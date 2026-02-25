interface SlideIndicatorProps {
  current: number;
  total: number;
  variant?: 'dots' | 'number' | 'both';
  className?: string;
}

export function SlideIndicator({
  current,
  total,
  variant = 'both',
  className = '',
}: SlideIndicatorProps) {
  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {variant !== 'dots' && (
        <div className="text-[10px] font-mono tracking-widest text-white/30 uppercase">
          {String(current).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </div>
      )}
      {variant !== 'number' && (
        <div className="flex gap-1.5">
          {Array.from({ length: total }).map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full ${
                index === current - 1
                  ? 'w-8 bg-primary'
                  : 'w-2 bg-white/10'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
