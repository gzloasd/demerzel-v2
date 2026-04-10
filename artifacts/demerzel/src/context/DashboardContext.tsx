import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { TOKENS } from '@/lib/mock-data';

export type Section = 'OVERVIEW' | 'SIGNALS' | 'CROSSREF' | 'PORTFOLIO' | 'TRADING' | 'WHALES' | 'RISK' | 'BACKTEST';

export interface ChartModalData {
  id: string;
  tokenSymbol: string;
  tokenAddress: string;
  x: number;
  y: number;
  minimized: boolean;
}

export interface Alert {
  id: string;
  message: string;
  type: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
}

interface DashboardState {
  activeSection: Section;
  setActiveSection: (s: Section) => void;
  selectedToken: { symbol: string; address: string } | null;
  setSelectedToken: (t: { symbol: string; address: string } | null) => void;
  chartModals: ChartModalData[];
  openChartModal: (symbol: string, address: string) => void;
  closeChartModal: (id: string) => void;
  toggleMinimizeChart: (id: string) => void;
  alerts: Alert[];
  addAlert: (msg: string, type: Alert['type']) => void;
  tick: number; // Global tick for live updates
}

const DashboardContext = createContext<DashboardState | null>(null);

export const SECTIONS: Section[] = ['OVERVIEW', 'SIGNALS', 'CROSSREF', 'PORTFOLIO', 'TRADING', 'WHALES', 'RISK', 'BACKTEST'];

export function DashboardProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<Section>('OVERVIEW');
  const [selectedToken, setSelectedToken] = useState<{ symbol: string; address: string } | null>(TOKENS[0]);
  const [chartModals, setChartModals] = useState<ChartModalData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const openChartModal = (symbol: string, address: string) => {
    setChartModals(prev => {
      if (prev.find(m => m.tokenSymbol === symbol)) return prev;
      if (prev.length >= 3) {
        addAlert("MAX 3 CHARTS ALLOWED. CLOSE ONE FIRST.", "WARN");
        return prev;
      }
      return [...prev, {
        id: `chart-${Date.now()}`,
        tokenSymbol: symbol,
        tokenAddress: address,
        x: window.innerWidth / 2 - 400 + (prev.length * 40),
        y: window.innerHeight / 2 - 250 + (prev.length * 40),
        minimized: false
      }];
    });
  };

  const closeChartModal = (id: string) => {
    setChartModals(prev => prev.filter(m => m.id !== id));
  };

  const toggleMinimizeChart = (id: string) => {
    setChartModals(prev => prev.map(m => m.id === id ? { ...m, minimized: !m.minimized } : m));
  };

  const addAlert = (message: string, type: Alert['type'] = 'INFO') => {
    const id = Date.now().toString();
    setAlerts(prev => [...prev.slice(-2), { id, message, type }]);
    setTimeout(() => {
      setAlerts(prev => prev.filter(a => a.id !== id));
    }, 5000);
  };

  return (
    <DashboardContext.Provider value={{
      activeSection, setActiveSection,
      selectedToken, setSelectedToken,
      chartModals, openChartModal, closeChartModal, toggleMinimizeChart,
      alerts, addAlert,
      tick
    }}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
