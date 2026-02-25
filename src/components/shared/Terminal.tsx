import { motion } from 'framer-motion';
import type { TerminalLine } from '@/types/presentation.types';
import {
  MdCheckCircle as CheckCircle,
  MdInfo as Info,
  MdWarning as Warning,
  MdPerson,
  MdSmartToy,
} from 'react-icons/md';

interface TerminalProps {
  title?: string;
  lines: TerminalLine[];
  className?: string;
  variant?: 'slide1' | 'slide2';
}

export function Terminal({
  title = 'zsh — claude-code',
  lines,
  className = '',
  variant = 'slide2',
}: TerminalProps) {
  const getIcon = (type: TerminalLine['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="text-green-500" size={14} />;
      case 'info':
        return <Info className="text-blue-400" size={14} />;
      case 'warning':
        return <Warning className="text-yellow-500" size={14} />;
      default:
        return null;
    }
  };

  const getLineClass = (type: TerminalLine['type']) => {
    switch (type) {
      case 'command':
        return 'text-white font-medium';
      case 'success':
        return 'text-green-500';
      case 'info':
        return 'text-blue-400';
      case 'warning':
        return 'text-yellow-500';
      case 'prompt':
        return 'text-primary/80';
      case 'user':
        return 'text-white font-medium';
      case 'assistant':
        return 'text-stone-300';
      default:
        return 'text-stone-300';
    }
  };

  const isLastAssistant = (index: number) => {
    return index === lines.length - 1 && lines[index].type === 'assistant';
  };

  // Check if we should show avatar for user/assistant messages
  // Only show avatar if it's the first message or different from previous type
  const shouldShowAvatar = (index: number, currentType: string) => {
    if (currentType !== 'user' && currentType !== 'assistant') return false;
    if (index === 0) return true;
    const prevType = lines[index - 1].type;
    return prevType !== currentType;
  };

  return (
    <div className={`bg-[#0d0d0d] rounded-xl border border-stone-800 overflow-hidden font-mono text-sm ${className}`}>
      {/* Window Header */}
      <div className="bg-stone-900/80 px-4 py-3 flex items-center justify-between border-b border-stone-800">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="text-stone-500 text-xs">{title}</div>
        <div className="w-12" />
      </div>

      {/* Window Content */}
      <div className="p-5 space-y-2.5 min-h-[320px]">
        {lines.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.15 }}
            className="flex items-start gap-2"
          >
            {line.type === 'prompt' && (
              <>
                <span className="text-primary/80">{line.content}</span>
                <span className="text-white/40">$</span>
              </>
            )}
            {getIcon(line.type)}
            {line.type === 'user' && shouldShowAvatar(index, 'user') && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex items-center gap-2 shrink-0"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center border border-primary/40 shadow-lg shadow-primary/20">
                  <MdPerson className="text-white" size={14} />
                </div>
                <span className="text-primary text-xs font-bold">YOU</span>
              </motion.div>
            )}
            {line.type === 'assistant' && shouldShowAvatar(index, 'assistant') && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="flex items-center gap-2 shrink-0"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center border border-green-400/40 shadow-lg shadow-green-500/20">
                  <MdSmartToy className="text-white" size={14} />
                </div>
                <span className="text-green-400 text-xs font-bold">CLAUDE</span>
              </motion.div>
            )}
            <span className={getLineClass(line.type)}>{line.content}</span>
            {isLastAssistant(index) && variant === 'slide1' && (
              <span className="inline-block w-1.5 h-5 bg-green-400 ml-1 animate-[blink_1s_infinite]" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
