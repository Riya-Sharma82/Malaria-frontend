import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';

/* ── Icons ── */
const IconUpload = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/>
  </svg>
);
const IconAlert = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
  </svg>
);
const IconCheck = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
  </svg>
);
const IconInfo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
  </svg>
);
const IconHeatmap = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/>
  </svg>
);
const IconRefresh = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
  </svg>
);
const IconMicroscope = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9.46 6.28 11 3.5l6 10.39h-3A6.5 6.5 0 0 1 9.46 6.28M11.5 2a1 1 0 0 0-.87.5l-1.54 2.78C7.92 5.1 7 6.19 7 7.5a4.5 4.5 0 0 0 4.5 4.5c.79 0 1.53-.21 2.17-.58L15 13.5H9A6.5 6.5 0 0 0 2.5 20H1v2h22v-2h-1.5a6.5 6.5 0 0 0-5.76-6.44L14.37 11A4.5 4.5 0 0 0 12.5 2h-1m0 2h1a2.5 2.5 0 0 1 0 5h-1a2.5 2.5 0 0 1 0-5M9 20a4.5 4.5 0 0 1 9 0H9z"/>
  </svg>
);
const IconSave = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
  </svg>
);

export default function Analyze() {
  const { user } = useAuth();
  const { addReport } = useReports();

  const [previewUrl, setPreviewUrl]   = useState(null);
  const [currentFile, setCurrentFile] = useState(null);
  const [error, setError]             = useState('');
  const [isDragging, setIsDragging]   = useState(false);
  const [isLoading, setIsLoading]     = useState(false);
  const [prediction, setPrediction]   = useState(null);
  const [savedToast, setSavedToast]   = useState(false);
  const fileInputRef                  = useRef(null);

  const handleDragOver  = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = ()  => setIsDragging(false);
  const handleDrop      = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) processFile(e.dataTransfer.files[0]);
  };
  const handleFileSelect = (e) => {
    if (e.target.files?.length) processFile(e.target.files[0]);
  };

  const processFile = (file) => {
    setError('');
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image file (PNG or JPG).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5 MB.');
      return;
    }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    setCurrentFile(file);
    simulatePrediction(file);
  };

  const simulatePrediction = (file) => {
    setIsLoading(true);
    setPrediction(null);
    setSavedToast(false);
    setTimeout(() => {
      const isInfected = Math.random() > 0.5;
      let pP, pU;
      if (isInfected) {
        pP = +(Math.random() * 0.29 + 0.70).toFixed(2);
        pU = +(1 - pP).toFixed(2);
      } else {
        pU = +(Math.random() * 0.29 + 0.70).toFixed(2);
        pP = +(1 - pU).toFixed(2);
      }
      const result = {
        status: isInfected ? 'Infected' : 'Healthy',
        confidence: (Math.max(pP, pU) * 100).toFixed(1),
        probabilities: {
          parasitized: (pP * 100).toFixed(1),
          uninfected:  (pU * 100).toFixed(1),
        },
      };
      setPrediction(result);
      setIsLoading(false);

      // Auto-save to reports if user is signed in
      if (user) {
        addReport({
          ...result,
          filename: file?.name || 'unknown.png',
        });
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 3500);
      }
    }, 2200);
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setCurrentFile(null);
    setPrediction(null);
    setError('');
    setSavedToast(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isInfected = prediction?.status === 'Infected';

  return (
    <div className="page-analyze">
      <div className="app-container">

        {/* Page header */}
        <div className="page-header">
          <div className="hero-eyebrow">Analyzer</div>
          <h1 className="page-title">Blood Cell Analysis</h1>
          <p className="page-sub">
            Upload a microscopy image to classify it as parasitized or uninfected.
          </p>
        </div>

        {/* Sign-in nudge for guests */}
        {!user && (
          <div className="signin-nudge">
            <IconInfo />
            <span>
              <Link to="/signin" className="nudge-link">Sign in</Link>
              {' '}to automatically save your analysis reports for future reference.
            </span>
          </div>
        )}

        {/* Saved toast */}
        {savedToast && (
          <div className="saved-toast" role="status" aria-live="polite">
            <IconSave />
            Report saved to your history
          </div>
        )}

        {/* Two-column grid */}
        <div className="analyze-grid">

          {/* ── Left: Upload ── */}
          <section aria-labelledby="upload-heading">
            <div className="card">
              <div className="card-title" id="upload-heading">Image Input</div>

              <div
                className={`upload-zone${isDragging ? ' drag-active' : ''}`}
                role="button"
                tabIndex={0}
                aria-label="Upload blood cell image. Click or drag and drop."
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
                onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current.click()}
              >
                <div className="upload-icon-wrap">
                  <IconUpload />
                </div>
                <div className="upload-label">Drop your image here</div>
                <p className="upload-sub">or click to browse files</p>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}
                >
                  Browse File
                </button>
                <input
                  type="file"
                  className="upload-input"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept="image/png,image/jpeg"
                  aria-label="File input"
                />
                <span className="upload-format">PNG · JPG · up to 5 MB</span>
              </div>

              {error && (
                <div className="error-message" role="alert" aria-live="polite">
                  <IconAlert />
                  {error}
                </div>
              )}

              {previewUrl && (
                <div className="preview-wrap">
                  <span className="preview-label">Preview</span>
                  <img src={previewUrl} alt="Uploaded blood cell" />
                </div>
              )}
            </div>
          </section>

          {/* ── Right: Results ── */}
          <section aria-labelledby="results-heading" aria-live="polite">
            <div className="card" style={{ height: '100%' }}>
              <div className="card-title" id="results-heading">Analysis Result</div>

              {/* Loading */}
              {isLoading && (
                <div className="loading-state" aria-label="Analyzing image">
                  <div className="spinner-ring" aria-hidden="true" />
                  <div className="loading-label">Analyzing image…</div>
                  <div className="loading-dots" aria-hidden="true">
                    <span /><span /><span />
                  </div>
                </div>
              )}

              {/* Empty */}
              {!isLoading && !prediction && (
                <div className="empty-state">
                  <IconMicroscope />
                  <p>Upload a blood cell image to see the prediction here.</p>
                </div>
              )}

              {/* Result */}
              {prediction && !isLoading && (
                <div className="result-panel">
                  {/* Verdict */}
                  <div
                    className={`result-verdict ${isInfected ? 'infected' : 'healthy'}`}
                    role="status"
                    aria-label={`Result: ${prediction.status} with ${prediction.confidence}% confidence`}
                  >
                    <div className="verdict-left">
                      <div className="verdict-icon">
                        {isInfected ? <IconAlert /> : <IconCheck />}
                      </div>
                      <div>
                        <div className="verdict-status">{prediction.status}</div>
                        <div className="verdict-desc">
                          {isInfected ? 'Malaria parasite detected' : 'No parasite detected'}
                        </div>
                      </div>
                    </div>
                    <div className="verdict-confidence">
                      <div className="confidence-value">{prediction.confidence}%</div>
                      <div className="confidence-label">Confidence</div>
                    </div>
                  </div>

                  {/* Probability bars */}
                  <div className="prob-section">
                    <div className="prob-section-title">Class Probabilities</div>
                    {[
                      { key: 'parasitized', label: 'Parasitized', cls: 'infected', val: prediction.probabilities.parasitized },
                      { key: 'uninfected',  label: 'Uninfected',  cls: 'healthy',  val: prediction.probabilities.uninfected  },
                    ].map(({ key, label, cls, val }) => (
                      <div className="probability-row" key={key}>
                        <div className="prob-header">
                          <span className="prob-label">
                            <span className={`prob-dot ${cls}`} aria-hidden="true" />
                            {label}
                          </span>
                          <span className="prob-value">{val}%</span>
                        </div>
                        <div
                          className="progress-track"
                          role="progressbar"
                          aria-valuenow={val}
                          aria-valuemin="0"
                          aria-valuemax="100"
                          aria-label={`${label}: ${val}%`}
                        >
                          <div className={`progress-fill ${cls}`} style={{ width: `${val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Grad-CAM */}
                  <div className="gradcam-box">
                    <div className="gradcam-header">
                      <div className="gradcam-title">
                        <IconInfo />
                        Model Attention Map
                      </div>
                      <span className="gradcam-badge">Grad-CAM</span>
                    </div>
                    <div className="gradcam-placeholder" aria-label="Heatmap not available">
                      <IconHeatmap />
                      Heatmap not available
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="result-actions">
                    <button
                      className="btn btn-ghost"
                      style={{ flex: 1 }}
                      onClick={handleReset}
                      type="button"
                    >
                      <IconRefresh />
                      Analyze Another
                    </button>
                    {user && (
                      <Link to="/reports" className="btn btn-ghost" style={{ flex: 1 }}>
                        <IconSave />
                        View Reports
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Disclaimer */}
        <div className="analyze-disclaimer">
          <IconInfo />
          This tool is for research purposes only and should not be used as a substitute
          for professional medical diagnosis.
        </div>

      </div>
    </div>
  );
}
