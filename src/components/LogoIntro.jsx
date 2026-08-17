import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './LogoIntro.css';

// ═══════════════════════════════════════════════════════════════════════════════
// CONFIG: Duration, Colors, Logo Text — Edit here to customize the intro
// ═══════════════════════════════════════════════════════════════════════════════
const INTRO_CONFIG = {
  DURATION: 4.5,
  COLORS: {
    YELLOW: '#F6D400',
    BLUE: '#146FD6',
    CRIMSON: '#D3103C',
    BACKGROUND: '#06060f',
    TEXT: '#FFFFFF',
  },
  LOGO_TEXT: 'OCAS',
  FLUID_STAGE_END: 1.4,
  CIRCLES_STAGE_END: 2.4,
  RING_STAGE_END: 3.4,
  OUTRO_END: 4.5,
};

// Check for prefers-reduced-motion
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Check if intro should be skipped (session storage or query param)
const shouldSkipIntro = () => {
  const params = new URLSearchParams(window.location.search);
  if (params.has('skipIntro')) return true;
  if (typeof window !== 'undefined' && sessionStorage.getItem('introShown')) return true;
  return false;
};

const LogoIntro = ({ onComplete }) => {
  const containerRef = useRef(null);
  const blobYellowRef = useRef(null);
  const blobBlueRef = useRef(null);
  const blobCrimsonRef = useRef(null);
  const particlesRef = useRef(null);
  const ringRef = useRef(null);
  const logoRef = useRef(null);
  const overlayRef = useRef(null);

  useEffect(() => {
    // Skip intro if conditions met
    if (prefersReducedMotion() || shouldSkipIntro()) {
      // Show only logo text and fade out immediately
      if (logoRef.current) {
        logoRef.current.style.opacity = '1';
        logoRef.current.style.transform = 'scale(1)';
      }
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.pointerEvents = 'none';
            containerRef.current.style.display = 'none';
          }
          onComplete?.();
        },
      });
      return;
    }

    // Mark intro as shown
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('introShown', 'true');
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (containerRef.current) {
          containerRef.current.style.pointerEvents = 'none';
          containerRef.current.style.display = 'none';
        }
        onComplete?.();
      },
    });

    const { DURATION, COLORS, FLUID_STAGE_END, CIRCLES_STAGE_END, RING_STAGE_END, OUTRO_END } = INTRO_CONFIG;

    // ═══════════════════════════════════════════════════════════════════════════
    // STAGE 1: FLUID SWIRL (0 – 1.4s)
    // Three liquid blobs swirl in from different directions with organic motion
    // ═══════════════════════════════════════════════════════════════════════════
    tl.to(
      [blobYellowRef.current, blobBlueRef.current, blobCrimsonRef.current],
      {
        opacity: 1,
        duration: 0.3,
      },
      0
    );

    // Yellow blob: swirl from top-left
    tl.to(
      blobYellowRef.current,
      {
        attr: { cx: '35%', cy: '30%' },
        duration: FLUID_STAGE_END,
        ease: 'back.out(1.2)',
      },
      0
    );

    // Blue blob: swirl from top-right
    tl.to(
      blobBlueRef.current,
      {
        attr: { cx: '65%', cy: '30%' },
        duration: FLUID_STAGE_END,
        ease: 'back.out(1.1)',
      },
      0.1
    );

    // Crimson blob: swirl from bottom
    tl.to(
      blobCrimsonRef.current,
      {
        attr: { cx: '50%', cy: '65%' },
        duration: FLUID_STAGE_END,
        ease: 'back.out(1)',
      },
      0.2
    );

    // Animate small droplets
    const droplets = particlesRef.current?.querySelectorAll('circle[data-droplet]');
    if (droplets) {
      droplets.forEach((droplet, i) => {
        const randomDelay = Math.random() * 0.3;
        const randomDuration = 0.6 + Math.random() * 0.4;
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const endX = 30 + Math.random() * 40;
        const endY = 25 + Math.random() * 50;

        tl.to(
          droplet,
          {
            attr: { cx: endX + '%', cy: endY + '%' },
            opacity: 0,
            r: 0.5,
            duration: randomDuration,
            ease: 'power2.in',
          },
          randomDelay
        );
      });
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // STAGE 2: CIRCLES FORM (1.4 – 2.4s)
    // Blobs settle into crisp overlapping circles with soft glow
    // ═══════════════════════════════════════════════════════════════════════════
    tl.to(
      blobYellowRef.current,
      {
        attr: { r: '15%' },
        duration: CIRCLES_STAGE_END - FLUID_STAGE_END,
        ease: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      FLUID_STAGE_END
    );

    tl.to(
      blobBlueRef.current,
      {
        attr: { r: '15%' },
        duration: CIRCLES_STAGE_END - FLUID_STAGE_END,
        ease: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      FLUID_STAGE_END
    );

    tl.to(
      blobCrimsonRef.current,
      {
        attr: { r: '15%' },
        duration: CIRCLES_STAGE_END - FLUID_STAGE_END,
        ease: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      FLUID_STAGE_END
    );

    // Glow animation
    tl.to(
      [blobYellowRef.current, blobBlueRef.current, blobCrimsonRef.current],
      {
        filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.4))',
        duration: 0.6,
      },
      FLUID_STAGE_END + 0.2
    );

    // ═══════════════════════════════════════════════════════════════════════════
    // STAGE 3: RING + LOGO (2.4 – 3.4s)
    // Black disc grows, circles fade, gradient ring appears, "OCAS" text scales in
    // ═══════════════════════════════════════════════════════════════════════════
    tl.to(
      ringRef.current,
      {
        attr: { r: '25%' },
        opacity: 1,
        duration: RING_STAGE_END - CIRCLES_STAGE_END,
        ease: 'power2.inOut',
      },
      CIRCLES_STAGE_END
    );

    // Fade out circles
    tl.to(
      [blobYellowRef.current, blobBlueRef.current, blobCrimsonRef.current],
      {
        opacity: 0.2,
        duration: 0.4,
      },
      CIRCLES_STAGE_END
    );

    // Logo text scale in
    tl.to(
      logoRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'back.out(1.5)',
      },
      CIRCLES_STAGE_END + 0.2
    );

    // ═══════════════════════════════════════════════════════════════════════════
    // STAGE 4: OUTRO (3.4 – 4.5s)
    // Ring fades, logo stays, overlay fades to reveal homepage
    // ═══════════════════════════════════════════════════════════════════════════
    tl.to(
      [ringRef.current, blobYellowRef.current, blobBlueRef.current, blobCrimsonRef.current],
      {
        opacity: 0,
        duration: 0.4,
      },
      RING_STAGE_END + 0.2
    );

    // Logo holds for a beat
    tl.to(logoRef.current, { opacity: 1 }, RING_STAGE_END + 0.4);

    // Fade overlay
    tl.to(
      overlayRef.current,
      {
        opacity: 0,
        duration: 0.6,
      },
      OUTRO_END - 0.6
    );
  }, [onComplete]);

  return (
    <div ref={overlayRef} className="logo-intro-overlay">
      <div ref={containerRef} className="logo-intro-container">
        {/* SVG: Blobs + Ring */}
        <svg
          className="logo-intro-svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gooey blur filter */}
            <filter id="gooey">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient ring (yellow → green → blue → red) */}
            <defs>
              <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={INTRO_CONFIG.COLORS.YELLOW} />
                <stop offset="33%" stopColor="#4FBF3F" />
                <stop offset="66%" stopColor={INTRO_CONFIG.COLORS.BLUE} />
                <stop offset="100%" stopColor={INTRO_CONFIG.COLORS.CRIMSON} />
              </linearGradient>
            </defs>

            {/* Radial gradient for multi-color ring */}
            <radialGradient id="ringRadialGradient">
              <stop offset="95%" stopColor="transparent" />
              <stop offset="100%" stopColor="url(#ringGradient)" />
            </radialGradient>
          </defs>

          {/* Droplet particles */}
          <g ref={particlesRef} filter="url(#gooey)">
            {[...Array(8)].map((_, i) => (
              <circle
                key={`droplet-${i}`}
                data-droplet="true"
                cx={`${Math.random() * 100}`}
                cy={`${Math.random() * 100}`}
                r="0.8"
                fill={[INTRO_CONFIG.COLORS.YELLOW, INTRO_CONFIG.COLORS.BLUE, INTRO_CONFIG.COLORS.CRIMSON][
                  i % 3
                ]}
                opacity="0"
              />
            ))}
          </g>

          {/* Main blobs with gooey filter */}
          <g filter="url(#gooey)">
            <circle
              ref={blobYellowRef}
              cx="50%"
              cy="50%"
              r="8%"
              fill={INTRO_CONFIG.COLORS.YELLOW}
              opacity="0"
            />
            <circle
              ref={blobBlueRef}
              cx="50%"
              cy="50%"
              r="8%"
              fill={INTRO_CONFIG.COLORS.BLUE}
              opacity="0"
            />
            <circle
              ref={blobCrimsonRef}
              cx="50%"
              cy="50%"
              r="8%"
              fill={INTRO_CONFIG.COLORS.CRIMSON}
              opacity="0"
            />
          </g>

          {/* Ring (gradient circle stroke) */}
          <circle
            ref={ringRef}
            cx="50%"
            cy="50%"
            r="8%"
            fill="none"
            stroke={INTRO_CONFIG.COLORS.YELLOW}
            strokeWidth="2%"
            opacity="0"
            style={{
              filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.3))',
            }}
          />

          {/* Black disc behind everything */}
          <circle
            cx="50%"
            cy="50%"
            r="25%"
            fill={INTRO_CONFIG.COLORS.BACKGROUND}
            opacity="0.9"
            style={{ pointerEvents: 'none' }}
          />
        </svg>

        {/* Logo Text */}
        <div
          ref={logoRef}
          className="logo-intro-text"
          style={{
            opacity: 0,
            transform: 'scale(1.15)',
          }}
        >
          {INTRO_CONFIG.LOGO_TEXT}
        </div>
      </div>
    </div>
  );
};

export default LogoIntro;
