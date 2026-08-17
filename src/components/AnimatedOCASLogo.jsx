import React from 'react';
import { motion } from 'framer-motion';
import DESIGN_TOKENS from '../constants/designTokens';

const AnimatedOCASLogo = ({ size = 200 }) => {
  const { colors, animation } = DESIGN_TOKENS;

  // Logo container variants
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: animation.easing.easeOut,
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  // Outer ring rotation (counter-clockwise)
  const outerRingVariants = {
    hidden: { opacity: 0, rotateZ: 0 },
    visible: {
      opacity: 1,
      rotateZ: 360,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
        rotateZ: {
          duration: 3,
          ease: 'linear',
          repeat: Infinity,
        },
      },
    },
  };

  // Inner circle with pulse
  const innerCircleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
    pulse: {
      opacity: [0.7, 1, 0.7],
      transition: {
        duration: 2,
        ease: 'easeInOut',
        repeat: Infinity,
        delay: 1.8,
      },
    },
  };

  // Glow effect
  const glowVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: [0, 0.4, 0.2],
      scale: [0.9, 1.1, 1],
      transition: {
        duration: 1.5,
        ease: 'easeInOut',
        delay: 0.4,
      },
    },
    pulse: {
      opacity: [0.2, 0.4, 0.2],
      scale: [1, 1.15, 1],
      transition: {
        duration: 2.5,
        ease: 'easeInOut',
        repeat: Infinity,
        delay: 1.8,
      },
    },
  };

  return (
    <motion.div
      className="flex items-center justify-center relative"
      style={{ width: size, height: size }}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Glow background */}
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: size * 0.8,
          height: size * 0.8,
          backgroundColor: colors.accent,
        }}
        variants={glowVariants}
        animate={['visible', 'pulse']}
        initial="hidden"
      />

      {/* SVG Logo Container */}
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        className="relative z-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Ring (rotating) */}
        <motion.g
          variants={outerRingVariants}
          initial="hidden"
          animate="visible"
          style={{ transformOrigin: '100px 100px' }}
        >
          <circle
            cx="100"
            cy="100"
            r="75"
            fill="none"
            stroke={colors.primary}
            strokeWidth="12"
            strokeDasharray="471"
            strokeDashoffset="118"
          />
        </motion.g>

        {/* Top arc - Dark Green */}
        <motion.path
          d="M 60 45 A 50 50 0 0 1 140 45"
          fill="none"
          stroke={colors.secondary}
          strokeWidth="16"
          strokeLinecap="round"
          variants={innerCircleVariants}
          initial="hidden"
          animate={['visible', 'pulse']}
        />

        {/* Right accent - Teal */}
        <motion.path
          d="M 130 70 A 45 45 0 0 1 145 125"
          fill="none"
          stroke={colors.accent}
          strokeWidth="14"
          strokeLinecap="round"
          variants={innerCircleVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.1 }}
        />

        {/* Bottom accent - Teal */}
        <motion.path
          d="M 100 155 A 50 50 0 0 1 70 140"
          fill="none"
          stroke={colors.accent}
          strokeWidth="14"
          strokeLinecap="round"
          variants={innerCircleVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        />

        {/* Left accent - Dark Green */}
        <motion.path
          d="M 60 100 A 45 45 0 0 1 55 55"
          fill="none"
          stroke={colors.secondary}
          strokeWidth="14"
          strokeLinecap="round"
          variants={innerCircleVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.15 }}
        />

        {/* Center eye - Inner circle */}
        <motion.circle
          cx="100"
          cy="100"
          r="20"
          fill={colors.secondary}
          variants={innerCircleVariants}
          initial="hidden"
          animate={['visible', 'pulse']}
          transition={{ delay: 0.3 }}
        />

        {/* Center dot */}
        <motion.circle
          cx="100"
          cy="100"
          r="8"
          fill={colors.background}
          variants={innerCircleVariants}
          initial="hidden"
          animate={['visible', 'pulse']}
          transition={{ delay: 0.4 }}
        />
      </svg>
    </motion.div>
  );
};

export default AnimatedOCASLogo;
