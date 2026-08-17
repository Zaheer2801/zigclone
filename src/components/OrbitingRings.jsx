import React from 'react';
import { motion } from 'framer-motion';
import DESIGN_TOKENS from '../constants/designTokens';

const OrbitingRings = ({ size = 400 }) => {
  const { colors } = DESIGN_TOKENS;

  // Ring data with different sizes and speeds
  const rings = [
    {
      id: 1,
      radius: size * 0.15,
      duration: 4,
      color: colors.primary,
      delay: 0,
      width: 2,
    },
    {
      id: 2,
      radius: size * 0.25,
      duration: 5,
      color: colors.accent,
      delay: 0.1,
      width: 2,
    },
    {
      id: 3,
      radius: size * 0.35,
      duration: 6.5,
      color: colors.primary,
      delay: 0.2,
      width: 1.5,
      opacity: 0.6,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <svg
        width={size}
        height={size}
        className="absolute"
        viewBox={`0 0 ${size} ${size}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Render orbiting rings */}
        {rings.map((ring) => (
          <motion.circle
            key={ring.id}
            cx={size / 2}
            cy={size / 2}
            r={ring.radius}
            fill="none"
            stroke={ring.color}
            strokeWidth={ring.width}
            opacity={ring.opacity || 1}
            animate={{ rotate: 360 }}
            transition={{
              duration: ring.duration,
              ease: 'linear',
              repeat: Infinity,
              delay: ring.delay,
            }}
            style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
          />
        ))}

        {/* Orbiting dots */}
        {rings.map((ring, idx) => (
          <motion.circle
            key={`dot-${ring.id}`}
            cx={size / 2 + ring.radius}
            cy={size / 2}
            r="4"
            fill={ring.color}
            opacity={ring.opacity || 1}
            animate={{ rotate: 360 }}
            transition={{
              duration: ring.duration,
              ease: 'linear',
              repeat: Infinity,
              delay: ring.delay,
            }}
            style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
          />
        ))}
      </svg>
    </motion.div>
  );
};

export default OrbitingRings;
