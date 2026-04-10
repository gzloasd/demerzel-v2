import React, { useRef, useState, useEffect } from 'react';
import { useDashboard, ChartModalData } from '@/context/DashboardContext';
import { X, Minus, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ChartModalContainer() {
  const { chartModals, closeChartModal, toggleMinimizeChart } = useDashboard();
  
  return (
    <>
      {chartModals.map(modal => (
        <ChartModal key={modal.id} data={modal} onClose={() => closeChartModal(modal.id)} onToggleMinimize={() => toggleMinimizeChart(modal.id)} />
      ))}
      
      {/* Minimized dock */}
      <div className="absolute bottom-[22px] left-12 flex gap-2 p-1 pointer-events-none z-50">
        {chartModals.filter(m => m.minimized).map(modal => (
          <button 
            key={`dock-${modal.id}`} 
            className="pointer-events-auto bg-panel-header border border-border px-2 py-1 flex items-center gap-2 hover:bg-hover text-11"
            onClick={() => toggleMinimizeChart(modal.id)}
          >
            <span className="text-brand">📈 {modal.tokenSymbol}</span>
            <X size={12} className="cursor-pointer hover:text-down" onClick={(e) => { e.stopPropagation(); closeChartModal(modal.id); }}/>
          </button>
        ))}
      </div>
    </>
  );
}

function ChartModal({ data, onClose, onToggleMinimize }: { data: ChartModalData, onClose: () => void, onToggleMinimize: () => void }) {
  const [pos, setPos] = useState({ x: data.x, y: data.y });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{ startX: number, startY: number, initialX: number, initialY: number } | null>(null);

  if (data.minimized) return null;

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    dragRef.current = { startX: e.clientX, startY: e.clientY, initialX: pos.x, initialY: pos.y };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPos({ x: dragRef.current.initialX + dx, y: dragRef.current.initialY + dy });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    dragRef.current = null;
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  return (
    <div 
      className="fixed z-[9000] border-2 border-brand bg-background shadow-[0_0_20px_rgba(0,0,0,0.8)] flex flex-col"
      style={{ left: pos.x, top: pos.y, width: 800, height: 500 }}
    >
      {/* Header */}
      <div 
        className="h-7 bg-panel-header border-b border-border flex items-center justify-between px-2 cursor-move select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        <div className="font-bold text-12 text-brand">
          CHART: {data.tokenSymbol}/WETH — BASE — DEXSCREENER
        </div>
        <div className="flex items-center gap-2 text-secondary">
          <Minus size={14} className="cursor-pointer hover:text-white" onClick={onToggleMinimize} />
          <div className="w-3 h-3 border border-current cursor-pointer hover:text-white" />
          <X size={14} className="cursor-pointer hover:text-down" onClick={onClose} />
        </div>
      </div>
      
      {/* Body */}
      <div className="flex-1 bg-black relative">
        <iframe 
          src={`https://dexscreener.com/base/${data.tokenAddress}?embed=1&theme=dark&trades=0&info=0`}
          className={cn("w-full h-full border-none", isDragging && "pointer-events-none")}
          title="dexscreener"
        />
      </div>

      {/* Footer */}
      <div className="h-6 bg-panel-bg border-t border-border flex items-center justify-between px-2 text-10 text-secondary">
        <div className="flex gap-4">
          <span>PRICE: <span className="text-white">$1.234</span></span>
          <span>24H: <span className="text-up">+5.67%</span></span>
          <span>VOL: <span className="text-white">$12.4M</span></span>
          <span>LIQ: <span className="text-white">$5.2M</span></span>
        </div>
        <a 
          href={`https://dexscreener.com/base/${data.tokenAddress}`} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-1 hover:text-brand"
        >
          OPEN IN DEXSCREENER <ExternalLink size={10} />
        </a>
      </div>
    </div>
  );
}
