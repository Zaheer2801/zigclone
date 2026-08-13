import React, { useEffect, useRef, useState } from "react";
import "./Home.css";
const Home = () => {
  const executionRef = useRef(null);
  const trustedRef = useRef(null);
  const differentRef = useRef(null);
  // 5th div: scroll-controlled four-circles -> one-circle animation
  const impactRef = useRef(null);
  // 6th div: two-circle overlap + animated connector callouts
  const impact6Ref = useRef(null);
  const workflow7Ref = useRef(null);
  const workflow8Ref = useRef(null);
  const testimonialRef = useRef(null);
  const testimonialIndexRef = useRef(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll(
                ".reveal-item, .execution-reveal, .different-card"
              )
              .forEach((el) => {
                el.classList.add("is-visible");
              });
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -70px 0px",
      }
    );
    const sections = [
      executionRef.current,
      trustedRef.current,
      differentRef.current,
    ];
    sections.filter(Boolean).forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const section = impactRef.current;
    if (!section) return;
    let ticking = false;
    const updateImpact = () => {
      /*
        Use the section's absolute page position instead of relying
        on the sticky element's visual position. This keeps the
        animation working even when other sections have overflow.
      */
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance =
        section.offsetHeight - window.innerHeight;
      if (scrollDistance <= 0) return;
      let progress =
        (window.scrollY - sectionTop) / scrollDistance;
      progress = Math.max(0, Math.min(1, progress));
      /*
        Scroll DOWN:
        four circles -> center -> green circle -> text.
        Scroll UP:
        the same values decrease, so the animation
        automatically plays in reverse.
      */
      const mergeProgress = Math.max(
        0,
        Math.min(1, (progress - 0.16) / 0.42)
      );
      const greenProgress = Math.max(
        0,
        Math.min(1, (progress - 0.54) / 0.22)
      );
      const textProgress = Math.max(
        0,
        Math.min(1, (progress - 0.72) / 0.16)
      );
      section.style.setProperty("--impact-progress", progress.toString());
      section.style.setProperty("--impact-merge", mergeProgress.toString());
      section.style.setProperty("--impact-green", greenProgress.toString());
      section.style.setProperty("--impact-text", textProgress.toString());
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateImpact);
        ticking = true;
      }
    };
    /*
      Run once now and again after the browser finishes layout.
      This is useful when the earlier sections contain images,
      fonts, or animated content that changes their height.
    */
    updateImpact();
    const initialFrame = window.requestAnimationFrame(updateImpact);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateImpact);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateImpact);
    };
  }, []);
  useEffect(() => {
    const section = impact6Ref.current;
    if (!section) return;
    let ticking = false;
    const updateImpact6 = () => {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance =
        section.offsetHeight - window.innerHeight;
      if (scrollDistance <= 0) return;
      let progress =
        (window.scrollY - sectionTop) / scrollDistance;
      progress = Math.max(0, Math.min(1, progress));
      /*
        Phase 1:
        circles enter and settle.
        Phase 2:
        central copy becomes readable.
        Phase 3:
        six connector paths draw outward.
        Phase 4:
        callout text becomes fully visible.
        Because every value comes directly from scroll progress,
        scrolling upward reverses the complete animation.
      */
      /*
        6TH DIV TIMELINE
        0.00 - 0.22 : opening hero
        0.18 - 0.50 : circles grow / settle
        0.34 - 0.62 : center content appears
        0.52 - 0.80 : connector lines draw
        0.68 - 0.94 : callout text appears
        The animation is scroll-controlled, so every phase
        reverses naturally when the user scrolls upward.
      */
      const introProgress = Math.max(
        0,
        Math.min(1, progress / 0.22)
      );
      const circleProgress = Math.max(
        0,
        Math.min(1, (progress - 0.18) / 0.32)
      );
      const centerTextProgress = Math.max(
        0,
        Math.min(1, (progress - 0.34) / 0.28)
      );
      const lineProgress = Math.max(
        0,
        Math.min(1, (progress - 0.52) / 0.28)
      );
      const calloutTextProgress = Math.max(
        0,
        Math.min(1, (progress - 0.68) / 0.26)
      );
      section.style.setProperty(
        "--impact6-intro",
        introProgress.toString()
      );
      section.style.setProperty(
        "--impact6-circle",
        circleProgress.toString()
      );
      section.style.setProperty(
        "--impact6-center",
        centerTextProgress.toString()
      );
      section.style.setProperty(
        "--impact6-lines",
        lineProgress.toString()
      );
      section.style.setProperty(
        "--impact6-text",
        calloutTextProgress.toString()
      );
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateImpact6);
        ticking = true;
      }
    };
    updateImpact6();
    const initialFrame =
      window.requestAnimationFrame(updateImpact6);
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
    window.addEventListener("resize", updateImpact6);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener(
        "scroll",
        handleScroll
      );
      window.removeEventListener(
        "resize",
        updateImpact6
      );
    };
  }, []);
  useEffect(() => {
    const section = workflow7Ref.current;
    if (!section) return;
    const track = section.querySelector(".workflow7-track");
    const viewport = section.querySelector(".workflow7-viewport");
    if (!track || !viewport) return;
    let ticking = false;
    const updateWorkflow7 = () => {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance =
        section.offsetHeight - window.innerHeight;
      if (scrollDistance <= 0) return;
      let progress =
        (window.scrollY - sectionTop) / scrollDistance;
      progress = Math.max(0, Math.min(1, progress));
      const introProgress = Math.min(progress / 0.16, 1);
      const horizontalProgress = Math.max(
        0,
        Math.min(1, (progress - 0.10) / 0.86)
      );
      const maxShift = Math.max(
        0,
        track.scrollWidth -
          viewport.clientWidth +
          viewport.clientWidth * 0.08
      );
      const shift = maxShift * horizontalProgress;
      section.style.setProperty(
        "--workflow7-intro",
        introProgress.toString()
      );
      section.style.setProperty(
        "--workflow7-progress",
        horizontalProgress.toString()
      );
      section.style.setProperty(
        "--workflow7-shift",
        `${shift}px`
      );
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateWorkflow7);
        ticking = true;
      }
    };
    updateWorkflow7();
    const initialFrame =
      window.requestAnimationFrame(updateWorkflow7);
    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );
    window.addEventListener(
      "resize",
      updateWorkflow7
    );
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener(
        "scroll",
        handleScroll
      );
      window.removeEventListener(
        "resize",
        updateWorkflow7
      );
    };
  }, []);
  useEffect(() => {
    const section = workflow8Ref.current;
    if (!section) return;
    const track = section.querySelector(".workflow8-track");
    const viewport = section.querySelector(".workflow8-viewport");
    if (!track || !viewport) return;
    let ticking = false;
    const updateWorkflow8 = () => {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = section.offsetHeight - window.innerHeight;
      if (scrollDistance <= 0) return;
      let progress = (window.scrollY - sectionTop) / scrollDistance;
      progress = Math.max(0, Math.min(1, progress));
      const horizontalProgress = Math.max(0, Math.min(1, (progress - 0.04) / 0.88));
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth + viewport.clientWidth * 0.12);
      const shift = maxShift * horizontalProgress;
      const cardProgress = Math.min(horizontalProgress * 1.15, 1);
      section.style.setProperty("--workflow8-progress", horizontalProgress.toString());
      section.style.setProperty("--workflow8-shift", `${shift}px`);
      section.style.setProperty("--workflow8-card-progress", cardProgress.toString());
      ticking = false;
    };
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateWorkflow8);
        ticking = true;
      }
    };
    updateWorkflow8();
    const initialFrame = window.requestAnimationFrame(updateWorkflow8);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateWorkflow8);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateWorkflow8);
    };
  }, []);
  useEffect(() => {
    const section = testimonialRef.current;
    if (!section) return;

    const slides = section.querySelectorAll(".testimonial-slide");
    const dots = section.querySelectorAll(".testimonial-dot");

    if (!slides.length) return;

    const showSlide = (index) => {
      const nextIndex = (index + slides.length) % slides.length;

      testimonialIndexRef.current = nextIndex;

      slides.forEach((slide, i) => {
        slide.classList.toggle("is-active", i === nextIndex);
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === nextIndex);
      });
    };

    const nextSlide = () => {
      showSlide(testimonialIndexRef.current + 1);
    };

    const previousSlide = () => {
      showSlide(testimonialIndexRef.current - 1);
    };

    const nextButton = section.querySelector(".testimonial-next");
    const previousButton = section.querySelector(".testimonial-prev");

    nextButton?.addEventListener("click", nextSlide);
    previousButton?.addEventListener("click", previousSlide);

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => showSlide(index));
    });

    const interval = window.setInterval(nextSlide, 6000);

    showSlide(0);

    return () => {
      window.clearInterval(interval);

      nextButton?.removeEventListener("click", nextSlide);
      previousButton?.removeEventListener("click", previousSlide);

      dots.forEach((dot, index) => {
        dot.replaceWith(dot.cloneNode(true));
      });
    };
  }, []);

  // =====================================================
  // 10TH DIV — FAQ
  // =====================================================
  const [activeFaq, setActiveFaq] = useState(-1);

  const faqItems = [
    {
      question: "I already use Salesforce, Gong, and Apollo. Do I have to give them up?",
      answer: "No. Your assistants connect to the tools you already use — CRM, inbox, calendar, outreach platforms. OCAS reads what’s there and starts working from day one. No migration, no rip-and-replace.",
    },
    {
      question: "Can I use OCAS from my phone or by voice?",
      answer: "Yes. The OCASMobile app lets you command your assistants from anywhere — scan a badge, send a voice update, approve an outreach sequence. Your team travels with you.",
    },
    {
      question: "How quickly does it start doing useful work?",
      answer: "Most reps see their first output — a lead list, a morning brief, or a drafted follow-up — within 24 hours of connecting their CRM. OCAS compounds. The more it runs, the sharper it gets.",
    },
    {
      question: "My reps won’t adopt another tool — and will they actually be in control?",
      answer: "They don’t have to open it, and they never lose control. OCAS works through the surfaces your reps already use — email, Slack, their phone. The assistants handle the work in the background: drafting, preparing, proposing. Reps get one tap to approve before anything goes out. No new interface to learn. No risk of something sending without them knowing.",
    },
    {
      question: "How does OCAS get smarter over time?",
      answer: "Every call, email, and deal adds to what your assistants know about your team, your buyers, and what closes. At month 12, they know your pipeline better than a new hire could in their first year. That’s the compounding effect — and it’s yours.",
    },
    {
      question: "Who is OCAS built for?",
      answer: "Any rep who spends too much time on work that isn’t selling. Any leader who’s tired of pipeline reviews that don’t reflect reality. From a solo founder doing their own outreach to a VP running a team of fifty.",
    },
    {
      question: "How does OCAS price — is it per seat?",
      answer: "No per-seat charges. You pre-buy a pool of executions — the work your assistants actually do. Unused executions carry forward. You pay for output, not headcount.",
    },
  ];

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-bg-grid">
          <span className="hero-grid-line line-a" />
          <span className="hero-grid-line line-b" />
          <span className="hero-grid-line line-c" />
          <span className="hero-grid-line line-d" />
        </div>
        {/* LEFT */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-arrow">↗</span>
            AI Assistants for Sales Reps
          </div>
          <h1>
            Close deals.
            <span>OCAS handles the rest.</span>
          </h1>
          <p>
            Your own team of AI assistants — take out one per
            workflow. They research, outreach, prep, follow up,
            and log. You approve and close.
          </p>
          <div className="hero-buttons">
            <button className="hero-primary">
              Start Now
            </button>
            <button className="hero-secondary">
              Book a demo for a Team
            </button>
          </div>
        </div>
        <div className="hero-visual">
          {/* Decorative vertical path */}
          <div className="hero-flow-line">
            <span className="flow-dot dot-one" />
            <span className="flow-dot dot-two" />
            <span className="flow-dot dot-three" />
            <span className="flow-dot dot-four" />
          </div>
          {/* CENTRAL ZIG */}
          <div className="hero-zig-core">
            <div className="core-glow"></div>
            <div className="core-logo">
              
            </div>
            <div className="core-label">
              <strong>OCAS AI</strong>
              <span>Working for you</span>
            </div>
          </div>
          {/* TOP LEFT TASK */}
          <div className="hero-task task-research">
            <div className="task-icon task-blue">
              ⌕
            </div>
            <div className="task-info">
              <small>Research</small>
              <strong>Acme Corp</strong>
              <span>Company intelligence ready</span>
            </div>
            <div className="task-status">
              ✓
            </div>
          </div>
          {/* TOP RIGHT TASK */}
          <div className="hero-task task-outreach">
            <div className="task-icon task-green">
              ➤
            </div>
            <div className="task-info">
              <small>Outreach</small>
              <strong>Follow-up drafted</strong>
              <span>Personalized automatically</span>
            </div>
            <div className="task-status">
              ✓
            </div>
          </div>
          {/* BOTTOM LEFT */}
          <div className="hero-task task-meeting">
            <div className="task-icon task-purple">
              ▣
            </div>
            <div className="task-info">
              <small>Meeting</small>
              <strong>Call completed</strong>
              <span>Notes captured automatically</span>
            </div>
            <div className="task-status">
              ✓
            </div>
          </div>
          {/* BOTTOM RIGHT */}
          <div className="hero-task task-crm">
            <div className="task-icon task-orange">
              ▤
            </div>
            <div className="task-info">
              <small>CRM</small>
              <strong>Deal updated</strong>
              <span>Next step scheduled</span>
            </div>
            <div className="task-status">
              ✓
            </div>
          </div>
          {/* CONNECTING SVG */}
          <svg
            className="hero-connections"
            viewBox="0 0 700 650"
            preserveAspectRatio="none"
          >
            <path
              className="connection-path path-one"
              d="M110 170 C220 170 245 265 325 325"
            />
            <path
              className="connection-path path-two"
              d="M590 170 C480 170 455 265 375 325"
            />
            <path
              className="connection-path path-three"
              d="M110 510 C220 510 245 390 325 335"
            />
            <path
              className="connection-path path-four"
              d="M590 510 C480 510 455 390 375 335"
            />
          </svg>
          {/* ACTIVITY COUNTER */}
          <div className="hero-activity">
            <span className="activity-pulse"></span>
            <div>
              <strong>14</strong>
              <small>tasks completed</small>
            </div>
            <div className="activity-check">
              ✓
            </div>
          </div>
          {/* USER CARD */}
          <div className="hero-user-card">
            <div className="user-avatar">
              👤
            </div>
            <div className="user-card-text">
              <small>You</small>
              <strong>
                Close the deal
              </strong>
              <span>
                OCAS handles everything else
              </span>
            </div>
            <div className="user-check">
              ✓
            </div>
          </div>
        </div>
      </section>
      <section
        ref={executionRef}
        className="execution-section"
      >
        <div className="execution-label execution-reveal">
          <span>↙</span>
          The execution gap
        </div>
        <h2 className="execution-title execution-reveal">
          <span>
            You didn't get into sales
          </span>
          <span>
            to do <em>data entry</em>
          </span>
        </h2>
        <div className="execution-columns">
          {/* BEFORE */}
          <div className="execution-side">
            <div className="before-pill execution-reveal">
              <span>Before</span>
              <strong>OCAS</strong>
            </div>
            <div className="execution-items">
              <div
                className="execution-item execution-reveal"
                style={{ "--delay": "0ms" }}
              >
                <span className="x-icon">
                  ×
                </span>
                <p>
                  You log into 8 tools to close one deal.
                </p>
              </div>
              <div
                className="execution-item execution-reveal"
                style={{ "--delay": "100ms" }}
              >
                <span className="x-icon">
                  ×
                </span>
                <p>
                  You spend 40 minutes after every call
                  on work nobody built a tool to handle
                </p>
              </div>
              <div
                className="execution-item execution-reveal"
                style={{ "--delay": "200ms" }}
              >
                <span className="x-icon">
                  ×
                </span>
                <p>
                  Your CRM is a to-do list you silently
                  agreed to ignore. The board notices.
                </p>
              </div>
              <div
                className="execution-item execution-reveal"
                style={{ "--delay": "300ms" }}
              >
                <span className="x-icon">
                  ×
                </span>
                <p>
                  Your best rep is spending half their
                  week not selling.
                </p>
              </div>
            </div>
          </div>
          {/* AFTER */}
          <div className="execution-side">
            <div className="after-pill execution-reveal">
              <span>After</span>
              <strong>OCAS</strong>
            </div>
            <div className="execution-items">
              <div
                className="execution-item after-item execution-reveal"
                style={{ "--delay": "100ms" }}
              >
                <span className="check-icon">
                  ✓
                </span>
                <p>
                  Every action logged. You didn't
                  touch a thing.
                </p>
              </div>
              <div
                className="execution-item after-item execution-reveal"
                style={{ "--delay": "200ms" }}
              >
                <span className="check-icon">
                  ✓
                </span>
                <p>
                  Follow-up sent before you finished
                  the next call.
                </p>
              </div>
              <div
                className="execution-item after-item execution-reveal"
                style={{ "--delay": "300ms" }}
              >
                <span className="check-icon">
                  ✓
                </span>
                <p>
                  Your reps are selling. Not
                  administrating.
                </p>
              </div>
              <div
                className="execution-item after-item execution-reveal"
                style={{ "--delay": "400ms" }}
              >
                <span className="check-icon">
                  ✓
                </span>
                <p>
                  A <span className="impact7-pipeline">Pipeline</span> your manager can defend
                  to the board.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        ref={trustedRef}
        className="trusted-section"
      >
        <div className="trusted-heading reveal-item">
          <h2>
            OCAS doesn't speed up admin.
          </h2>
          <h3>
            It gives the rep a team that runs it.
          </h3>
        </div>
        <div className="trusted-marquee">
          <div className="trusted-label">
            Trusted by
          </div>
          <div className="marquee-window">
            <div className="marquee-track">
              <div className="company-logo">
                <span>◇</span>
                Ketch
              </div>
              <div className="company-logo">
                <span>∞</span>
                velociti
              </div>
              <div className="company-logo farmers">
                <span className="farmers-circle">
                  ✦
                </span>
                <span>
                  FARMERS
                  <small>INSURANCE</small>
                </span>
              </div>
              <div className="company-logo">
                <span>◈</span>
                checksum
              </div>
              <div className="company-logo">
                SellingSara
              </div>
              {/* DUPLICATE */}
              <div className="company-logo">
                <span>◇</span>
                Ketch
              </div>
              <div className="company-logo">
                <span>∞</span>
                velociti
              </div>
              <div className="company-logo farmers">
                <span className="farmers-circle">
                  ✦
                </span>
                <span>
                  FARMERS
                  <small>INSURANCE</small>
                </span>
              </div>
              <div className="company-logo">
                <span>◈</span>
                checksum
              </div>
              <div className="company-logo">
                SellingSara
              </div>
              <div className="company-logo">
                <span>◇</span>
                Ketch
              </div>
              <div className="company-logo">
                <span>∞</span>
                velociti
              </div>
              <div className="company-logo farmers">
                <span className="farmers-circle">
                  ✦
                </span>
                <span>
                  FARMERS
                  <small>INSURANCE</small>
                </span>
              </div>
              <div className="company-logo">
                <span>◈</span>
                checksum
              </div>
              <div className="company-logo">
                SellingSara
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        ref={differentRef}
        className="different-section"
      >
        <div className="different-header">
          <div className="different-label">
            <span>☼</span>
            Built different
          </div>
          <h2>
            <span>
              Why OCAS is different
            </span>{" "}
            from
            <br />
            everything else you've tried
          </h2>
          <p>
            Most sales tools wait to be used. OCAS is the AI
            employee that never stops working.
          </p>
        </div>
        <div className="different-grid">
          <article className="different-card card-01">
            <div className="card-number">
              / <span>01</span>
            </div>
            <h3>
              Full revenue motion
            </h3>
            <p className="card-text">
              From ICP to closed deal — research, outreach,
              meetings, follow-ups, CRM, pipeline — all connected.
              No other platform covers more than three stages.
              OCAS covers all of them, and they talk to each other.
            </p>
            <div className="revenue-diagram">
              <div className="diagram-left">
                <div className="diagram-box research">
                  <span>⌕</span>
                  Research
                </div>
                <div className="diagram-box outreach">
                  <span>➤</span>
                  Outreach
                </div>
              </div>
              <div className="diagram-center">
                <div className="agent-box">
                  <span className="agent-z">
                    Ocas
                  </span>
                  <small>
                    AI agent
                  </small>
                </div>
              </div>
              <div className="diagram-right">
                <div className="diagram-box meetings">
                  <span>▣</span>
                  Meetings
                </div>
                <div className="diagram-box followups">
                  <span>✉</span>
                  Follow-ups
                </div>
                <div className="diagram-box crm">
                  <span>▤</span>
                  CRM updates
                </div>
              </div>
              <div className="diagram-line line-left"></div>
              <div className="diagram-line line-right"></div>
            </div>
          </article>
          <article className="different-card card-02">
            <div className="card-number white-number">
              / <span>02</span>
            </div>
            <h3>
              Field-first mobile
            </h3>
            <p className="card-text white-text">
              Scan a badge, a business card, or a handwritten
              name. Instantly: LinkedIn profile, email, phone,
              full company research. Ready to talk before the
              conversation starts. Your desk is wherever you're selling.
            </p>
            <div className="mobile-visual">
              <div className="radar-circle radar-1"></div>
              <div className="radar-circle radar-2"></div>
              <div className="radar-circle radar-3"></div>
              <span className="radar-point point-1"></span>
              <span className="radar-point point-2"></span>
              <span className="radar-point point-3"></span>
              <div className="mobile-phone">
                <div className="mobile-notch"></div>
                <div className="mobile-logo">
                  Z
                </div>
                <strong>
                  Work continues
                </strong>
                <small>
                  OCAS keeps things moving
                </small>
              </div>
            </div>
          </article>
          <article className="different-card card-03">
            <div className="card-number white-number">
              / <span>03</span>
            </div>
            <h3>
              Always working. Never waiting.
            </h3>
            <p className="card-text white-text">
              OCAS doesn't sit in a tab waiting to be opened.
              It surfaces actions before the rep thinks to look,
              listens during calls, and executes downstream —
              automatically.
            </p>
            {/* IMPORTANT:
                Entire visual stays INSIDE the card.
            */}
            <div className="working-visual">
              <div className="working-orbit orbit-outer"></div>
              <div className="working-orbit orbit-middle"></div>
              <div className="working-orbit orbit-inner"></div>
              <div className="working-center">
                <span>Z</span>
              </div>
              {/* 12 AM */}
              <div className="time time-top">
                <span className="time-icon">
                  ☾
                </span>
                <small>
                  12 AM
                </small>
              </div>
              {/* 6 AM */}
              <div className="time time-right">
                <small>
                  6 AM
                </small>
                <span className="time-icon">
                  ☼
                </span>
              </div>
              {/* 12 PM */}
              <div className="time time-bottom">
                <small>
                  12 PM
                </small>
                <span className="time-icon">
                  ☀
                </span>
              </div>
              {/* 6 PM */}
              <div className="time time-left">
                <span className="time-icon">
                  ◐
                </span>
                <small>
                  6 PM
                </small>
              </div>
              <div className="orbit-satellite satellite-one"></div>
              <div className="orbit-satellite satellite-two"></div>
              <div className="orbit-satellite satellite-three"></div>
            </div>
          </article>
          <article className="different-card card-04">
            <div className="card-number">
              / <span>04</span>
            </div>
            <h3>
              The rep stays in control
            </h3>
            <p className="card-text">
              Complex actions require approval. Simple ones
              just happen. Every execution is visible, reviewable,
              and reversible. Enterprise-ready by design.
            </p>
            <div className="zig-control">
              <div className="zig-control-title">
                OCAS Card
              </div>
              <div className="control-row">
                <div className="control-info">
                  <strong>
                    Update deal stage
                  </strong>
                  <span>
                    Proposed - Negotiation
                  </span>
                </div>
                <div className="control-buttons">
                  <button className="approve">
                    Approve
                  </button>
                  <button className="edit">
                    Edit
                  </button>
                </div>
              </div>
              <div className="control-row">
                <div className="control-info">
                  <strong>
                    Send follow-up email
                  </strong>
                  <span>
                    To: David Park
                  </span>
                </div>
                <span className="control-check">
                  ✓
                </span>
              </div>
            </div>
          </article>
          <article className="different-card card-05">
            <div className="card-number">
              / <span>05</span>
            </div>
            <h3>
              Your agent on the phone
            </h3>
            <p className="card-text">
              Call your OCAS agent from the car. "Send the
              follow-up. Update the CRM. Call Emily and offer
              her times from my calendar." It handles it.
              No laptop required.
            </p>
            <div className="phone-agent">
              <div className="agent-phone-speaker"></div>
              <div className="agent-phone-content">
                <div className="agent-phone-z">
                  Z
                </div>
                <span className="listening">
                  I'm Listening
                </span>
                <div className="voice-wave">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <i key={i}></i>
                  ))}
                </div>
              </div>
            </div>
          </article>
          <article className="different-card card-06">
            <div className="card-number white-number">
              / <span>06</span>
            </div>
            <h3>
              Intelligence trained on your data.
            </h3>
            <p className="card-text white-text">
              Not generic AI. Revenue Intelligence that learns
              from your actual deals, your actual wins, your actual
              buyers — and gets sharper every month.
            </p>
            <div className="intelligence-visual">
              <div className="months">
                <span>
                  Month 1
                </span>
                <span>
                  Month 3
                </span>
                <span>
                  Month 6
                </span>
              </div>
              <div className="intelligence-line">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="intelligence-items">
                <div className="intelligence-item">
                  <span className="learn-icon">
                    ✧
                  </span>
                  <strong>
                    Learns
                  </strong>
                </div>
                <div className="intelligence-item">
                  <span className="adapt-icon">
                    ✧
                  </span>
                  <strong>
                    Adapts
                  </strong>
                </div>
                <div className="intelligence-item">
                  <span className="predict-icon">
                    ✧
                  </span>
                  <strong>
                    Predicts
                  </strong>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
      <section
        ref={impactRef}
        className="impact-section"
      >
        <div className="impact-sticky">
          {/* LEFT CONTENT */}
          <div className="impact-left">
            <div className="impact-eyebrow">
              <span className="impact-eyebrow-icon">↗</span>
              The impact
            </div>
            <h2 className="impact-title">
              What changes
              <span>when OCAS runs</span>
            </h2>
            <p className="impact-subtitle">
              What happens when the rep finally has a team.
            </p>
          </div>
          {/* RIGHT ANIMATION */}
          <div className="impact-visual">
            {/* 01 — TOP LEFT */}
            <div className="impact-stat impact-stat-1">
              <div className="impact-stat-number">
                60+
              </div>
              <div className="impact-stat-text">
                Hours back. Per rep.
                <br />
                Every month.
              </div>
            </div>
            {/* 02 — TOP RIGHT */}
            <div className="impact-stat impact-stat-2">
              <div className="impact-stat-number">
                95%
              </div>
              <div className="impact-stat-text">
                CRM accuracy.
                <br />
                Zero manual entry.
              </div>
            </div>
            {/* 03 — BOTTOM LEFT */}
            <div className="impact-stat impact-stat-3">
              <div className="impact-stat-number">
                30%
              </div>
              <div className="impact-stat-text">
                Faster from first
                <br />
                touch to close.
              </div>
            </div>
            {/* 04 — BOTTOM RIGHT */}
            <div className="impact-stat impact-stat-4">
              <div className="impact-stat-number">
                3x
              </div>
              <div className="impact-stat-text">
                Revenue impact.
                <br />
                Measured across real
                <br />
                deployments.
              </div>
            </div>
            {/* CENTER MERGE CIRCLE */}
            <div className="impact-merge-circle">
              <div className="impact-final-text">
                The longer it runs, the wider
                <br />
                the gap between you and
                <br />
                everyone starting fresh.
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        ref={impact6Ref}
        className="impact6-section"
      >
        <div className="impact6-sticky">
          <div className="impact6-intro">
            <div className="impact6-intro-eyebrow">
              <span className="impact6-intro-icon">⌁</span>
              One platform. Two wins
            </div>
            <h2 className="impact6-intro-title">
              The rep closes.
              <br />
              The leader has their back.
            </h2>
            <p className="impact6-intro-description">
              The rep stops administrating. The leader
              <br className="impact6-desktop-break" />
              stops guessing. The number starts moving.
            </p>
            <div className="impact6-intro-actions">
              <a
                href="#start"
                className="impact6-intro-btn impact6-intro-btn-primary"
              >
                Start Now
              </a>
              <a
                href="#demo"
                className="impact6-intro-btn impact6-intro-btn-secondary"
              >
                Book a demo for a Team
              </a>
            </div>
          </div>
          <div className="impact6-animation">
          {/* SVG CONNECTOR SYSTEM */}
          <svg
            className="impact6-connectors"
            viewBox="0 0 1000 700"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* LEFT TOP */}
            <path
              className="impact6-path impact6-path-left"
              d="M 18 115 H 238 L 302 153"
            />
            {/* LEFT CENTER */}
            <path
              className="impact6-path impact6-path-left"
              d="M 8 350 H 120"
            />
            {/* LEFT BOTTOM */}
            <path
              className="impact6-path impact6-path-left"
              d="M 18 585 H 220 L 302 545"
            />
            {/* RIGHT TOP */}
            <path
              className="impact6-path impact6-path-right"
              d="M 982 115 H 762 L 698 153"
            />
            {/* RIGHT CENTER */}
            <path
              className="impact6-path impact6-path-right"
              d="M 992 350 H 880"
            />
            {/* RIGHT BOTTOM */}
            <path
              className="impact6-path impact6-path-right"
              d="M 982 585 H 780 L 698 545"
            />
          </svg>
          <div className="impact6-circle impact6-circle-left">
            <div className="impact6-circle-content">
              <span>
                For the rep
              </span>
              <span>
                doing
              </span>
              <span>
                the closing
              </span>
            </div>
          </div>
          <div className="impact6-circle impact6-circle-right">
            <div className="impact6-circle-content">
              <span>
                For the leader
              </span>
              <span>
                running the
              </span>
              <span>
                number
              </span>
            </div>
          </div>
          <div className="impact6-overlap">
            <div className="impact6-dot-grid"></div>
            <div className="impact6-zig-mark">
              <span className="impact6-zig-top"></span>
              <span className="impact6-zig-bottom"></span>
            </div>
          </div>
          <div className="impact6-callout impact6-callout-left-top">
            <p>
              60+ hours back.
              <br />
              Every month. Automatically.
            </p>
          </div>
          <div className="impact6-callout impact6-callout-left-center">
            <p>
              Finds leads, drafts outreach,
              <br />
              joins calls, writes follow-ups.
            </p>
          </div>
          <div className="impact6-callout impact6-callout-left-bottom">
            <p>
              Wherever you sell — desktop,
              <br />
              phone, voice, or text.
            </p>
          </div>
          <div className="impact6-callout impact6-callout-right-top">
            <p>
              Pipeline that finally mirrors reality.
              <br />
              CRM that survives the quarter.
            </p>
          </div>
          <div className="impact6-callout impact6-callout-right-center">
            <p>
              One layer that replaces Apollo,
              <br />
              Gong, Salesloft, and the notetaker.
            </p>
          </div>
          <div className="impact6-callout impact6-callout-right-bottom">
            <p>
              At month 12, knows your deals
              <br />
              better than any new hire.
            </p>
          </div>
          </div>
        </div>
      </section>
      {/* 7TH DIV — EVERY WORKFLOW / HORIZONTAL SCROLL */}
      <section
        ref={workflow7Ref}
        className="workflow7-section"
      >
        <div className="workflow7-sticky">
          <div className="workflow7-heading">
            <div className="workflow7-eyebrow">
              <span className="workflow7-eyebrow-icon">↗</span>
              Every workflow
            </div>
            <h2>Every part of the sale. Handled.</h2>
            <p>
              Every workflow in your sales motion—researched, executed,
              <br className="workflow7-desktop-break" />
              tracked, and followed through. Automatically.
            </p>
            <button className="workflow7-button">Learn more</button>
          </div>
          <div className="workflow7-viewport">
            <div className="workflow7-line"></div>
            <div className="workflow7-track">
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>Research</h3>
                <p>Every prospect researched<br />before you reach out.</p>
              </article>
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>Outreach</h3>
                <p>Every message drafted,<br />sent, and followed through.</p>
              </article>
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>Meetings</h3>
                <p>Every call prepped,<br />recorded, and summarized.</p>
              </article>
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>Follow-Up</h3>
                <p>Every pending action<br />tracked and handled.</p>
              </article>
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>CRM Sync</h3>
                <p>Every interaction captured.<br />CRM always current.</p>
              </article>
              <article className="workflow7-item">
                <div className="workflow7-icon">↗</div>
                <h3>Pipeline</h3>
                <p>Every deal monitored. Every<br />risk surfaced early.</p>
              </article>
            </div>
          </div>
        </div>
      </section>
      {/* 8TH DIV — GETS SMARTER EVERY DEAL / HORIZONTAL MONTH TIMELINE */}
      <section ref={workflow8Ref} className="workflow8-section">
        <div className="workflow8-sticky">
          <div className="workflow8-bg-lines">
            <span className="workflow8-bg-line workflow8-bg-line-1"></span>
            <span className="workflow8-bg-line workflow8-bg-line-2"></span>
            <span className="workflow8-bg-line workflow8-bg-line-3"></span>
          </div>
          <div className="workflow8-heading">
            <div className="workflow8-eyebrow">
              <span className="workflow8-eyebrow-icon">≋</span>
              Gets smarter every deal
            </div>
            <h2>
              <span>The only sales team</span> that gets<br />
              better the longer it works for you
            </h2>
            <p>
              Most tools forget everything the moment you log out. OCAS remembers every call,<br className="workflow8-desktop-break" />
              every deal, every signal — and uses it to make the next move sharper.
            </p>
          </div>
          <div className="workflow8-viewport">
            <div className="workflow8-track">
              <article className="workflow8-card">
                <h3>Month 1</h3>
                <p>Learns how you sell Your CRM,<br />deals, and ICPs. From day one.</p>
              </article>
              <article className="workflow8-card">
                <h3>Month 3</h3>
                <p>Spots what closes Patterns<br />across your best reps,<br />automatically.</p>
              </article>
              <article className="workflow8-card">
                <h3>Month 4</h3>
                <p>Flags risk before you feel it<br />Stalled deals surfaced before<br />they're gone.</p>
              </article>
              <article className="workflow8-card">
                <h3>Month 6</h3>
                <p>Knows more than any new hire<br />could No ramp. No knowledge<br />gap.</p>
              </article>
              <article className="workflow8-cta">
                <h3>Start today. Because in 6 months, today is what<br className="workflow8-desktop-break" /> you'll wish you'd done.</h3>
                <div className="workflow8-cta-actions">
                  <button className="workflow8-start">Start Now</button>
                  <button className="workflow8-demo">Book a demo for a Team</button>
                </div>
              </article>
            </div>
          </div>
          <div className="workflow8-bottom-band"></div>
        </div>
      </section>
      {/* =====================================================
          9TH DIV — TESTIMONIALS
          Existing 1st–8th sections are intentionally untouched.
          ===================================================== */}
      <section
        ref={testimonialRef}
        className="testimonial-section"
      >
        <div className="testimonial-dots-bg"></div>

        <div className="testimonial-heading">
          <div className="testimonial-eyebrow">
            <span>☆</span>
            Testimonials
          </div>

          <h2>What Our Clients Say</h2>
        </div>

        <div className="testimonial-slider">
          <article className="testimonial-slide is-active">
            <div className="testimonial-content">
              <blockquote>
                “As someone who’s constantly prospecting,
                OCAS has been a game changer. I can quickly
                build lists, find verified phone numbers and
                emails, and use the phone app to create
                personalized emails in seconds, which means
                I spend less time researching and more time
                actually selling.”
              </blockquote>

              <div className="testimonial-bottom">
                <div className="testimonial-person">
                  <div className="testimonial-avatar avatar-sara">
                    SU
                  </div>

                  <div className="testimonial-person-info">
                    <strong>Sara Uy</strong>
                    <span>Founder, SellingSara</span>
                  </div>
                </div>

                <div className="testimonial-company selling-sara">
                  SellingSara
                </div>
              </div>
            </div>
          </article>

          <article className="testimonial-slide">
            <div className="testimonial-content">
              <blockquote>
                “OCAS has significantly increased our
                outbound success. It helps us identify our
                ideal customers, enrich our data, deliver
                the right message, and reach prospects
                through the right channels all within one
                platform.”
              </blockquote>

              <div className="testimonial-bottom">
                <div className="testimonial-person">
                  <div className="testimonial-avatar avatar-stephane">
                    SL
                  </div>

                  <div className="testimonial-person-info">
                    <strong>Stéphane Le Mentec</strong>
                    <span>
                      Director of Demand Generation, Ketch
                    </span>
                  </div>
                </div>

                <div className="testimonial-company ketch-logo">
                  <span className="ketch-symbol">◆</span>
                  Ketch
                </div>
              </div>
            </div>
          </article>

          <article className="testimonial-slide">
            <div className="testimonial-content">
              <blockquote>
                “Best-in-Class AI GTM Assistant with Clean
                UI and Smart Prompts.”
              </blockquote>

              <div className="testimonial-bottom">
                <div className="testimonial-person">
                  <div className="testimonial-avatar avatar-anthony">
                    AA
                  </div>

                  <div className="testimonial-person-info">
                    <strong>Anthony Argenziano</strong>
                    <span>Founder &amp; CEO, Velociti</span>
                  </div>
                </div>

                <div className="testimonial-company velociti-logo">
                  <span className="velociti-symbol">∞</span>
                  velociti
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="testimonial-progress">
          <button
            className="testimonial-dot is-active"
            aria-label="Show testimonial 1"
          ></button>

          <button
            className="testimonial-dot"
            aria-label="Show testimonial 2"
          ></button>

          <button
            className="testimonial-dot"
            aria-label="Show testimonial 3"
          ></button>
        </div>

        <div className="testimonial-navigation">
          <button
            className="testimonial-nav testimonial-prev"
            aria-label="Previous testimonial"
          >
            <span>←</span>
          </button>

          <button
            className="testimonial-nav testimonial-next"
            aria-label="Next testimonial"
          >
            <span>→</span>
          </button>
        </div>
      </section>


      {/* =====================================================
          10TH DIV — FAQ
          Existing 1st–9th sections are intentionally untouched.
          ===================================================== */}
      <section className="faq10-section">
        <div className="faq10-inner">
          <div className="faq10-intro">
            <h2>FAQ</h2>
            <p>Something we didn&apos;t cover? Talk to us.</p>
          </div>

          <div className="faq10-list">
            {faqItems.map((item, index) => {
              const isOpen = activeFaq === index;

              return (
                <div
                  className={`faq10-item ${isOpen ? "is-open" : ""}`}
                  key={item.question}
                >
                  <button
                    type="button"
                    className="faq10-question"
                    onClick={() => setActiveFaq(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq10-answer-${index}`}
                  >
                    <span>{item.question}</span>
                    <span className="faq10-icon" aria-hidden="true">
                      <span className="faq10-icon-horizontal" />
                      <span className="faq10-icon-vertical" />
                    </span>
                  </button>

                  <div
                    id={`faq10-answer-${index}`}
                    className="faq10-answer-wrap"
                  >
                    <div className="faq10-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


      {/* =====================================================
          11TH DIV — FINAL CTA
          Existing 1st–10th sections are intentionally untouched.
          ===================================================== */}
      <section className="final-cta11-section">
        <div className="final-cta11-lines" aria-hidden="true">
          <span className="final-cta11-line final-cta11-line-1"></span>
          <span className="final-cta11-line final-cta11-line-2"></span>
          <span className="final-cta11-line final-cta11-line-3"></span>
          <span className="final-cta11-line final-cta11-line-4"></span>
          <span className="final-cta11-line final-cta11-line-5"></span>
        </div>

        <div className="final-cta11-content">
          <h2>
            Stop managing tools.
            <br />
            Start executing.
          </h2>

          <p>
            Every day without OCAS is 40 minutes per rep you&apos;re not getting back.
          </p>

          <div className="final-cta11-actions">
            <button type="button" className="final-cta11-primary">
              Start Now
            </button>

            <button type="button" className="final-cta11-secondary">
              Book a demo for a Team
            </button>
          </div>
        </div>
      </section>

    </main>
  );
};
export default Home;