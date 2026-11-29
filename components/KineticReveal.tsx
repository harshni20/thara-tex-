'use client';

import { motion } from 'framer-motion';

interface KineticRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function KineticReveal({
  children,
  className = '',
  delay = 0,
}: KineticRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36, clipPath: 'inset(0 0 8% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.85,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
