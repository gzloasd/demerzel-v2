import React, { ReactNode } from 'react';

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(' ');
}

export function Panel({
  children, title, className, titleRight, noPadding = false
}: {
  children: ReactNode;
  title?: string;
  className?: string;
  titleRight?: ReactNode;
  noPadding?: boolean;
}) {
  return (
    <div className={cn('terminal-box flex flex-col', className)}>
      {title && (
        <div style={{
          background: '#0e0e1c',
          borderBottom: '1px solid #333',
          padding: '1px 6px 2px',
          height: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
          borderLeft: '2px solid #ff8c00',
        }}>
          <span style={{ color: '#ff8c00', fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {title}
          </span>
          {titleRight && <div style={{ color: '#888', fontSize: '10px' }}>{titleRight}</div>}
        </div>
      )}
      <div style={{ flex: 1, overflow: 'hidden', padding: noPadding ? 0 : '3px 4px' }}>
        {children}
      </div>
    </div>
  );
}

export function DataRow({ label, value, valueClass }: { label: string; value: ReactNode; valueClass?: string }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1px 4px',
      borderBottom: '1px solid #1e1e1e',
      cursor: 'default',
      lineHeight: '16px',
      minHeight: '18px',
    }}
    onMouseEnter={e => (e.currentTarget.style.background = '#0a0a18')}
    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      <span style={{ color: '#ff6600', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
      <span className={cn('tabular', valueClass)} style={{ fontWeight: 700, fontSize: '11px', color: valueClass ? undefined : '#fff' }}>{value}</span>
    </div>
  );
}