export interface XSSerResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: XSSVulnerability[];
  payloads: PayloadInfo[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface XSSVulnerability {
  id: string;
  url: string;
  parameter: string;
  payload: string;
  method: 'GET' | 'POST';
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  proof?: string;
  timestamp: Date;
}

export interface PayloadInfo {
  payload: string;
  type: 'reflected' | 'stored' | 'dom';
  tested: boolean;
  vulnerable: boolean;
}

export interface XSSerOptions {
  target: string;
  parameter?: string;
  payload?: string;
  method?: 'GET' | 'POST';
  cookie?: string;
  userAgent?: string;
  threads?: number;
  verbose?: boolean;
}

