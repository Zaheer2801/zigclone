import React from 'react';
import { motion } from 'framer-motion';
import DESIGN_TOKENS from '../constants/designTokens';

const GlowingText = ({ text = 'OCAS', delay = 0 }) => {
  const { colors } = DESIGN_TOKENS;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: delay,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      scale: 0.5,
      y: 20,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.34, 1.56, 0.64, 1], // Custom bounce easing
      },
    },
  };

  return (
    <motion.div
      className="flex items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {text.split('').map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block font-bold text-7xl md:text-8xl"
          style={{
            color: colors.text,
            textShadow: `
              0 0 10px ${colors.textGlow},
              0 0 20px ${colors.primary},
              0 0 40px ${colors.accent},
              0 0 80px rgba(29, 183, 127, 0.5)
            `,
            letterSpacing: '0.05em',
          }}
          variants={letterVariants}
        >
          {letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default GlowingText;
