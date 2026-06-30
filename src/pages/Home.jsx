import React from 'react';
import { Link } from 'react-router-dom';

const IconUpload = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" />
  </svg>
);

const IconBrain = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z" />
  </svg>
);

const IconShield = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
  </svg>
);

const IconChart = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
  </svg>
);

const IconArrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
  </svg>
);

const features = [
  {
    icon: <IconUpload />,
    title: 'Simple Upload',
    desc: 'Drag and drop or browse to upload any PNG or JPG blood cell microscopy image.',
  },
  {
    icon: <IconBrain />,
    title: 'Deep Learning',
    desc: 'A custom CNN trained on the NIH Malaria Cell dataset classifies cells in under 3 seconds.',
  },
  {
    icon: <IconShield />,
    title: '96.8% Accuracy',
    desc: 'High precision and recall ensure reliable results for research and screening workflows.',
  },
  {
    icon: <IconChart />,
    title: 'Probability Scores',
    desc: 'See confidence scores for both classes so you can interpret the model output clearly.',
  },
];

const stats = [
  { value: '96.8%', label: 'Accuracy' },
  { value: '97.2%', label: 'Recall' },
  { value: '95.4%', label: 'Precision' },
  { value: '27.5K', label: 'Training Images' },
];

export default function Home() {
  return (
    <div className="page-home">

      {/* ── Hero ── */}
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="app-container">
          <div className="hero-text">

            {/* Blood drop — centered above heading */}
            <div className="hero-visual" aria-hidden="true">
              <div className="hero-drop-wrap">
                <div className="hero-drop-glow" />
                <svg className="hero-drop-svg" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="dropGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#e84545" />
                      <stop offset="100%" stopColor="#a01010" />
                    </linearGradient>
                    <radialGradient id="dropShine" cx="35%" cy="30%" r="50%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </radialGradient>
                  </defs>
                  <path d="M60 5 C60 5 10 65 10 95 a50 50 0 0 0 100 0 C110 65 60 5 60 5 Z" fill="url(#dropGrad)" />
                  <path d="M60 5 C60 5 10 65 10 95 a50 50 0 0 0 100 0 C110 65 60 5 60 5 Z" fill="url(#dropShine)" />
                  <circle cx="60" cy="95" r="22" fill="rgba(255,255,255,0.12)" />
                  <circle cx="60" cy="95" r="14" fill="rgba(255,255,255,0.18)" />
                  <circle cx="60" cy="95" r="7" fill="rgba(255,255,255,0.3)" />
                  <circle cx="45" cy="82" r="3.5" fill="rgba(255,255,255,0.45)" />
                  <circle cx="75" cy="88" r="2.5" fill="rgba(255,255,255,0.35)" />
                  <circle cx="52" cy="108" r="3" fill="rgba(255,255,255,0.4)" />
                  <circle cx="70" cy="105" r="2" fill="rgba(255,255,255,0.35)" />
                </svg>
              </div>
            </div>

            <div className="hero-eyebrow">AI-Powered Detection</div>
            <h1 id="home-heading">
              Detect <em>Malaria</em><br />from Blood Cell Images
            </h1>
            <p className="hero-sub">
              Upload a microscopy image of a blood cell and our deep learning model
              classifies it as parasitized or uninfected in seconds — with confidence
              scores and attention maps.
            </p>
            <div className="hero-actions">
              <Link to="/analyze" className="btn btn-primary btn-lg">
                Start Analyzing
                <IconArrow />
              </Link>
              <Link to="/about" className="btn btn-ghost btn-lg">
                Learn More
              </Link>
            </div>
          </div>

          {/* Stats row */}
          <div className="stats-row" aria-label="Model performance statistics">
            {stats.map(({ value, label }) => (
              <div className="stat-item" key={label}>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="home-features" aria-labelledby="features-heading">
        <div className="app-container">
          <div className="section-eyebrow">How It Works</div>
          <h2 id="features-heading" className="section-title">
            Fast, accurate, and easy to use
          </h2>
          <p className="section-sub">
            No setup required. Upload an image and get a prediction instantly.
          </p>

          <div className="features-grid">
            {features.map(({ icon, title, desc }) => (
              <div className="feature-card" key={title}>
                <div className="feature-icon" aria-hidden="true">{icon}</div>
                <h3 className="feature-title">{title}</h3>
                <p className="feature-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="home-cta" aria-labelledby="cta-heading">
        <div className="app-container">
          <div className="cta-card">
            <h2 id="cta-heading">Ready to analyze a sample?</h2>
            <p>Upload your blood cell image and get results in under 3 seconds.</p>
            <Link to="/analyze" className="btn btn-primary btn-lg">
              Go to Analyzer
              <IconArrow />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
