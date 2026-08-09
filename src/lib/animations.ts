/**
 * =====================================================
 * VARIANTES DE ANIMAÇÃO — FRAMER MOTION
 * =====================================================
 *
 * Penas as animações minimalistas permitidas no projeto:
 *  - fade-in
 *  - slide-up
 *  - stagger (escala suave)
 *
 * NADA de partículas, rotações, loops ou elementos
 * contínuos. As transições são discretas e refinadas.
 */

import type { Variants } from 'framer-motion';

/** Curva de easing elegante (ease-out cúbico estendido). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade + slide up (usado em pratodos os reveals). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

/** Fade-in puro (sem movimento). */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE } },
};

/**
 * Container de stagger: anima os filhos em sequência.
 * Uso: <motion.div variants={stagger(0.12)} initial="hidden"
 *                    whileInView="visible" viewport={{ once: true }}>
 */
export const stagger = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});