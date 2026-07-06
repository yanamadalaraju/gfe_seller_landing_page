import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';

/* ------------------------------------------------------------------ */
/*  Shared variants                                                     */
/* ------------------------------------------------------------------ */
const baseTransition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: baseTransition },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/* ------------------------------------------------------------------ */
/*  Reveal wrapper — fades children in when scrolled into view          */
/* ------------------------------------------------------------------ */
interface RevealProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
}

export function Reveal({
  children,
  variants = fadeUp,
  className,
  delay = 0,
  once = true,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stagger group — staggers children reveal on scroll                  */
/* ------------------------------------------------------------------ */
interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  once?: boolean;
}

export function StaggerGroup({ children, className, once = true }: StaggerGroupProps) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stagger item — must be a child of StaggerGroup                      */
/* ------------------------------------------------------------------ */
interface StaggerItemProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
}

export function StaggerItem({ children, variants = fadeUp, className }: StaggerItemProps) {
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hover scale wrapper                                                 */
/* ------------------------------------------------------------------ */
interface HoverScaleProps {
  children: ReactNode;
  className?: string;
  scale?: number;
}

export function HoverScale({ children, className, scale = 1.03 }: HoverScaleProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale }}
      whileTap={{ scale: scale * 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}
