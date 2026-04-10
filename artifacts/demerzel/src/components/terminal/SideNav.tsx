import React from 'react';
import { useDashboard, Section } from '@/context/DashboardContext';
import { LayoutDashboard, Radio, Crosshair, Wallet, Zap, Fish, ShieldAlert, LineChart } from 'lucide-react';

const NAV_ITEMS: { id: Section; icon: React.ElementType; key: string }[] = [
  { id: 'OVERVIEW',   icon: LayoutDashboard, key: 'F1' },
  { id: 'SIGNALS',    icon: Radio,           key: 'F2' },
  { id: 'CROSSREF',   icon: Crosshair,       key: 'F3' },
  { id: 'PORTFOLIO',  icon: Wallet,          key: 'F4' },
  { id: 'TRADING',    icon: Zap,             key: 'F5' },
  { id: 'WHALES',     icon: Fish,            key: 'F6' },
  { id: 'RISK',       icon: ShieldAlert,     key: 'F7' },
  { id: 'BACKTEST',   icon: LineChart,       key: 'F8' },
];

export function SideNav() {
  const { activeSection, setActiveSection } = useDashboard();

  return (
    <div style={{
      width: '44px',
      background: '#050507',
      borderRight: '1px solid #333',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      paddingTop: '2px',
      flexShrink: 0,
      zIndex: 40,
    }}>
      {NAV_ITEMS.map(item => {
        const isActive = activeSection === item.id;
        const Icon = item.icon;
        return (
          <div key={item.id} style={{ position: 'relative', width: '100%' }} className="group">
            <button
              onClick={() => setActiveSection(item.id)}
              style={{
                width: '100%',
                height: '40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: isActive ? '#0f2744' : 'transparent',
                borderLeft: isActive ? '3px solid #ff8c00' : '3px solid transparent',
                borderRight: 'none',
                borderTop: 'none',
                borderBottom: '1px solid #1a1a1a',
                cursor: 'pointer',
                padding: 0,
                color: isActive ? '#ff8c00' : '#555',
                transition: 'color 0.1s',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = '#888'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = '#555'; }}
              title={item.id + ' (' + item.key + ')'}
            >
              <Icon size={15} strokeWidth={isActive ? 2.5 : 1.5} />
              <span style={{ fontSize: '9px', marginTop: '2px', opacity: isActive ? 1 : 0.5, letterSpacing: '0.05em' }}>{item.key}</span>
            </button>
            {/* Tooltip */}
            <span style={{
              position: 'absolute',
              left: '100%',
              top: '50%',
              transform: 'translateY(-50%)',
              marginLeft: '4px',
              background: '#0e0e1c',
              border: '1px solid #333',
              color: '#fff',
              fontSize: '10px',
              padding: '2px 6px',
              whiteSpace: 'nowrap',
              zIndex: 100,
              pointerEvents: 'none',
              display: 'none',
            }} className="group-hover:!block">
              {item.id} ({item.key})
            </span>
          </div>
        );
      })}
    </div>
  );
}