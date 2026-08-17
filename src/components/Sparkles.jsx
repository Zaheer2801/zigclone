import React from 'react';
import { motion } from 'framer-motion';
import DESIGN_TOKENS from '../constants/designTokens';

const Sparkles = ({ count = 8, size = 300 }) => {
  const { colors } = DESIGN_TOKENS;

  // Generate sparkle positions in a circle around center
  const generateSparkles = () => {
    const sparkles = [];
    const angleSlice = (Math.PI * 2) / count;

    for (let i = 0; i < count; i++) {
      const angle = angleSlice * i;
      const distance = size * 0.5; // Distance from center
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      sparkles.push({
        id: i,
        x,
        y,
        delay: i * 0.1,
        duration: 1.5 + Math.random() * 0.5,
        color: i % 2 === 0 ? colors.primary : colors.accent,
      });
    }

    return sparkles;
  };

  const sparkles = generateSparkles();

  // Sparkle component (4-pointed star)
  const Sparkle = ({ sparkle }) => {
    const sparkleVariants = {
      hidden: {
        opacity: 0,
        scale: 0,
      },
      visible: {
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.6,
          ease: 'easeOut',
          delay: sparkle.delay,
        },
      },
      twinkle: {
        opacity: [0.3, 1, 0.3],
        scale: [0.8, 1.2, 0.8],
        transition: {
          duration: sparkle.duration,
          ease: 'easeInOut',
          repeat: Infinity,
          delay: sparkle.delay + 0.8,
        },
      },
    };

    return (
      <motion.div
        className="absolute"
        style={{
          left: `calc(50% + ${sparkle.x}px)`,
          top: `calc(50% + ${sparkle.y}px)`,
          transform: 'translate(-50%, -50%)',
        }}
        variants={sparkleVariants}
        initial="hidden"
        animate={['visible', 'twinkle']}
      >
        {/* 4-pointed star */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          {/* Horizontal line */}
          <line
            x1="4"
            y1="12"
            x2="20"
            y2="12"
            stroke={sparkle.color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Vertical line */}
          <line
            x1="12"
            y1="4"
            x2="12"
            y2="20"
            stroke={sparkle.color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Diagonal line 1 */}
          <line
            x1="7"
            y1="7"
            x2="17"
            y2="17"
            stroke={sparkle.color}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Diagonal line 2 */}
          <line
            x1="17"
            y1="7"
            x2="7"
            y2="17"
            stroke={sparkle.color}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </motion.div>
    );
  };

  return (
    <div className="absolute inset-0 pointer-events-none">
      {sparkles.map((sparkle) => (
        <Sparkle key={sparkle.id} sparkle={sparkle} />
      ))}
    </div>
  );
};

export default Sparkles;
