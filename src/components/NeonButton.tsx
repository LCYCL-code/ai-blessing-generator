import React from 'react';
import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface NeonButtonProps extends HTMLMotionProps<'button'> {
  isLoading?: boolean;
  variant?: 'primary' | 'secondary';
  children?: React.ReactNode;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  className,
  isLoading,
  variant = 'primary',
  disabled,
  ...props
}) => {
  const baseStyles = "relative px-8 py-3 rounded-xl font-medium transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary/90 shadow-sm hover:shadow-md",
    secondary: "bg-cream-200 text-text-primary border border-cream-300 hover:bg-cream-300",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(baseStyles, variants[variant], className)}
      disabled={isLoading || disabled}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
        {children}
      </span>
    </motion.button>
  );
};
