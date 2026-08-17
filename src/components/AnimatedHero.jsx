import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedOCASLogo from './AnimatedOCASLogo';
import OrbitingRings from './OrbitingRings';
import DESIGN_TOKENS from '../constants/designTokens';

const AnimatedHero = () => {
  const { colors, animation } = DESIGN_TOKENS;

  // Tagline text variants
  const taglineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: animation.easing.easeOut,
      },
    },
  };

  // Button variants
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: animation.easing.easeOut,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
    hover: {
      scale: 1.05,
      boxShadow: `0 0 30px ${colors.accent}`,
      transition: {
        duration: 0.3,
      },
    },
    tap: {
      scale: 0.98,
    },
  };

  // Container for stagger effect
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0,
      },
    },
  };

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: colors.background }}
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, ${colors.darkBackground} 0%, ${colors.background} 100%)`,
        }}
      />

      {/* Content container */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo and Orbiting Rings */}
        <div className="relative w-96 h-96 flex items-center justify-center mb-8">
          {/* Orbiting rings */}
          <OrbitingRings size={500} />

          {/* Animated logo */}
          <div className="relative z-20">
            <AnimatedOCASLogo size={240} />
          </div>
        </div>

        {/* Tagline */}
        <motion.div
          className="text-center mt-12"
          variants={taglineVariants}
          initial="hidden"
          animate="visible"
          transition={{
            delay: 2,
            duration: 0.8,
            ease: animation.easing.easeOut,
          }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: colors.secondary }}>
            Intelligent Solutions
          </h1>
          <p className="text-lg md:text-xl max-w-2xl" style={{ color: colors.text }}>
            For Enterprise Growth and Digital Transformation
          </p>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={buttonVariants}
          transition={{ delay: 3 }}
          className="mt-12"
        >
          <Link to="/demo">
            <motion.button
              className="px-8 py-4 rounded-lg font-semibold text-white text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                backgroundColor: colors.primary,
                focusRingColor: colors.accent,
              }}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              Schedule a Demo
            </motion.button>
          </Link>
        </motion.div>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.3, duration: 0.6 }}
          className="mt-6"
        >
          <Link
            to="/services"
            className="text-sm font-semibold transition-colors duration-300"
            style={{ color: colors.primary }}
          >
            Explore our services →
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          ease: 'easeInOut',
          repeat: Infinity,
          delay: 3.5,
        }}
      >
        <svg
          className="w-6 h-6"
          style={{ color: colors.primary }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default AnimatedHero;
