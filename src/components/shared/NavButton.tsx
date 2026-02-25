import { MdChevronLeft as ChevronLeft, MdChevronRight as ChevronRight } from 'react-icons/md';
import { motion } from 'framer-motion';

interface NavButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  variant?: 'default' | 'primary';
}

export function NavButton({
  direction,
  onClick,
  disabled = false,
  className = '',
  variant = 'default',
}: NavButtonProps) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;

  const baseClasses = 'p-3 rounded-full';
  const variantClasses =
    variant === 'primary'
      ? 'bg-primary text-white'
      : 'bg-white/5 border border-white/10';

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses} ${disabled ? 'opacity-30 cursor-not-allowed' : ''} ${className}`}
      aria-label={direction === 'prev' ? 'Previous slide' : 'Next slide'}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Icon className="text-white/60" size={20} />
    </motion.button>
  );
}
