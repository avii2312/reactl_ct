// =====================================================
// All visual SVG diagram components for the lectures
// =====================================================

import { useState, useEffect } from 'react';

/* ---- 1. React Architecture Diagram ---- */
export function ArchitectureDiagram() {
  return (
    <svg viewBox="0 0 520 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 520 }}>
      {/* Background layers */}
      <rect x="10" y="10" width="500" height="280" rx="12" fill="#f8f7f4" stroke="#e8e4dc" />

      {/* Browser Layer */}
      <rect x="30" y="30" width="460" height="50" rx="8" fill="#fff" stroke="#e84545" strokeWidth="1.5" />
      <text x="260" y="60" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="#e84545" fontWeight="700">Browser (DOM)</text>

      {/* Arrow down */}
      <line x1="260" y1="84" x2="260" y2="110" stroke="#d4cfc5" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="255,108 265,108 260,116" fill="#d4cfc5" />

      {/* React Layer */}
      <rect x="30" y="120" width="460" height="50" rx="8" fill="#fff" stroke="#0ea5e9" strokeWidth="1.5" />
      <text x="260" y="148" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="#0ea5e9" fontWeight="700">React (Virtual DOM)</text>

      {/* Arrow down */}
      <line x1="260" y1="174" x2="260" y2="200" stroke="#d4cfc5" strokeWidth="2" strokeDasharray="4 3" />
      <polygon points="255,198 265,198 260,206" fill="#d4cfc5" />

      {/* Components Layer */}
      <rect x="30" y="210" width="100" height="55" rx="8" fill="#fff" stroke="#10b981" strokeWidth="1.5" />
      <text x="80" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#10b981">App</text>
      <text x="80" y="254" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Component</text>

      <rect x="150" y="210" width="100" height="55" rx="8" fill="#fff" stroke="#10b981" strokeWidth="1.5" />
      <text x="200" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#10b981">Header</text>
      <text x="200" y="254" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Component</text>

      <rect x="270" y="210" width="100" height="55" rx="8" fill="#fff" stroke="#10b981" strokeWidth="1.5" />
      <text x="320" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#10b981">Main</text>
      <text x="320" y="254" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Component</text>

      <rect x="390" y="210" width="100" height="55" rx="8" fill="#fff" stroke="#10b981" strokeWidth="1.5" />
      <text x="440" y="238" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#10b981">Footer</text>
      <text x="440" y="254" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Component</text>

      {/* Bidirectional arrow annotation */}
      <text x="438" y="92" fontFamily="Manrope" fontSize="10" fill="#9e9c97">reconciliation</text>
      <path d="M420 82 Q410 97 420 112" stroke="#d4cfc5" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
    </svg>
  );
}

/* ---- 2. Virtual DOM Comparison ---- */
export function VirtualDOMDiagram() {
  const [step, setStep] = useState(0);

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox="0 0 540 200" fill="none" style={{ width: '100%', maxWidth: 540 }}>
        {/* Real DOM */}
        <rect x="10" y="10" width="240" height="180" rx="10" fill="#fff" stroke="#e8e4dc" />
        <text x="130" y="34" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860" textDecoration="underline">Real DOM</text>
        <rect x="80" y="46" width="100" height="28" rx="5" fill="#fee2e2" stroke="#fca5a5" />
        <text x="130" y="64" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#e84545">div.app</text>
        <line x1="130" y1="74" x2="130" y2="92" stroke="#d4cfc5" strokeWidth="1.5" />
        <rect x="50" y="92" width="70" height="26" rx="5" fill="#fee2e2" stroke="#fca5a5" />
        <text x="85" y="109" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#e84545">header</text>
        <rect x="135" y="92" width="70" height="26" rx="5" fill="#fee2e2" stroke="#fca5a5" />
        <text x="170" y="109" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#e84545">main</text>
        <line x1="85" y1="118" x2="85" y2="136" stroke="#d4cfc5" strokeWidth="1.5" />
        <rect x="30" y="136" width="55" height="24" rx="4" fill="#fee2e2" stroke="#fca5a5" />
        <text x="57" y="152" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#e84545">nav</text>
        <rect x="95" y="136" width="55" height="24" rx="4" fill="#fee2e2" stroke="#fca5a5" />
        <text x="122" y="152" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#e84545">h1</text>
        <text x="130" y="185" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Slow — full re-render</text>

        {/* VS */}
        <text x="270" y="105" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="13" fill="#d4cfc5" fontWeight="700">vs</text>

        {/* Virtual DOM */}
        <rect x="290" y="10" width="240" height="180" rx="10" fill="#fff" stroke="#e8e4dc" />
        <text x="410" y="34" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860" textDecoration="underline">Virtual DOM</text>
        <rect x="360" y="46" width="100" height="28" rx="5" fill="#dcfce7" stroke="#86efac" />
        <text x="410" y="64" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#10b981">div.app</text>
        <line x1="410" y1="74" x2="410" y2="92" stroke="#d4cfc5" strokeWidth="1.5" />
        <rect x="330" y="92" width="70" height="26" rx="5" fill="#dcfce7" stroke="#86efac" />
        <text x="365" y="109" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#10b981">header</text>
        <rect x="415" y="92" width="70" height="26" rx="5" fill={step >= 1 ? '#fef9c3' : '#dcfce7'} stroke={step >= 1 ? '#fde047' : '#86efac'} strokeWidth={step >= 1 ? 2 : 1} />
        <text x="450" y="109" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={step >= 1 ? '#ca8a04' : '#10b981'}>main</text>
        {step >= 1 && <text x="450" y="121" textAnchor="middle" fontFamily="Manrope" fontSize="8" fill="#ca8a04">changed!</text>}
        <text x="410" y="185" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Fast — only diff updated</text>
      </svg>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 8 }}>
        <button onClick={() => setStep(0)} style={{ padding: '5px 14px', borderRadius: 6, border: `1px solid ${step === 0 ? '#10b981' : '#e8e4dc'}`, background: step === 0 ? '#dcfce7' : '#fff', color: step === 0 ? '#10b981' : '#9e9c97', cursor: 'pointer', fontSize: 11, fontFamily: 'JetBrains Mono' }}>
          Before change
        </button>
        <button onClick={() => setStep(1)} style={{ padding: '5px 14px', borderRadius: 6, border: `1px solid ${step === 1 ? '#ca8a04' : '#e8e4dc'}`, background: step === 1 ? '#fef9c3' : '#fff', color: step === 1 ? '#ca8a04' : '#9e9c97', cursor: 'pointer', fontSize: 11, fontFamily: 'JetBrains Mono' }}>
          After state change
        </button>
      </div>
    </div>
  );
}

/* ---- 3. Component Tree ---- */
export function ComponentTreeDiagram({ accent = '#0ea5e9' }) {
  return (
    <svg viewBox="0 0 480 260" fill="none" style={{ width: '100%', maxWidth: 480 }}>
      {/* App */}
      <rect x="190" y="10" width="100" height="38" rx="8" fill={`${accent}18`} stroke={accent} strokeWidth="1.5" />
      <text x="240" y="33" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="12" fill={accent} fontWeight="700">App</text>

      {/* Lines to children */}
      <line x1="240" y1="48" x2="240" y2="68" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="240" y1="68" x2="100" y2="68" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="240" y1="68" x2="380" y2="68" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="100" y1="68" x2="100" y2="88" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="240" y1="68" x2="240" y2="88" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="380" y1="68" x2="380" y2="88" stroke="#d4cfc5" strokeWidth="1.5" />

      {/* Level 2 */}
      <rect x="50" y="88" width="100" height="36" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="100" y="110" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860">Header</text>

      <rect x="190" y="88" width="100" height="36" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="240" y="110" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860">Sidebar</text>

      <rect x="330" y="88" width="100" height="36" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="380" y="110" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860">Main</text>

      {/* Lines to level 3 */}
      <line x1="380" y1="124" x2="380" y2="148" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="380" y1="148" x2="300" y2="148" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="380" y1="148" x2="460" y2="148" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="300" y1="148" x2="300" y2="168" stroke="#d4cfc5" strokeWidth="1.5" />
      <line x1="460" y1="148" x2="460" y2="168" stroke="#d4cfc5" strokeWidth="1.5" />

      {/* Level 3 */}
      <rect x="250" y="168" width="100" height="34" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="300" y="189" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#9e9c97">ArticleList</text>

      <rect x="410" y="168" width="100" height="34" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="460" y="189" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#9e9c97">Comments</text>

      {/* Props arrows */}
      <path d="M240 48 L80 88" stroke={accent} strokeWidth="1" strokeDasharray="3 2" opacity="0.4" />

      {/* Props label */}
      <rect x="130" y="58" width="40" height="16" rx="3" fill={`${accent}18`} />
      <text x="150" y="69" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill={accent}>props</text>

      {/* Legend */}
      <circle cx="26" cy="228" r="4" fill={accent} />
      <text x="36" y="232" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Root component</text>
      <rect x="120" y="222" width="10" height="10" rx="2" fill="#fff" stroke="#e8e4dc" />
      <text x="136" y="232" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Child component</text>
      <line x1="230" y1="227" x2="260" y2="227" stroke="#d4cfc5" strokeWidth="1.5" strokeDasharray="3 2" />
      <text x="268" y="232" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Props flow</text>
    </svg>
  );
}

/* ---- 4. Props Flow Arrow Diagram ---- */
export function PropsFlowDiagram({ accent = '#0ea5e9' }) {
  return (
    <svg viewBox="0 0 400 200" fill="none" style={{ width: '100%', maxWidth: 400 }}>
      {/* Parent */}
      <rect x="130" y="10" width="140" height="56" rx="10" fill={`${accent}12`} stroke={accent} strokeWidth="1.5" />
      <text x="200" y="35" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={accent} fontWeight="700">Parent</text>
      <text x="200" y="52" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#9e9c97">const [name] = state</text>

      {/* Arrow */}
      <line x1="200" y1="66" x2="200" y2="112" stroke={accent} strokeWidth="2" />
      <polygon points="194,109 206,109 200,118" fill={accent} />

      {/* Props label on arrow */}
      <rect x="210" y="80" width="64" height="18" rx="4" fill={`${accent}12`} stroke={`${accent}40`} />
      <text x="242" y="93" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={accent}>name={'"Alice"'}</text>

      {/* Child */}
      <rect x="100" y="120" width="200" height="56" rx="10" fill="#fff" stroke="#e8e4dc" />
      <text x="200" y="144" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="#6b6860" fontWeight="700">Child</text>
      <text x="200" y="162" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#9e9c97">{'({ name }) => <h1>{name}</h1>'}</text>

      {/* One-way label */}
      <text x="10" y="95" fontFamily="Manrope" fontSize="10" fill="#d4cfc5" fontWeight="600">One-way</text>
      <text x="10" y="108" fontFamily="Manrope" fontSize="10" fill="#d4cfc5" fontWeight="600">data flow ↓</text>

      {/* No up arrow */}
      <line x1="340" y1="130" x2="340" y2="80" stroke="#fee2e2" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="350" y="110" fontFamily="Manrope" fontSize="9" fill="#fca5a5">read</text>
      <text x="350" y="120" fontFamily="Manrope" fontSize="9" fill="#fca5a5">only!</text>
      <text x="336" y="75" fontFamily="JetBrains Mono" fontSize="14" fill="#fca5a5">✕</text>
    </svg>
  );
}

/* ---- 5. Lifecycle Timeline ---- */
export function LifecycleDiagram({ accent = '#10b981' }) {
  const [active, setActive] = useState(null);
  const phases = [
    { label: 'Mount', color: '#0ea5e9', icon: '🌱', methods: ['constructor()', 'render()', 'componentDidMount()'] },
    { label: 'Update', color: '#f59e0b', icon: '🔄', methods: ['render()', 'componentDidUpdate()'] },
    { label: 'Unmount', color: '#ef4444', icon: '💀', methods: ['componentWillUnmount()'] },
  ];

  return (
    <div style={{ width: '100%' }}>
      <svg viewBox="0 0 540 80" fill="none" style={{ width: '100%', maxWidth: 540 }}>
        {/* Connector line */}
        <line x1="90" y1="40" x2="450" y2="40" stroke="#e8e4dc" strokeWidth="2" />

        {/* Phase circles */}
        {[90, 270, 450].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy="40" r="26" fill={`${phases[i].color}18`} stroke={phases[i].color} strokeWidth="1.5" style={{ cursor: 'pointer' }} onClick={() => setActive(active === i ? null : i)} />
            <text x={x} y="36" textAnchor="middle" fontSize="16">{phases[i].icon}</text>
            <text x={x} y="54" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={phases[i].color} fontWeight="700">{phases[i].label}</text>
          </g>
        ))}

        {/* Arrow */}
        <polygon points="448,35 456,40 448,45" fill="#e8e4dc" />
      </svg>

      {/* Detail popup */}
      {active !== null && (
        <div style={{ marginTop: 8, padding: '14px 18px', background: `${phases[active].color}08`, border: `1px solid ${phases[active].color}30`, borderRadius: 10 }}>
          <div style={{ fontSize: 12, fontFamily: 'JetBrains Mono', color: phases[active].color, fontWeight: 700, marginBottom: 8 }}>
            {phases[active].icon} {phases[active].label} Phase Methods
          </div>
          {phases[active].methods.map((m, mi) => (
            <div key={mi} style={{ fontSize: 12, fontFamily: 'JetBrains Mono', color: '#6b6860', marginBottom: 4 }}>
              → <span style={{ color: '#2a2825' }}>{m}</span>
            </div>
          ))}
        </div>
      )}
      <p style={{ fontSize: 11, color: '#9e9c97', textAlign: 'center', marginTop: 8, fontFamily: 'JetBrains Mono' }}>
        Click a phase to see its methods
      </p>
    </div>
  );
}

/* ---- 6. useEffect Dependency Array ---- */
export function UseEffectDiagram({ accent = '#8b5cf6' }) {
  return (
    <svg viewBox="0 0 520 180" fill="none" style={{ width: '100%', maxWidth: 520 }}>
      {/* No deps */}
      <rect x="10" y="10" width="150" height="160" rx="10" fill="#fff" stroke="#e8e4dc" />
      <text x="85" y="32" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#9e9c97">No array</text>
      <rect x="20" y="42" width="130" height="24" rx="5" fill="#f8f7f4" />
      <text x="85" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#6b6860">useEffect(() ={">"} {'{...}'})</text>
      <text x="85" y="90" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#ef4444" fontWeight="600">Runs after</text>
      <text x="85" y="106" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#ef4444" fontWeight="600">every render</text>
      <text x="85" y="140" fontSize="22" textAnchor="middle">🔁</text>

      {/* Empty array */}
      <rect x="185" y="10" width="150" height="160" rx="10" fill="#fff" stroke="#e8e4dc" />
      <text x="260" y="32" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#9e9c97">Empty array []</text>
      <rect x="195" y="42" width="130" height="24" rx="5" fill="#f8f7f4" />
      <text x="260" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#6b6860">useEffect(() ={">"} {'{...}'}, [])</text>
      <text x="260" y="90" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#10b981" fontWeight="600">Runs once</text>
      <text x="260" y="106" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#10b981" fontWeight="600">on mount only</text>
      <text x="260" y="140" fontSize="22" textAnchor="middle">1️⃣</text>

      {/* With deps */}
      <rect x="360" y="10" width="150" height="160" rx="10" fill="#fff" stroke="#e8e4dc" />
      <text x="435" y="32" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#9e9c97">[dep] array</text>
      <rect x="370" y="42" width="130" height="24" rx="5" fill="#f8f7f4" />
      <text x="435" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#6b6860">useEffect(() ={">"} {'{...}'}, [x])</text>
      <text x="435" y="90" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#0ea5e9" fontWeight="600">Runs when</text>
      <text x="435" y="106" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#0ea5e9" fontWeight="600">x changes</text>
      <text x="435" y="140" fontSize="22" textAnchor="middle">🔄</text>
    </svg>
  );
}

/* ---- 7. useState State Machine ---- */
export function UseStateDiagram({ accent = '#8b5cf6' }) {
  return (
    <svg viewBox="0 0 420 160" fill="none" style={{ width: '100%', maxWidth: 420 }}>
      {/* State box */}
      <rect x="150" y="20" width="120" height="48" rx="10" fill={`${accent}15`} stroke={accent} strokeWidth="1.5" />
      <text x="210" y="42" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill={accent}>state value</text>
      <text x="210" y="58" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="12" fill={accent} fontWeight="700">count = 0</text>

      {/* setState arrow */}
      <path d="M 210 68 Q 210 90 130 105 Q 50 120 60 80 Q 70 40 150 44" stroke={accent} strokeWidth="1.5" fill="none" strokeDasharray="5 3" />
      <polygon points="148,38 152,49 143,47" fill={accent} />
      <rect x="20" y="80" width="100" height="24" rx="5" fill={`${accent}10`} />
      <text x="70" y="96" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={accent}>setState(count+1)</text>

      {/* Render arrow */}
      <path d="M 270 44 Q 360 20 360 80 Q 360 130 280 120 Q 230 112 225 68" stroke="#10b981" strokeWidth="1.5" fill="none" strokeDasharray="5 3" />
      <polygon points="218,68 227,65 225,75" fill="#10b981" />
      <rect x="310" y="55" width="90" height="24" rx="5" fill="#dcfce7" />
      <text x="355" y="71" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="#10b981">re-render UI</text>

      {/* Labels */}
      <text x="210" y="145" textAnchor="middle" fontFamily="Manrope" fontSize="11" fill="#9e9c97">State update triggers automatic re-render</text>
    </svg>
  );
}

/* ---- 8. useContext Diagram ---- */
export function UseContextDiagram({ accent = '#8b5cf6' }) {
  return (
    <svg viewBox="0 0 480 240" fill="none" style={{ width: '100%', maxWidth: 480 }}>
      {/* Context bubble */}
      <ellipse cx="240" cy="120" rx="200" ry="100" fill={`${accent}06`} stroke={`${accent}20`} strokeDasharray="6 4" />
      <text x="240" y="16" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={`${accent}80`}>ThemeContext.Provider</text>

      {/* App */}
      <rect x="190" y="22" width="100" height="34" rx="8" fill={`${accent}18`} stroke={accent} strokeWidth="1.5" />
      <text x="240" y="43" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill={accent} fontWeight="700">App</text>

      {/* Children that consume */}
      <line x1="240" y1="56" x2="240" y2="76" stroke="#e8e4dc" strokeWidth="1.5" />
      <line x1="240" y1="76" x2="120" y2="76" stroke="#e8e4dc" strokeWidth="1.5" />
      <line x1="240" y1="76" x2="360" y2="76" stroke="#e8e4dc" strokeWidth="1.5" />
      <line x1="120" y1="76" x2="120" y2="96" stroke="#e8e4dc" strokeWidth="1.5" />
      <line x1="360" y1="76" x2="360" y2="96" stroke="#e8e4dc" strokeWidth="1.5" />

      <rect x="70" y="96" width="100" height="34" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="120" y="117" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#6b6860">Navbar</text>

      <rect x="310" y="96" width="100" height="34" rx="8" fill="#fff" stroke="#e8e4dc" />
      <text x="360" y="117" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="#6b6860">Page</text>

      {/* Deep child consuming context */}
      <line x1="120" y1="130" x2="120" y2="155" stroke="#e8e4dc" strokeWidth="1.5" />
      <rect x="70" y="155" width="100" height="34" rx="8" fill={`${accent}12`} stroke={accent} strokeWidth="1" />
      <text x="120" y="173" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={accent}>ThemeButton</text>
      <text x="120" y="184" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill={accent}>useContext ✓</text>

      <line x1="360" y1="130" x2="360" y2="155" stroke="#e8e4dc" strokeWidth="1.5" />
      <rect x="310" y="155" width="100" height="34" rx="8" fill={`${accent}12`} stroke={accent} strokeWidth="1" />
      <text x="360" y="173" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill={accent}>UserProfile</text>
      <text x="360" y="184" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="7" fill={accent}>useContext ✓</text>

      {/* Context arrows (skip props drilling) */}
      <path d="M230 56 Q 150 56 120 156" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" fill="none" />
      <path d="M250 56 Q 330 56 360 156" stroke={accent} strokeWidth="1.5" strokeDasharray="4 3" opacity="0.6" fill="none" />

      <text x="240" y="228" textAnchor="middle" fontFamily="Manrope" fontSize="10" fill="#9e9c97">Context skips props drilling — any deep child can read it</text>
    </svg>
  );
}

/* ---- 9. JSX to JS transformation ---- */
export function JSXTransformDiagram() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 16, alignItems: 'center' }}>
      <div style={{ background: '#1a1917', borderRadius: 10, padding: '16px 18px', fontFamily: 'JetBrains Mono', fontSize: 12, lineHeight: 1.7 }}>
        <div style={{ color: '#546e7a', fontSize: 10, marginBottom: 8 }}>// JSX (what you write)</div>
        <div><span style={{ color: '#f07178' }}>{'<'}</span><span style={{ color: '#c792ea' }}>Hello</span></div>
        <div style={{ paddingLeft: 12 }}><span style={{ color: '#ffcb6b' }}>name</span><span style={{ color: '#cdd3de' }}>{"="}</span><span style={{ color: '#a8d8a8' }}>"World"</span></div>
        <div><span style={{ color: '#f07178' }}>{'/'}</span><span style={{ color: '#f07178' }}>{'>'}</span></div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ fontSize: 20, color: '#e84545' }}>↓</div>
        <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono', color: '#9e9c97', textAlign: 'center' }}>Babel<br/>compiles</div>
      </div>

      <div style={{ background: '#1a1917', borderRadius: 10, padding: '16px 18px', fontFamily: 'JetBrains Mono', fontSize: 12, lineHeight: 1.7 }}>
        <div style={{ color: '#546e7a', fontSize: 10, marginBottom: 8 }}>// JavaScript (compiled)</div>
        <span style={{ color: '#82aaff' }}>React</span><span style={{ color: '#cdd3de' }}>.</span><span style={{ color: '#82aaff' }}>createElement</span>
        <div style={{ paddingLeft: 12 }}><span style={{ color: '#cdd3de' }}>(</span><span style={{ color: '#c792ea' }}>Hello</span><span style={{ color: '#cdd3de' }}>,</span></div>
        <div style={{ paddingLeft: 24 }}><span style={{ color: '#cdd3de' }}>{'{ '}</span><span style={{ color: '#ffcb6b' }}>name</span><span style={{ color: '#cdd3de' }}>: </span><span style={{ color: '#a8d8a8' }}>"World"</span><span style={{ color: '#cdd3de' }}>{' }'}</span></div>
        <div style={{ paddingLeft: 12 }}><span style={{ color: '#cdd3de' }}>)</span></div>
      </div>
    </div>
  );
}

/* ---- 10. Functional vs Class visual comparison ---- */
export function FuncVsClassDiagram() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
      {/* Functional */}
      <div style={{ background: '#dcfce7', border: '1px solid #86efac', borderRadius: 12, padding: '20px' }}>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#15803d', fontWeight: 700, marginBottom: 12 }}>
          ⚡ Functional Component
        </div>
        {['Simple function', 'Hooks for state', 'Less boilerplate', 'Modern approach', 'Easy to test'].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 7, fontSize: 12, color: '#166534' }}>
            <span style={{ color: '#22c55e' }}>✓</span> {item}
          </div>
        ))}
      </div>

      {/* Class */}
      <div style={{ background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, padding: '20px' }}>
        <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#92400e', fontWeight: 700, marginBottom: 12 }}>
          🏛️ Class Component
        </div>
        {['ES6 class syntax', 'this.state / this.setState', 'Lifecycle methods', 'Legacy / older code', 'More verbose'].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 7, fontSize: 12, color: '#78350f' }}>
            <span style={{ color: '#f59e0b' }}>•</span> {item}
          </div>
        ))}
      </div>
    </div>
  );
}
