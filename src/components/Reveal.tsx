'use client';

/**
 * =====================================================
 * REVEAL — ANIMAÇÃO DE ENTRADA (FADE + SLIDE-UP)
 * =====================================================
 *
 * Componente reutilizável de animação discreta.
 * Usa Framer Motion com respeito a prefers-reduced-motion.
 *
 * COMO USAR:
 *   <Reveal delay={0.1}> ...conteúdo... </Reveal>
 *
 * Props:
 *   delay   -> atraso em segundos (default 0)
 *   y       -> deslocamento vertical inicial em px
 *   once    -> anima apenas uma vez (default true)
 */

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({ children, className, delay = 0, y = 32, once = true }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}