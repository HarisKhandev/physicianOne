'use client';

import { motion } from '@/lib/animations/motion';
import { cn } from '@/lib/utils/cn';

export function AuthCard({ className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cn(
        'rounded-2xl glass-card p-5 shadow-luxury sm:p-6',
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
