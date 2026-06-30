import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useReports } from '../context/ReportsContext';

const IconTrash = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" />
  </svg>
);

const IconAnalyze = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" />
  </svg>
);

const IconEmpty = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 6h-2.18c.07-.44.18-.88.18-1.36C18 2.53 15.48 0 12.36 0c-1.73 0-3.24.87-4.16 2.18L12 6H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-8 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
  </svg>
);

const IconAlert = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
  </svg>
);

const IconCheck = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
  </svg>
);

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  }) + ' · ' + d.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit',
  });
}

function ReportCard({ report, onDelete }) {
  const isInfected = report.status === 'Infected';
  return (
    <div className={`report-card ${isInfected ? 'infected' : 'healthy'}`}>
      <div className="report-card-left">
        <div className={`report-verdict-icon ${isInfected ? 'infected' : 'healthy'}`}>
          {isInfected ? <IconAlert /> : <IconCheck />}
        </div>
        <div className="report-info">
          <div className="report-status">{report.status}</div>
          <div className="report-filename">{report.filename}</div>
          <div className="report-date">{formatDate(report.createdAt)}</div>
        </div>
      </div>

      <div className="report-card-right">
        <div className="report-confidence">
          <div className="report-conf-value">{report.confidence}%</div>
          <div className="report-conf-label">Confidence</div>
        </div>

        <div className="report-bars">
          {[
            { label: 'Parasitized', cls: 'infected', val: report.probabilities.parasitized },
            { label: 'Uninfected', cls: 'healthy', val: report.probabilities.uninfected },
          ].map(({ label, cls, val }) => (
            <div className="report-bar-row" key={label}>
              <span className="report-bar-label">{label}</span>
              <div className="progress-track report-track">
                <div className={`progress-fill ${cls}`} style={{ width: `${val}%` }} />
              </div>
              <span className="report-bar-val">{val}%</span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-ghost btn-icon"
          onClick={() => onDelete(report.id)}
          aria-label={`Delete report from ${formatDate(report.createdAt)}`}
          title="Delete report"
        >
          <IconTrash />
        </button>
      </div>
    </div>
  );
}

export default function Reports() {
  const { user } = useAuth();
  const { reports, deleteReport, clearAll } = useReports();
  const [confirmClear, setConfirmClear] = useState(false);

  const infectedCount = reports.filter(r => r.status === 'Infected').length;
  const healthyCount = reports.filter(r => r.status === 'Healthy').length;

  return (
    <div className="page-reports">
      <div className="app-container">

        {/* Page header */}
        <div className="page-header">
          <div className="hero-eyebrow">History</div>
          <h1 className="page-title">Past Reports</h1>
          <p className="page-sub">
            All analyses saved to your account, {user?.name}.
          </p>
        </div>

        {reports.length > 0 && (
          <>
            {/* Summary stats */}
            <div className="reports-summary">
              <div className="summary-card">
                <div className="summary-value">{reports.length}</div>
                <div className="summary-label">Total Analyses</div>
              </div>
              <div className="summary-card infected">
                <div className="summary-value">{infectedCount}</div>
                <div className="summary-label">Infected</div>
              </div>
              <div className="summary-card healthy">
                <div className="summary-value">{healthyCount}</div>
                <div className="summary-label">Healthy</div>
              </div>
              <div className="summary-card">
                <div className="summary-value">
                  {reports.length > 0
                    ? ((infectedCount / reports.length) * 100).toFixed(0)
                    : 0}%
                </div>
                <div className="summary-label">Infection Rate</div>
              </div>
            </div>

            {/* Actions row */}
            <div className="reports-actions">
              <span className="reports-count">{reports.length} report{reports.length !== 1 ? 's' : ''}</span>
              {confirmClear ? (
                <div className="confirm-clear">
                  <span>Delete all reports?</span>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => { clearAll(); setConfirmClear(false); }}
                    type="button"
                  >
                    Yes, delete all
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmClear(false)}
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  className="btn btn-ghost btn-sm"
                  onClick={() => setConfirmClear(true)}
                  type="button"
                >
                  <IconTrash />
                  Clear All
                </button>
              )}
            </div>
          </>
        )}

        {/* Report list */}
        {reports.length === 0 ? (
          <div className="reports-empty">
            <div className="reports-empty-icon">
              <IconEmpty />
            </div>
            <h2>No reports yet</h2>
            <p>Run an analysis and your results will be saved here automatically.</p>
            <Link to="/analyze" className="btn btn-primary btn-lg">
              <IconAnalyze />
              Start Analyzing
            </Link>
          </div>
        ) : (
          <div className="reports-list">
            {reports.map((report) => (
              <ReportCard key={report.id} report={report} onDelete={deleteReport} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
