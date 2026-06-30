import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const IconArrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
  </svg>
);

const metrics = [
  { value: '96.8%', label: 'Accuracy', desc: 'Overall correct classifications on the test set' },
  { value: '95.4%', label: 'Precision', desc: 'Of predicted positives, how many were truly infected' },
  { value: '97.2%', label: 'Recall', desc: 'Of actual infected cells, how many were caught' },
  { value: '96.3%', label: 'F1 Score', desc: 'Harmonic mean of precision and recall' },
];

const architecture = [
  { label: 'Model Type', value: 'Custom Convolutional Neural Network (CNN)' },
  { label: 'Input Size', value: '128 × 128 pixels, RGB' },
  { label: 'Depth', value: '6 convolutional blocks + 2 dense layers' },
  { label: 'Activation', value: 'ReLU (hidden), Softmax (output)' },
  { label: 'Regularization', value: 'Dropout (0.5) + Batch Normalization' },
  { label: 'Optimizer', value: 'Adam (lr = 0.001)' },
  { label: 'Loss Function', value: 'Categorical Cross-Entropy (weighted)' },
  { label: 'Training Epochs', value: '50 with early stopping (patience = 5)' },
];

const dataset = [
  { label: 'Source', value: 'NIH — National Library of Medicine' },
  { label: 'Total Images', value: '27,558 cell images' },
  { label: 'Parasitized', value: '13,779 images' },
  { label: 'Uninfected', value: '13,779 images' },
  { label: 'Train / Val / Test', value: '80% / 10% / 10%' },
  { label: 'Augmentation', value: 'Flip, rotation, zoom, brightness shift' },
];

const faqs = [
  {
    q: 'What type of images does the model accept?',
    a: 'The model is trained on Giemsa-stained thin blood smear microscopy images. For best results, upload images similar to the NIH Malaria Cell dataset — individual cell crops at roughly 128×128 pixels.',
  },
  {
    q: 'How accurate is the model?',
    a: 'On the NIH test set the model achieves 96.8% accuracy, 95.4% precision, and 97.2% recall. Real-world performance may vary depending on staining quality, microscope settings, and image resolution.',
  },
  {
    q: 'Can I use this for clinical diagnosis?',
    a: 'No. This tool is a research prototype and is not validated for clinical use. Always consult a qualified medical professional for diagnosis and treatment decisions.',
  },
  {
    q: 'What is Grad-CAM?',
    a: 'Gradient-weighted Class Activation Mapping (Grad-CAM) highlights the regions of an image that most influenced the model\'s prediction. It helps interpret what the CNN is "looking at" when making a decision.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? ' open' : ''}`}>
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        type="button"
      >
        {q}
        <svg className={`faq-chevron${open ? ' open' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </button>
      <div className={`faq-answer${open ? ' open' : ''}`}>
        <p>{a}</p>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <div className="page-about">
      <div className="app-container">

        {/* Page header */}
        <div className="page-header">
          <div className="hero-eyebrow">About</div>
          <h1 className="page-title">Model & Dataset</h1>
          <p className="page-sub">
            Everything about the architecture, training data, and performance of MalariaNet.
          </p>
        </div>

        {/* ── Performance Metrics ── */}
        <section className="about-section" aria-labelledby="metrics-heading">
          <h2 className="about-section-title" id="metrics-heading">Performance Metrics</h2>
          <div className="metrics-big-grid">
            {metrics.map(({ value, label, desc }) => (
              <div className="metric-big-card" key={label}>
                <div className="metric-big-value">{value}</div>
                <div className="metric-big-label">{label}</div>
                <div className="metric-big-desc">{desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Architecture + Dataset ── */}
        <div className="about-two-col">

          <section className="about-section" aria-labelledby="arch-heading">
            <h2 className="about-section-title" id="arch-heading">Model Architecture</h2>
            <div className="card">
              <dl className="info-list">
                {architecture.map(({ label, value }) => (
                  <div className="info-row" key={label}>
                    <dt className="info-label">{label}</dt>
                    <dd className="info-value">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="about-section" aria-labelledby="dataset-heading">
            <h2 className="about-section-title" id="dataset-heading">Dataset</h2>
            <div className="card">
              <dl className="info-list">
                {dataset.map(({ label, value }) => (
                  <div className="info-row" key={label}>
                    <dt className="info-label">{label}</dt>
                    <dd className="info-value">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Dataset split visual */}
            <div className="card" style={{ marginTop: '16px' }}>
              <div className="card-title">Class Distribution</div>
              <div className="dist-row">
                <span className="prob-label">
                  <span className="prob-dot infected" aria-hidden="true" />
                  Parasitized
                </span>
                <span className="prob-value">50%</span>
              </div>
              <div className="progress-track" style={{ marginBottom: '12px' }}>
                <div className="progress-fill infected" style={{ width: '50%' }} />
              </div>
              <div className="dist-row">
                <span className="prob-label">
                  <span className="prob-dot healthy" aria-hidden="true" />
                  Uninfected
                </span>
                <span className="prob-value">50%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill healthy" style={{ width: '50%' }} />
              </div>
            </div>
          </section>

        </div>

        {/* ── FAQ ── */}
        <section className="about-section" aria-labelledby="faq-heading">
          <h2 className="about-section-title" id="faq-heading">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <FAQItem key={item.q} {...item} />
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="about-cta">
          <p>Ready to try it yourself?</p>
          <Link to="/analyze" className="btn btn-primary btn-lg">
            Go to Analyzer
            <IconArrow />
          </Link>
        </div>

      </div>
    </div>
  );
}
