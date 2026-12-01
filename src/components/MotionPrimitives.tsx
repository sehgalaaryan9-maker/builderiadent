import { useEffect, useState, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export const EDITORIAL_EASE: readonly [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.12,
} as const;

export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}

export function ScrollProgressBar() {
  const hydrated = useHydrated();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });
  const shouldReduceMotion = useReducedMotion();

  if (!hydrated || shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed inset-x-0 top-0 z-[70] h-[2px] bg-gradient-to-r from-[#1A3429] via-[#C5AE87] to-[#1A3429] pointer-events-none"
    />
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Keeps opacity at 1 in SSR and initial render so essential content is never hidden
 * behind opacity: 0 if JS or scroll triggers have not run.
 */
export function RevealBlock({
  children,
  className = '',
  delay = 0,
  yOffset = 14,
}: RevealBlockProps) {
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  if (!hydrated || shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.55, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  immediate?: boolean;
}

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.07,
  immediate = false,
}: StaggerContainerProps) {
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  if (!hydrated || shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: staggerDelay,
            },
          },
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className = '' }: StaggerItemProps) {
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  if (!hydrated || shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 1, y: 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealMaskProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

export function ImageRevealMask({
  children,
  className = '',
  immediate = false,
  delay = 0.08,
}: ImageRevealMaskProps) {
  const hydrated = useHydrated();
  const shouldReduceMotion = useReducedMotion();

  if (!hydrated || shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = { scale: 1.025, opacity: 1 };
  const target = { scale: 1, opacity: 1 };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.75, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
