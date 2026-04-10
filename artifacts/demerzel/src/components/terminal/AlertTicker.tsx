import React from 'react';
import { useDashboard } from '@/context/DashboardContext';

const ALERT_STYLES: Record<string, { border: string; bg: string; color: string }> = {
  INFO:    { border: '#00cccc', bg: 'rgba(0,204,204,0.12)',    color: '#00cccc' },
  WARN:    { border: '#ff8c00', bg: 'rgba(255,136,0,0.12)',    color: '#ff8c00' },
  ERROR:   { border: '#ff1744', bg: 'rgba(255,23,68,0.12)',    color: '#ff1744' },
  SUCCESS: { border: '#00e676', bg: 'rgba(0,230,118,0.12)',    color: '#00e676' },
};

export function AlertTicker() {
  const { alerts } = useDashboard();
  if (alerts.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
      {alerts.slice(0, 3).map(alert => {
        const s = ALERT_STYLES[alert.type] || ALERT_STYLES.INFO;
        return (
          <div key={alert.id} style={{
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            padding: '0 8px',
            background: s.bg,
            borderBottom: `1px solid ${s.border}`,
            color: s.color,
            fontSize: '10px',
            fontWeight: 700,
            letterSpacing: '0.05em',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            <span style={{ marginRight: '6px', animation: 'blink-block 1s step-start infinite' }}>▶</span>
            {alert.message}
          </div>
        );
      })}
    </div>
  );
}