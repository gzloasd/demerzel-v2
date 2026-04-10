import React from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { useKeyboardShortcuts } from '@/hooks/use-keyboard';
import { TopBar } from '@/components/terminal/TopBar';
import { SideNav } from '@/components/terminal/SideNav';
import { CommandLine } from '@/components/terminal/CommandLine';
import { AlertTicker } from '@/components/terminal/AlertTicker';
import { ChartModalContainer } from '@/components/terminal/ChartModal';
import { Overview } from './sections/Overview';
import { Signals } from './sections/Signals';
import { CrossRef } from './sections/CrossRef';
import { Portfolio } from './sections/Portfolio';
import { Trading } from './sections/Trading';
import { Whales } from './sections/Whales';
import { Risk } from './sections/Risk';
import { Backtest } from './sections/Backtest';

export function Dashboard() {
  const { activeSection } = useDashboard();
  useKeyboardShortcuts();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100vw', height: '100vh', background: '#000', overflow: 'hidden' }}>
      <TopBar />
      <AlertTicker />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', gap: 0 }}>
        <SideNav />
        <main style={{ flex: 1, overflow: 'hidden', background: '#000', position: 'relative' }}>
          {activeSection === 'OVERVIEW'   && <Overview />}
          {activeSection === 'SIGNALS'    && <Signals />}
          {activeSection === 'CROSSREF'   && <CrossRef />}
          {activeSection === 'PORTFOLIO'  && <Portfolio />}
          {activeSection === 'TRADING'    && <Trading />}
          {activeSection === 'WHALES'     && <Whales />}
          {activeSection === 'RISK'       && <Risk />}
          {activeSection === 'BACKTEST'   && <Backtest />}
        </main>
      </div>
      <CommandLine />
      <ChartModalContainer />
    </div>
  );
}