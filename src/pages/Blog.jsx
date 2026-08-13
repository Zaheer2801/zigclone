import React from "react";
import "./Blog.css";
import Logo from "../assets/logo.png";
import { Link } from "react-router-dom";

const posts = [
  {
    date: "JUL 27, 2026",
    title: "CRM Automation: What It Is and How It Really Works",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 26, 2026",
    title: "Sales Enablement Software: An Honest Comparison",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 25, 2026",
    title: "Sales Pipeline Management: The Complete Guide",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 24, 2026",
    title: "AI BDR: What It Is and How It's Changing Outbound Sales",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 23, 2026",
    title: "Apollo Alternatives: Best AI Sales Platforms in 2026",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 23, 2026",
    title: "Cold Email Software: Best Tools for B2B Outbound",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 22, 2026",
    title: "Salesforce Alternatives: Lighter CRMs Worth a Look",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 20, 2026",
    title: "ZoomInfo Alternatives: Best AI Sales Platforms in 2026",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUL 20, 2026",
    title: "Sales Productivity Tools: What Actually Moves the Needle",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 25, 2026",
    title: "Automate the Busywork. Accelerate Every Deal.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 24, 2026",
    title: "Turn Every Sales Call into Actionable Revenue Signals",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 20, 2026",
    title: "Beyond the Transcript: Which Platform Moves Deals?",
    image:
      "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 19, 2026",
    title: "Best Sales Prospecting Tools for B2B Teams in 2026",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 18, 2026",
    title: "AI Sales Assistant vs Human SDR: What Each Does Best in 2026",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 18, 2026",
    title: "Sales Call Analysis: How AI Turns Meetings into Pipeline Movement",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 17, 2026",
    title: "AI Outbound Sales: How Agentic AI Is Reshaping Cold Outreach",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    date: "JUN 15, 2026",
    title: "Salesloft Alternatives: 7 AI Sales Platforms Worth Switching To",
    image:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80",
  },
];

const BlogAuthor = () => (
  <div className="blog-author">
    <div className="author-logo">
      <img
        src={Logo}
        alt="OCAS"
        className="author-logo-image"
      />
    </div>

    <span className="author-name">OCAS</span>
  </div>
);

const BlogCard = ({ post }) => (
  <article className="blog-card">
    <div className="blog-card-image-wrap">
      <img
        src={post.image}
        alt={post.title}
        className="blog-card-image"
      />
    </div>

    <div className="blog-card-content">
      <div className="blog-card-date">{post.date}</div>

      <h2 className="blog-card-title">{post.title}</h2>

      <BlogAuthor />
    </div>
  </article>
);

const Blog = () => {
  return (
    <main className="blog-page">

      {/* =========================================
          FIRST DIV — BLOG
      ========================================= */}
      <section className="blog-heading-section">
        <div className="blog-heading-inner">
          <h1>Blog</h1>
        </div>
      </section>

      {/* =========================================
          BLOG POSTS
      ========================================= */}
      <section className="blog-content-section">
        <div className="blog-grid">

          {/* FEATURED POST */}
          <article className="featured-blog-card">

            <div className="featured-image-wrap">

              <div className="latest-badge">
                <span></span>
                Latest post
              </div>

              <img
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80"
                alt="Sales Intelligence"
                className="featured-image"
              />

            </div>

            <div className="featured-content">

              <div className="featured-date">
                JUL 27, 2026
              </div>

              <h2>
                Sales Intelligence Tools: Top Platforms
                <br className="desktop-break" />
                Ranked
              </h2>

              <BlogAuthor />

            </div>

          </article>

          {/* NORMAL POSTS */}
          {posts.map((post, index) => (
            <BlogCard
              key={`${post.title}-${index}`}
              post={post}
            />
          ))}

        </div>
      </section>

      {/* =========================================
          SECOND DIV — CTA
      ========================================= */}
      <section className="blog-cta-section">

        {/* Decorative lines */}
        <div className="cta-line cta-line-1"></div>
        <div className="cta-line cta-line-2"></div>
        <div className="cta-line cta-line-3"></div>
        <div className="cta-line cta-line-4"></div>
        <div className="cta-line cta-line-5"></div>

        <div className="blog-cta-content">

          <h2>
            Stop managing tools.
            <br />
            Start executing.
          </h2>

          <p>
            Every day without OCAS is 40 minutes per rep you're not getting back.
          </p>

          <div className="blog-cta-buttons">
           <Link to="/demo">
            <button
              type="button"
              className="cta-primary"
            >
              Book a Meeting
            </button>
            </Link>

            <button
              type="button"
              className="cta-secondary"
            >
              See the Platform
            </button>

          </div>

        </div>
      </section>

    </main>
  );
};

export default Blog;