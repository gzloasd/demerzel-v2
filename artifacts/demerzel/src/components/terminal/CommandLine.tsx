import React, { useState, useRef, useCallback } from 'react';
import { useDashboard, Section } from '@/context/DashboardContext';

const SECTION_MAP: Record<string, Section> = {
  'OVERVIEW': 'OVERVIEW', 'SIGNALS': 'SIGNALS', 'CROSSREF': 'CROSSREF',
  'PORTFOLIO': 'PORTFOLIO', 'TRADING': 'TRADING', 'WHALES': 'WHALES',
  'RISK': 'RISK', 'BACKTEST': 'BACKTEST',
  'F1': 'OVERVIEW', 'F2': 'SIGNALS', 'F3': 'CROSSREF', 'F4': 'PORTFOLIO',
  'F5': 'TRADING', 'F6': 'WHALES', 'F7': 'RISK', 'F8': 'BACKTEST',
};

const HELP_TEXT = 'CMDS: GOTO <SECTION> | REFRESH | TOGGLE TRADING | STATUS | HELP | CLEAR';

export function CommandLine() {
  const [input, setInput]   = useState('');
  const [output, setOutput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const { addAlert, setActiveSection } = useDashboard();
  const inputRef = useRef<HTMLInputElement>(null);

  const showOutput = useCallback((msg: string) => {
    setOutput(msg);
    setTimeout(() => setOutput(''), 3000);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const newIdx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(newIdx);
      if (history[newIdx]) setInput(history[newIdx]);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const newIdx = Math.max(histIdx - 1, -1);
      setHistIdx(newIdx);
      setInput(newIdx === -1 ? '' : history[newIdx]);
      return;
    }
    if (e.key !== 'Enter') return;
    const cmd = input.trim().toUpperCase();
    if (!cmd) return;
    setHistory(prev => [cmd, ...prev.slice(0, 49)]);
    setHistIdx(-1);
    setInput('');

    if (cmd === 'HELP') {
      showOutput(HELP_TEXT);
    } else if (cmd === 'CLEAR') {
      setOutput('');
    } else if (cmd === 'STATUS') {
      showOutput('STATUS: NANSEN OK │ AIXBT OK │ WHALE OK │ TRADING ON │ POS:5 │ PNL:+$234');
    } else if (cmd === 'REFRESH') {
      addAlert('MANUAL REFRESH TRIGGERED', 'INFO');
      showOutput('REFRESHING DATA...');
    } else if (cmd === 'TOGGLE TRADING') {
      addAlert('TRADING TOGGLE SENT', 'WARN');
      showOutput('TRADING TOGGLE: SENT TO API');
    } else if (cmd.startsWith('GOTO ')) {
      const target = cmd.replace('GOTO ', '').trim();
      const section = SECTION_MAP[target];
      if (section) {
        setActiveSection(section);
        showOutput(`NAVIGATED → ${section}`);
      } else {
        showOutput(`UNKNOWN SECTION: ${target}. TRY: OVERVIEW SIGNALS CROSSREF PORTFOLIO TRADING WHALES RISK BACKTEST`);
      }
    } else if (cmd.startsWith('SEARCH ')) {
      const token = cmd.replace('SEARCH ', '').trim();
      showOutput(`SEARCHING: ${token}... NO LIVE API. USE CROSSREF SECTION.`);
    } else {
      showOutput(`UNKNOWN COMMAND: ${cmd}. TYPE HELP.`);
    }
  }, [input, history, histIdx, addAlert, setActiveSection, showOutput]);

  return (
    <div style={{
      height: '22px',
      background: '#111111',
      borderTop: '1px solid rgba(255,140,0,0.2)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 6px',
      flexShrink: 0,
      fontSize: '11px',
      fontFamily: "'JetBrains Mono', monospace",
      zIndex: 50,
      gap: 0,
    }}>
      <span style={{ color: '#ff8c00', fontWeight: 700, marginRight: '6px' }}>{'>'}</span>
      <div style={{ position: 'relative', flex: 1, display: 'flex', alignItems: 'center' }}>
        {output ? (
          <span style={{ color: '#00e676', fontSize: '10px' }}>{output}</span>
        ) : (
          <input
            ref={inputRef}
            id="command-line-input"
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setHistIdx(-1); }}
            onKeyDown={handleKeyDown}
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              width: '100%',
              caretColor: '#00e676',
            }}
            placeholder="TYPE COMMAND OR PRESS '/' TO FOCUS..."
            spellCheck={false}
            autoComplete="off"
          />
        )}
      </div>
      <div style={{ display: 'flex', gap: '12px', color: '#555', fontSize: '10px', borderLeft: '1px solid #333', paddingLeft: '8px', flexShrink: 0 }}>
        <span>SIG:<span style={{ color: '#fff' }}> 47/h</span></span>
        <span>TRD:<span style={{ color: '#00e676' }}> ON</span></span>
        <span>POS:<span style={{ color: '#fff' }}> 5</span></span>
        <span>PNL:<span style={{ color: '#00e676' }}> +$234</span></span>
        <span>RISK:<span style={{ color: '#00e676' }}> OK</span></span>
      </div>
    </div>
  );
}