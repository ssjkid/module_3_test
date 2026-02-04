/**
 * Severity levels for firewall logs
 */
export const SEVERITY_LEVELS = {
  CRITICAL: {
    value: 'critical',
    label: '치명적',
    color: 'danger',
    priority: 5,
  },
  HIGH: {
    value: 'high',
    label: '높음',
    color: 'danger',
    priority: 4,
  },
  MEDIUM: {
    value: 'medium',
    label: '중간',
    color: 'warning',
    priority: 3,
  },
  LOW: {
    value: 'low',
    label: '낮음',
    color: 'success',
    priority: 2,
  },
  INFO: {
    value: 'info',
    label: '정보',
    color: 'info',
    priority: 1,
  },
};

/**
 * Action types for firewall rules
 */
export const ACTION_TYPES = {
  ALLOW: {
    value: 'allow',
    label: '허용',
    color: 'success',
  },
  BLOCK: {
    value: 'block',
    label: '차단',
    color: 'danger',
  },
  DROP: {
    value: 'drop',
    label: '폐기',
    color: 'warning',
  },
};

/**
 * Protocol types
 */
export const PROTOCOL_TYPES = {
  TCP: { value: 'tcp', label: 'TCP' },
  UDP: { value: 'udp', label: 'UDP' },
  ICMP: { value: 'icmp', label: 'ICMP' },
  HTTP: { value: 'http', label: 'HTTP' },
  HTTPS: { value: 'https', label: 'HTTPS' },
  SSH: { value: 'ssh', label: 'SSH' },
  FTP: { value: 'ftp', label: 'FTP' },
  DNS: { value: 'dns', label: 'DNS' },
};

/**
 * Pagination settings
 */
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};

/**
 * Date format constants
 */
export const DATE_FORMATS = {
  FULL: 'YYYY-MM-DD HH:mm:ss',
  DATE: 'YYYY-MM-DD',
  TIME: 'HH:mm:ss',
  SHORT: 'MM/DD HH:mm',
};

/**
 * Chart colors
 */
export const CHART_COLORS = {
  primary: '#3b82f6',
  danger: '#ef4444',
  warning: '#f59e0b',
  success: '#22c55e',
  info: '#06b6d4',
  gray: '#6b7280',
};
