import React from 'react';
import { motion } from 'framer-motion';
import DESIGN_TOKENS from '../constants/designTokens';

const LightBeam = () => {
  const { colors } = DESIGN_TOKENS;

  const beamVariants = {
    hidden: {
      opacity: 0,
      x: '-100px',
    },
    visible: {
      opacity: [0, 1, 0.8, 0],
      x: ['0px', '400px', '600px'],
      transition: {
        duration: 2.5,
        ease: 'easeInOut',
        delay: 0.8,
        times: [0, 0.2, 0.8, 1],
      },
    },
  };

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        top: '30%',
        left: '-100px',
        width: '400px',
        height: '2px',
      }}
      variants={beamVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Light beam with gradient */}
      <div
        className="w-full h-full"
        style={{
          background: `linear-gradient(to right,
            transparent 0%,
            ${colors.primary} 20%,
            ${colors.accent} 50%,
            ${colors.primary} 80%,
            transparent 100%)`,
          boxShadow: `0 0 30px ${colors.primary},
                     0 0 60px ${colors.accent}`,
          filter: 'blur(2px)',
        }}
      />

      {/* Secondary glow layer */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to right,
            transparent 0%,
            rgba(29, 183, 127, 0.4) 30%,
            rgba(0, 205, 167, 0.3) 70%,
            transparent 100%)`,
          boxShadow: `0 0 50px ${colors.accent}`,
          filter: 'blur(8px)',
        }}
        animate={{
          opacity: [0.3, 0.8, 0.3],
        }}
        transition={{
          duration: 2.5,
          ease: 'easeInOut',
          delay: 0.8,
        }}
      />
    </motion.div>
  );
};

export default LightBeam;
