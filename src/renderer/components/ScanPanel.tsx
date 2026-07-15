import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com/search.php?q=test');
  const [parameter, setParameter] = useState('q');
  const [payload, setPayload] = useState('');
  const [method, setMethod] = useState<'GET' | 'POST'>('GET');
  const [cookie, setCookie] = useState('');
  const [userAgent, setUserAgent] = useState('');
  const [threads, setThreads] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        parameter: parameter || undefined,
        payload: payload || undefined,
        method,
        cookie: cookie || undefined,
        userAgent: userAgent || undefined,
        threads: threads > 0 ? threads : undefined
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">XSSer Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com/search.php?q=test" className="glass-input neon-input" disabled={isScanning} required />
        </div>
        <div className="form-group">
          <label className="form-label">Parameter</label>
          <input type="text" value={parameter} onChange={(e) => setParameter(e.target.value)} placeholder="q" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Custom Payload (optional)</label>
          <input type="text" value={payload} onChange={(e) => setPayload(e.target.value)} placeholder="<script>alert(1)</script>" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value as 'GET' | 'POST')} className="glass-input neon-input" disabled={isScanning}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Cookie (optional)</label>
          <input type="text" value={cookie} onChange={(e) => setCookie(e.target.value)} placeholder="session=abc123" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">User Agent (optional)</label>
          <input type="text" value={userAgent} onChange={(e) => setUserAgent(e.target.value)} placeholder="Mozilla/5.0..." className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Threads: {threads}</label>
          <input type="range" min="1" max="50" value={threads} onChange={(e) => setThreads(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start XSSer Scan'}
        </button>
      </form>
    </div>
  );
};
