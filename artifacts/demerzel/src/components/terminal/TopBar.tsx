import React, { useState, useEffect } from 'react';

function pad(n: number) { return String(n).padStart(2, '0'); }

// Simulate ETH price with small random walk
function tickEth(base: number): number {
  return +(base + (Math.random() - 0.5) * 2).toFixed(2);
}

export function TopBar() {
  const [time, setTime] = useState(new Date());
  const [eth, setEth] = useState(3247.50);
  const [gas, setGas] = useState(2);
  const [ethFlash, setEthFlash] = useState<'up' | 'down' | null>(null);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date());
      setEth(prev => {
        const next = tickEth(prev);
        setEthFlash(next > prev ? 'up' : 'down');
        setTimeout(() => setEthFlash(null), 200);
        return next;
      });
      if (Math.random() > 0.8) setGas(g => Math.max(1, Math.min(8, g + (Math.random() > 0.5 ? 1 : -1))));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const utc = `${pad(time.getUTCHours())}:${pad(time.getUTCMinutes())}:${pad(time.getUTCSeconds())}`;

  const sep = <span style={{ color: '#4488ff', margin: '0 8px' }}>│</span>;

  return (
    <div style={{
      height: '22px',
      background: '#00285e',
      borderBottom: '1px solid rgba(255,140,0,0.25)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 8px',
      justifyContent: 'space-between',
      flexShrink: 0,
      fontSize: '11px',
      fontFamily: "'JetBrains Mono', monospace",
      zIndex: 50,
    }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ color: '#ff8c00', fontWeight: 800, letterSpacing: '0.15em', marginRight: '8px' }}>DEMERZEL</span>
        <span style={{ background: '#ff8c00', color: '#000', fontSize: '9px', fontWeight: 700, padding: '0 4px', marginRight: '8px' }}>v2</span>
        {sep}
        <span style={{ color: '#ccc' }}>BASE CHAIN</span>
        {sep}
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#00e676', fontWeight: 700 }}>
          <span style={{ display: 'inline-block', width: '6px', height: '6px', background: '#00e676', animation: 'glow-live 2s ease-in-out infinite' }} />
          LIVE
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        {sep}
        <span
          style={{
            color: '#fff',
            fontWeight: 700,
            transition: 'color 0.1s',
            background: ethFlash === 'up' ? 'rgba(0,230,118,0.3)' : ethFlash === 'down' ? 'rgba(255,23,68,0.3)' : 'transparent',
            padding: '0 2px',
          }}
        >
          ETH ${eth.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </span>
        {sep}
        <span style={{ color: gas > 5 ? '#ffff00' : '#ccc' }}>GAS: {gas} gwei</span>
        {sep}
        <span style={{ color: '#555' }}>UTC {utc}</span>
      </div>
    </div>
  );
}
