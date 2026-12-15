'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function AnimatedSection({ children, delay = 0, className, style }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity', ...style }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
