// Design tokens for OCAS branding
export const DESIGN_TOKENS = {
  colors: {
    primary: '#1DB77F',        // Primary green
    secondary: '#1B4D3E',      // Dark green
    accent: '#00CDA7',         // Teal accent
    background: '#0A0F15',     // Very dark navy (hero background)
    darkBackground: '#F5F5F5', // Light gray
    text: '#FFFFFF',           // White text
    glow: 'rgba(29, 183, 127, 0.6)', // Green glow
    textGlow: '#1DB77F',       // Text glow color
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
  },
  animation: {
    duration: {
      fast: 0.3,
      normal: 0.6,
      slow: 1.2,
      slower: 2,
    },
    easing: {
      easeOut: [0.25, 0.46, 0.45, 0.94],
      easeInOut: [0.43, 0.13, 0.23, 0.96],
      spring: { type: 'spring', stiffness: 100, damping: 20 },
    },
  },
};

export default DESIGN_TOKENS;
