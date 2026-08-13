import React, { useEffect, useState } from "react";
import "./Work.css";

const workflowStages = [
  {
    number: "01",
    title: "Research",
    label: "AI AGENT 01",
    cardTitle: "104 ICP matches found",
    quote:
      '"I typed one sentence describing my target and got 104 enriched leads in under 60 seconds."',
    cardRows: [
      ["▥", "Acme", "Fit score 94%"],
      ["▥", "Pine Labs", "Fit score 92%"],
      ["▥", "Lenskart", "Fit score 91%"],
    ],
    description:
      "The work that happens before the conversation starts. So when you show up, you already know what matters.",
    features: [
      {
        icon: "◎",
        title: "ICP-matched prospecting",
        text:
          "Surfaces the accounts and contacts that fit your playbook before you start dialing.",
      },
      {
        icon: "⌘",
        title: "Buyer and company research",
        text:
          "Role context, company signals, and the most relevant people with the right outreach angle.",
      },
      {
        icon: "⌾",
        title: "Instant contact scan",
        text:
          "Find the right contact and the right context instantly.",
      },
    ],
  },

  {
    number: "02",
    title: "Outreach",
    label: "AI AGENT 02",
    cardTitle: "Follow-up ready",
    quote:
      '"I said send Marcus a follow-up about pricing on Friday. The approval card was waiting for me."',
    cardRows: [
      ["✉", "Marcus", "Pricing follow-up"],
      ["✉", "Sarah", "Personalized message"],
      ["✓", "David", "Sequence ready"],
    ],
    description:
      "A team of AI agents handles the conversation from first touch to booked meeting.",
    features: [
      {
        icon: "□",
        title: "Personalized sequences",
        text:
          "Create multi-channel outreach built around the signal that matters.",
      },
      {
        icon: "ϟ",
        title: "Command-based sending",
        text:
          "Tell OCAS what to send. It drafts and prepares everything.",
      },
      {
        icon: "↗",
        title: "Your tools, your rules",
        text:
          "Send through your existing tools without changing your workflow.",
      },
    ],
    approve: true,
  },

  {
    number: "03",
    title: "Meetings",
    label: "AI AGENT 03",
    cardTitle: "Acme — Discovery Call",
    quote:
      '"My prep brief was ready the night before. I walked into the call already knowing their pain."',
    cardRows: [
      ["●", "Budget concern", "Detected"],
      ["●", "Competitor mentioned", "Detected"],
      ["●", "Decision maker", "Missing"],
    ],
    recording: true,
    description:
      "Before every call, OCAS prepares the context you need. During the meeting, it captures important signals in real time.",
    features: [
      {
        icon: "♧",
        title: "Meeting-ready brief",
        text:
          "Get buyer context, open questions, and key talking points.",
      },
      {
        icon: "♟",
        title: "Live meeting signals",
        text:
          "Catch objections, buying signals, and competitor mentions.",
      },
      {
        icon: "▣",
        title: "Summary + next steps",
        text:
          "Understand what happened and what to do next.",
      },
    ],
  },

  {
    number: "04",
    title: "Follow-Up",
    label: "AI AGENT 04",
    cardTitle: "Follow-up actions",
    quote:
      '"My meeting ended. Three minutes later I had a full summary, action items, and my CRM pre-filled."',
    cardRows: [
      ["✓", "Meeting recap", "Ready to send"],
      ["↗", "Next action", "Scheduled"],
      ["✓", "Action items", "Completed"],
    ],
    description:
      "Nothing slips. Follow-Up watches every pending action and handles the next move before the opportunity goes quiet.",
    features: [
      {
        icon: "↗",
        title: "Post-meeting, handled",
        text:
          "Every conversation turns into clear actions and next steps.",
      },
      {
        icon: "◌",
        title: "Smart follow-up timing",
        text:
          "Know when to follow up and when to give the prospect space.",
      },
      {
        icon: "✓",
        title: "Nothing gets missed",
        text:
          "Keep every important commitment moving.",
      },
    ],
  },

  {
    number: "05",
    title: "CRM Sync",
    label: "AI AGENT 05",
    cardTitle: "Move Acme to Proposal Sent",
    quote:
      '"I called my OCAS number driving to my next meeting. Said move Acme to Proposal Sent. Done before I parked."',
    cardRows: [
      ["▰", "Deal stage", "Proposal Sent"],
      ["✓", "Next step", "Scheduled"],
      ["↗", "Owner", "Updated"],
    ],
    waveform: true,
    description:
      "OCAS keeps your CRM accurate by capturing updates, suggesting changes, and surfacing insights without manual work.",
    features: [
      {
        icon: "⌁",
        title: "Updates from anywhere",
        text:
          "Tell OCAS what changed. Your CRM stays accurate.",
      },
      {
        icon: "▣",
        title: "Suggested CRM updates",
        text:
          "OCAS recommends the right updates from every conversation.",
      },
      {
        icon: "⌁",
        title: "Pipeline insights",
        text:
          "See risk, stalled deals, and revenue signals instantly.",
      },
    ],
  },

  {
    number: "06",
    title: "Pipeline",
    label: "AI AGENT 06",
    cardTitle: "Pipeline overview",
    quote:
      '"OCAS flagged a deal I had not touched in 11 days before I even noticed."',
    cardRows: [
      ["$", "$240K", "Pipeline value"],
      ["!", "Acme", "11 days inactive"],
      ["↗", "Pine Labs", "Moving forward"],
    ],
    pipeline: true,
    description:
      "OCAS tracks every active deal, flags risks early, and drafts the next move when opportunities go quiet.",
    features: [
      {
        icon: "⚠",
        title: "Early deal risk alerts",
        text:
          "Spot deals going quiet before they become lost opportunities.",
      },
      {
        icon: "◌",
        title: "Automatic re-engagement",
        text:
          "Find stalled deals and draft the next move.",
      },
      {
        icon: "⌾",
        title: "Leader visibility",
        text:
          "See what is moving and where revenue is at risk.",
      },
    ],
  },
];

const Work = () => {
  const [cardPhase, setCardPhase] = useState(0);
  const [agentsVisible, setAgentsVisible] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [activeFaq, setActiveFaq] = useState(null);
  const [repCard, setRepCard] = useState(0);

  const workflowRef = React.useRef(null);


  /* =====================================================
     HERO CARD ANIMATION
  ===================================================== */

  useEffect(() => {
    const sequence = [
      { phase: 0, delay: 1700 },
      { phase: 1, delay: 600 },
      { phase: 2, delay: 700 },
      { phase: 3, delay: 1400 },
      { phase: 4, delay: 1400 },
    ];

    let current = 0;
    let timer;

    const runAnimation = () => {
      timer = setTimeout(() => {
        current = (current + 1) % sequence.length;
        setCardPhase(sequence[current].phase);
        runAnimation();
      }, sequence[current].delay);
    };

    runAnimation();

    return () => clearTimeout(timer);
  }, []);

  /* =====================================================
     DIV 2 SCROLL REVEAL
  ===================================================== */

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAgentsVisible(true);
        }
      },
      {
        threshold: 0.25,
      }
    );

    const element =
      document.querySelector(".work-agents-section");

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);


      /* =================================================
          DIV 3 — SCROLL CONTROL
      ================================================= */

      useEffect(() => {
        const handleWorkflowScroll = () => {
          if (!workflowRef.current) return;

          const rect = workflowRef.current.getBoundingClientRect();
          const travel = Math.max(1, rect.height - window.innerHeight);
          const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
          const nextStage = Math.min(
            workflowStages.length - 1,
            Math.floor(progress * workflowStages.length)
          );

          setActiveStage(nextStage);
        };

        window.addEventListener("scroll", handleWorkflowScroll, { passive: true });
        handleWorkflowScroll();

        return () => {
          window.removeEventListener("scroll", handleWorkflowScroll);
        };
      }, []);

  /* =====================================================
     DIV 4 — REP ANYWHERE AUTO ANIMATION
  ===================================================== */

  useEffect(() => {
    const timer = setInterval(() => {
      setRepCard((current) => (current + 1) % 4);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="work-page">

      {/* =================================================
          DIV 1 — HERO
      ================================================= */}

      <section className="work-hero">

        <div className="work-bg-line work-line-1" />
        <div className="work-bg-line work-line-2" />
        <div className="work-bg-line work-line-3" />
        <div className="work-bg-line work-line-4" />

        <div className="work-circle" />

        <div className="work-hero-container">

          {/* LEFT */}

          <div className="work-hero-left">

            <div className="work-eyebrow">

              <span className="eyebrow-star">
                ✦
              </span>

              <span>
                An AI for every workflow
              </span>

            </div>

            <h1 className="work-hero-title">

              Built for <span>every</span>

              <br />

              <span>workflow.</span> Built for

              <br />

              the way you sell.

            </h1>

            <p className="work-hero-description">

              Your AI team handles Research,
              Outreach, Meetings, Follow-Up,
              CRM, Pipeline — and everything
              between. You approve. They execute.

            </p>

            <div className="work-hero-buttons">

              <button className="work-start-button">
                Start Now
              </button>

              <button className="work-demo-button">
                Book a demo for a Team
              </button>

            </div>

          </div>

          {/* RIGHT CARD */}

          <div className="work-hero-right">

            <div className="hero-ai-card">

              <div className="hero-card-header">

                <strong>
                  Good morning, Alex
                </strong>

                <span>
                  Your AI team has been busy.
                </span>

              </div>

              <div className="hero-card-list">

                {[
                  [
                    "research",
                    "⌕",
                    "Research completed",
                    "42 ICP matches found",
                  ],
                  [
                    "followup",
                    "✉",
                    "Follow-ups ready",
                    "5 messages drafted",
                  ],
                  [
                    "meetings",
                    "▣",
                    "Meetings prepared",
                    "2 briefs ready",
                  ],
                  [
                    "risk",
                    "△",
                    "Risk detected",
                    "1 deal needs attention",
                  ],
                ].map((item, index) => (

                  <div
                    key={index}
                    className={`
                      hero-ai-row
                      ${item[0]}
                      ${
                        cardPhase === 1
                          ? "hero-row-hide"
                          : ""
                      }
                      ${
                        cardPhase >= 2
                          ? "hero-row-show"
                          : ""
                      }
                    `}
                    style={{
                      animationDelay:
                        `${index * 0.08}s`,
                    }}
                  >

                    <div className="hero-row-icon">
                      {item[1]}
                    </div>

                    <div className="hero-row-text">

                      <strong>
                        {item[2]}
                      </strong>

                      <span>
                        {item[3]}
                      </span>

                    </div>

                    <div className="hero-row-check">
                      ✓
                    </div>

                  </div>

                ))}

              </div>

              <button className="hero-approve-button">
                {cardPhase === 4
                  ? "Approving..."
                  : "Approve all (8)"}
              </button>

              <div className="hero-card-footer">

                You approve.
                <strong>
                  {" "}OCAS executes.
                </strong>

                <small>
                  You stay in control.
                </small>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          DIV 2 — AI AGENTS
      ================================================= */}

      <section className="work-agents-section">

        <div className="agents-decoration agents-decoration-1" />
        <div className="agents-decoration agents-decoration-2" />

        <div className="agents-label">

          <span className="agents-symbol">
            ◉
          </span>

          Multi-assistant system

        </div>

        <div className="agents-container">

          <div className="agents-title-area">

            <h2>

              Behind every workflow,
              a team

              <br />

              of AI Agents

            </h2>

          </div>

          <div className="agents-text-area">

            <p
              className={
                agentsVisible
                  ? "agents-intro agents-show"
                  : "agents-intro"
              }
            >

              Every workflow runs on a team of AI
              agents built for a specific job.

            </p>

            <p
              className={
                agentsVisible
                  ? "agents-description agents-show"
                  : "agents-description"
              }
            >

              Research finds, Outreach engages,
              Meetings understand, Follow-Up keeps
              momentum, CRM Sync keeps everything
              updated, and Pipeline keeps revenue
              moving.

            </p>

          </div>

        </div>

      </section>



    {/* =================================================
    DIV 3 — SIMPLE VERTICAL WORKFLOW
================================================= */}

<section className="premium-workflow">

  <div className="premium-workflow-container">

    {workflowStages.map((stage) => (

      <article
        className="premium-stage-card"
        key={stage.number}
      >

        {/* TOP */}
        <div className="premium-card-topline">

          <span>
            {stage.label}
          </span>

          <span className="premium-stage-number">
            {stage.number}
          </span>

        </div>


        {/* MAIN CARD CONTENT */}
        <div className="premium-stage-content">


          {/* LEFT — UI CARD */}
          <div className="premium-stage-preview">

            <div className="premium-card-window">

              {/* WINDOW HEADER */}
              <div className="premium-window-bar">

                <div className="premium-window-dots">
                  <span />
                  <span />
                  <span />
                </div>

                <strong>
                  {stage.cardTitle}
                </strong>

              </div>


              {/* PIPELINE */}
              {stage.pipeline && (

                <div className="premium-pipeline-summary">

                  <div className="premium-pipeline-total">
                    $240K
                  </div>

                  <div>
                    <strong>
                      Pipeline value
                    </strong>

                    <span>
                      +18.4% this month
                    </span>
                  </div>

                </div>

              )}


              {/* WAVEFORM */}
              {stage.waveform && (

                <div className="premium-waveform">

                  {Array.from({ length: 30 }).map(
                    (_, index) => (

                      <span
                        key={index}
                        style={{
                          height:
                            `${8 + ((index * 13) % 30)}px`
                        }}
                      />

                    )
                  )}

                </div>

              )}


              {/* ROWS */}
              <div className="premium-card-rows">

                {stage.cardRows.map(
                  (row, index) => (

                    <div
                      className="premium-card-row"
                      key={index}
                    >

                      <div className="premium-row-icon">
                        {row[0]}
                      </div>

                      <div className="premium-row-copy">

                        <strong>
                          {row[1]}
                        </strong>

                        <span>
                          {row[2]}
                        </span>

                      </div>

                      <div className="premium-row-check">
                        ✓
                      </div>

                    </div>

                  )
                )}

              </div>


              {/* APPROVE */}
              {stage.approve && (

                <button className="premium-approve">
                  Approve &amp; continue
                  <span>→</span>
                </button>

              )}

            </div>


            {/* QUOTE */}
            <p className="premium-quote">
              {stage.quote}
            </p>

          </div>


          {/* RIGHT — DESCRIPTION */}
          <div className="premium-stage-copy">

            <div className="premium-copy-kicker">
              {stage.label}
            </div>

            <h2>
              {stage.title}
            </h2>

            <p className="premium-copy-description">
              {stage.description}
            </p>


            {/* FEATURES */}
            <div className="premium-feature-list">

              {stage.features.map(
                (feature, index) => (

                  <div
                    className="premium-feature"
                    key={index}
                  >

                    <div className="premium-feature-number">
                      0{index + 1}
                    </div>

                    <div>

                      <h3>
                        {feature.title}
                      </h3>

                      <p>
                        {feature.text}
                      </p>

                    </div>

                  </div>

                )
              )}

            </div>

          </div>

        </div>

      </article>

    ))}

  </div>

</section>

      {/* =================================================
          DIV 4 — SELLS WHERE YOU SELL
      ================================================= */}

      <section className="work-rep-section">

        <div className="rep-section-inner">

          <div className="rep-heading">
            <div className="rep-eyebrow">
              <span className="rep-eyebrow-icon">♧</span>
              <span>Sells where you sell</span>
            </div>

            <h2>
              Wherever the rep is,
              <br />
              <span>the team is</span>
            </h2>

            <p>
              On the desktop. On the phone. By voice. By text. In Slack. In
              email. Mid-conversation. After a call. Before the next one.
            </p>
          </div>

          <div className="rep-orbit-stage">

            <div className="rep-orbit-line rep-orbit-line-one" />
            <div className="rep-orbit-line rep-orbit-line-two" />

            <div className="rep-cards-track">
              {[
                {
                  icon: "⌗",
                  title: "Scan a badge",
                  text: "Get the full research done before your chat.",
                },
                {
                  icon: "♩",
                  title: "Say it out loud",
                  text: "CRM is updated before you're back at your desk.",
                },
                {
                  icon: "☷",
                  title: "Wake up to your morning brief",
                  text: "Leads, priorities, and next steps — already there.",
                },
                {
                  icon: "✣",
                  title: "A hot lead lands in Slack",
                  text: "Reply, assign, act — without opening another tab.",
                },
              ].map((card, index) => (
                <div
                  key={card.title}
                  className={`rep-card ${
                    index === repCard ? "rep-card-active" : ""
                  }`}
                >
                  <div className="rep-card-icon">{card.icon}</div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              ))}
            </div>

            <div className="rep-dots">
              {[0, 1, 2, 3].map((index) => (
                <button
                  key={index}
                  className={index === repCard ? "active" : ""}
                  onClick={() => setRepCard(index)}
                  aria-label={`Show card ${index + 1}`}
                />
              ))}
            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          DIV 5 — WHOLE STACK / INTEGRATIONS
      ================================================= */}

      <section className="work-stack-section">

        <div className="stack-bg-line stack-bg-line-one" />
        <div className="stack-bg-line stack-bg-line-two" />
        <div className="stack-bg-line stack-bg-line-three" />

        <div className="stack-content">

          <div className="stack-copy">

            <div className="stack-eyebrow">
              <span>♧</span>
              <span>Integrates in minutes</span>
            </div>

            <h2>
              <span>Your whole stack.</span>
              <br />
              Now stackless.
            </h2>

            <p>
              Every tool your team already uses — inbox, CRM, calendar,
              Slack — unified inside OCAS. No tab switching. Just execution.
              All in OCAS. All in one place.
            </p>

            <div className="stack-points">

              <div className="stack-point">
                <span>✓</span>
                <p>Connects to your CRM, inbox, calendar, and Slack in minutes.</p>
              </div>

              <div className="stack-point">
                <span>✓</span>
                <p>Your reps work from one surface — not five.</p>
              </div>

              <div className="stack-point">
                <span>✓</span>
                <p>OCAS runs in the background so nothing falls through.</p>
              </div>

            </div>

          </div>


          <div className="stack-network">

            <div className="stack-network-ring" />

            <div className="stack-center-logo">
              <span>↯</span>
            </div>

            <div className="stack-node stack-node-mail">✉</div>
            <div className="stack-node stack-node-slack">✣</div>
            <div className="stack-node stack-node-db">▤</div>
            <div className="stack-node stack-node-phone">▯</div>
            <div className="stack-node stack-node-chat">●</div>
            <div className="stack-node stack-node-data">✣</div>
            <div className="stack-node stack-node-notion">N</div>
            <div className="stack-node stack-node-linkedin">in</div>

            <span className="stack-connector c1" />
            <span className="stack-connector c2" />
            <span className="stack-connector c3" />
            <span className="stack-connector c4" />
            <span className="stack-connector c5" />
            <span className="stack-connector c6" />
            <span className="stack-connector c7" />
            <span className="stack-connector c8" />

          </div>

        </div>

      </section>


      {/* =================================================
          DIV 6 — FAQ
      ================================================= */}

      <section className="work-faq-section">

        <div className="faq-layout">

          <div className="faq-heading">
            <h2>FAQ</h2>
            <p>Something we didn't cover? Talk to us.</p>
          </div>


          <div className="faq-list">

            {[
              {
                q: "I already use Salesforce, Gong, and Apollo. Do I have to give them up?",
                a: "No. Your assistants connect to the tools you already use — CRM, inbox, calendar, outreach platforms. OCAS reads what's there and starts working from day one. No migration, no rip-and-replace.",
              },
              {
                q: "Can I use OCAS from my phone or by voice?",
                a: "Yes. OCAS is designed to work wherever your reps work, including desktop, phone, and voice. Give your team instructions without needing to sit in front of another application.",
              },
              {
                q: "How quickly does it start doing useful work?",
                a: "Most reps see their first output — a lead list, a morning brief, a drafted follow-up — within their first session. The more your assistants learn about how you sell, the sharper they get.",
              },
              {
                q: "My reps won't adopt another tool. Why is this different?",
                a: "OCAS works with the tools your reps already use instead of asking them to replace their workflow. It keeps the execution close to where work is already happening.",
              },
              {
                q: "Do my reps send things manually, or does OCAS act on its own?",
                a: "Your team stays in control. OCAS prepares actions, keeps context moving, and can execute approved work so reps spend more time selling and less time managing tasks.",
              },
              {
                q: "How does OCAS get smarter over time?",
                a: "OCAS learns from your team's workflows, signals, conversations, and preferences so the assistants become more useful and more aligned with the way your team sells.",
              },
              {
                q: "Who is OCAS built for?",
                a: "OCAS is built for sales teams that want an AI team working across the entire revenue workflow — from research and outreach through meetings, follow-up, CRM, and pipeline.",
              },
              {
                q: "How does OCAS price — is it per seat?",
                a: "Pricing depends on the team and workflow configuration. Talk to us and we'll help you find the right setup for your organization.",
              },
            ].map((item, index) => {

              const open = activeFaq === index;

              return (
                <div
                  className={`faq-item ${open ? "faq-open" : ""}`}
                  key={item.q}
                >

                  <button
                    className="faq-question"
                    onClick={() =>
                      setActiveFaq(open ? null : index)
                    }
                    aria-expanded={open}
                  >

                    <span>{item.q}</span>

                    <span className="faq-plus">
                      {open ? "−" : "+"}
                    </span>

                  </button>

                  <div className="faq-answer-wrap">
                    <p className="faq-answer">
                      {item.a}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>


    </main>
  );
};

export default Work;