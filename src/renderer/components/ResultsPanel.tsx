import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>No Results Yet</h3>
          <p>Start an XSSer scan to discover XSS vulnerabilities.</p>
        </div>
      </div>
    );
  }

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.payloads && (
          <div className="summary-item">
            <strong>Payloads Tested:</strong> {result.payloads.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge ${sev}`} style={{ marginLeft: '10px' }}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>XSS Vulnerabilities</h3>
            <div className="vulnerabilities-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card glass-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-title">XSS Vulnerability</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value">{vuln.url}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Parameter:</span>
                      <span className="detail-value">{vuln.parameter}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Method:</span>
                      <span className="detail-value">{vuln.method}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Payload:</span>
                      <span className="detail-value" style={{ fontFamily: 'monospace', backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '4px 8px', borderRadius: '4px' }}>{vuln.payload}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.proof && (
                      <div className="detail-row">
                        <span className="detail-label">Proof:</span>
                        <span className="detail-value">{vuln.proof}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {result.payloads && result.payloads.length > 0 ? (
          <div className="payloads-section" style={{ marginTop: '30px' }}>
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Tested Payloads</h3>
            <div className="payloads-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {result.payloads.map((payload: any, index: number) => (
                <div key={index} className={`payload-card glass-card ${payload.vulnerable ? 'vulnerable' : 'safe'}`}>
                  <div className="payload-header">
                    <div className="payload-text" style={{ fontFamily: 'monospace' }}>{payload.payload}</div>
                    <div className={`payload-status ${payload.vulnerable ? 'vulnerable' : 'safe'}`}>
                      {payload.vulnerable ? 'VULNERABLE' : 'SAFE'}
                    </div>
                  </div>
                  <div className="payload-details">
                    <div className="detail-row">
                      <span className="detail-label">Type:</span>
                      <span className="detail-value">{payload.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
