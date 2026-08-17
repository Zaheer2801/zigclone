import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AnimatedOCASLogo from './AnimatedOCASLogo';
import Sparkles from './Sparkles';
import LightBeam from './LightBeam';
import GlowingText from './GlowingText';
import DESIGN_TOKENS from '../constants/designTokens';

const AnimatedHeroGlowing = () => {
  const { colors, animation } = DESIGN_TOKENS;
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Show additional content after animations
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  // Main container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  // Logo wrapper variants
  const logoWrapperVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: animation.easing.easeOut,
      },
    },
  };

  // CTA button variants
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: animation.easing.easeOut,
        delay: 3.2,
      },
    },
    hover: {
      scale: 1.08,
      boxShadow: `0 0 30px ${colors.primary}, 0 0 60px ${colors.accent}`,
      transition: {
        duration: 0.3,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  // Tagline variants
  const taglineVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: animation.easing.easeOut,
        delay: 3.5,
      },
    },
  };

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: colors.background }}
    >
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center,
              rgba(29, 183, 127, 0.1) 0%,
              rgba(0, 205, 167, 0.05) 30%,
              ${colors.background} 100%)`,
          }}
        />
      </motion.div>

      {/* Main content container */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Logo section with effects */}
        <motion.div
          className="relative w-80 h-80 flex items-center justify-center mb-12"
          variants={logoWrapperVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Sparkle effects around logo */}
          <Sparkles count={8} size={400} />

          {/* Light beam animation */}
          <LightBeam />

          {/* Main glow container */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(circle, ${colors.glow}, transparent)`,
              filter: 'blur(40px)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
              repeat: Infinity,
              delay: 1,
            }}
          />

          {/* Animated logo */}
          <div className="relative z-20">
            <AnimatedOCASLogo size={220} />
          </div>
        </motion.div>

        {/* Glowing OCAS text */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            ease: animation.easing.easeOut,
            delay: 1.2,
          }}
        >
          <GlowingText text="CAS" delay={1.5} />
        </motion.div>

        {/* Tagline */}
        {showContent && (
          <motion.div
            className="text-center mt-12 max-w-2xl px-4"
            variants={taglineVariants}
            initial="hidden"
            animate="visible"
          >
            <p
              className="text-lg md:text-xl font-light tracking-wide"
              style={{
                color: colors.text,
                textShadow: `0 0 20px rgba(29, 183, 127, 0.3)`,
              }}
            >
              Intelligent Solutions for Enterprise Growth
            </p>
          </motion.div>
        )}

        {/* CTA Button */}
        {showContent && (
          <motion.div
            className="mt-12"
            variants={buttonVariants}
            initial="hidden"
            animate="visible"
          >
            <Link to="/demo">
              <motion.button
                className="px-10 py-4 rounded-lg font-semibold text-white text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                  backgroundColor: colors.primary,
                  boxShadow: `0 0 20px rgba(29, 183, 127, 0.4)`,
                }}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Schedule a Demo
              </motion.button>
            </Link>
          </motion.div>
        )}

        {/* Secondary CTA */}
        {showContent && (
          <motion.div
            className="mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.8, duration: 0.6 }}
          >
            <Link
              to="/services"
              className="text-sm font-semibold transition-colors duration-300 hover:opacity-80"
              style={{
                color: colors.primary,
                textShadow: `0 0 10px ${colors.primary}`,
              }}
            >
              Explore our services →
            </Link>
          </motion.div>
        )}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-none"
        animate={{ y: [0, 12, 0] }}
        transition={{
          duration: 2,
          ease: 'easeInOut',
          repeat: Infinity,
          delay: 4,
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

export default AnimatedHeroGlowing;
