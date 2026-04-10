import { useEffect } from 'react';
import { useDashboard, SECTIONS } from '@/context/DashboardContext';

export function useKeyboardShortcuts() {
  const { setActiveSection, chartModals, closeChartModal, openChartModal, selectedToken, addAlert } = useDashboard();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
        }
        return;
      }

      // F1-F8 Navigation
      const fKeyMatch = e.key.match(/^F([1-8])$/);
      if (fKeyMatch) {
        e.preventDefault();
        const index = parseInt(fKeyMatch[1]) - 1;
        setActiveSection(SECTIONS[index]);
      }

      // / for command line
      if (e.key === '/') {
        e.preventDefault();
        document.getElementById('command-line-input')?.focus();
      }

      // C for chart modal
      if (e.key.toLowerCase() === 'c') {
        if (e.shiftKey) {
          // Close all
          chartModals.forEach(m => closeChartModal(m.id));
          addAlert("ALL CHARTS CLOSED", "INFO");
        } else if (selectedToken) {
          openChartModal(selectedToken.symbol, selectedToken.address);
        }
      }

      // R for refresh
      if (e.key.toLowerCase() === 'r') {
        addAlert("FORCE REFRESH TRIGGERED", "INFO");
        // Trigger a custom event that sections can listen to
        window.dispatchEvent(new Event('force-refresh'));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setActiveSection, chartModals, closeChartModal, openChartModal, selectedToken, addAlert]);
}
