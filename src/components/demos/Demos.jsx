// Interactive live demos — actual working React components shown inside slides

import { useState, useEffect, useContext, createContext } from 'react';

const demoStyle = {
  wrapper: {
    background: '#fdfcf9',
    border: '1px solid #e8e4dc',
    borderRadius: 10,
    padding: '20px 24px',
  },
  label: {
    fontFamily: 'JetBrains Mono',
    fontSize: 10,
    color: '#9e9c97',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: 12,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
  },
  btn: (color = '#0ea5e9') => ({
    padding: '8px 18px',
    background: color,
    border: 'none',
    borderRadius: 8,
    color: '#fff',
    fontFamily: 'Manrope, sans-serif',
    fontWeight: 700,
    fontSize: 13,
    cursor: 'pointer',
    transition: 'opacity 0.15s',
  }),
  outlineBtn: {
    padding: '8px 18px',
    background: 'transparent',
    border: '1px solid #e8e4dc',
    borderRadius: 8,
    color: '#6b6860',
    fontFamily: 'Manrope, sans-serif',
    fontWeight: 600,
    fontSize: 13,
    cursor: 'pointer',
  },
  value: (color = '#8b5cf6') => ({
    fontFamily: 'JetBrains Mono',
    fontSize: 32,
    fontWeight: 700,
    color,
    margin: '8px 0',
  }),
};

/* ---- Demo 1: useState Counter ---- */
export function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — useState</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <button style={demoStyle.btn('#ef4444')} onClick={() => setCount(c => c - 1)}>−</button>
        <div style={{ textAlign: 'center' }}>
          <div style={demoStyle.value('#8b5cf6')}>{count}</div>
          <div style={{ fontSize: 11, color: '#9e9c97', fontFamily: 'JetBrains Mono' }}>count</div>
        </div>
        <button style={demoStyle.btn('#10b981')} onClick={() => setCount(c => c + 1)}>+</button>
        <button style={demoStyle.outlineBtn} onClick={() => setCount(0)}>Reset</button>
      </div>
      <div style={{ marginTop: 12, padding: '8px 12px', background: '#f8f7f4', borderRadius: 6, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#6b6860' }}>
        const [count, setCount] = useState(<span style={{ color: '#8b5cf6' }}>{count}</span>)
      </div>
    </div>
  );
}

/* ---- Demo 2: Controlled Form Input ---- */
export function ControlledInputDemo() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — Controlled Form</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 12 }}>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Your name..."
          style={{ padding: '9px 12px', border: '1px solid #e8e4dc', borderRadius: 8, fontFamily: 'Manrope', fontSize: 13, outline: 'none', background: '#fff' }}
        />
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Your email..."
          style={{ padding: '9px 12px', border: '1px solid #e8e4dc', borderRadius: 8, fontFamily: 'Manrope', fontSize: 13, outline: 'none', background: '#fff' }}
        />
      </div>
      <div style={{ padding: '10px 14px', background: '#f8f7f4', borderRadius: 8, fontSize: 12, fontFamily: 'JetBrains Mono', color: '#6b6860', lineHeight: 1.7 }}>
        name: <span style={{ color: '#e84545' }}>"{name || '...'}"</span><br />
        email: <span style={{ color: '#e84545' }}>"{email || '...'}"</span>
      </div>
    </div>
  );
}

/* ---- Demo 3: Props passing live ---- */
export function PropsDemo() {
  const [color, setColor] = useState('#0ea5e9');
  const [text, setText] = useState('Hello from Props!');

  function Badge({ label, bg }) {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 18px', background: bg, borderRadius: 99, color: '#fff', fontFamily: 'Manrope', fontWeight: 700, fontSize: 14, transition: 'all 0.2s' }}>
        ⚛️ {label}
      </div>
    );
  }

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — Props</div>
      <div style={{ marginBottom: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['#0ea5e9', '#e84545', '#10b981', '#8b5cf6', '#f59e0b'].map(c => (
          <button key={c} onClick={() => setColor(c)} style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: `3px solid ${color === c ? '#111' : 'transparent'}`, cursor: 'pointer' }} />
        ))}
      </div>
      <input value={text} onChange={e => setText(e.target.value)} style={{ width: '100%', padding: '8px 12px', border: '1px solid #e8e4dc', borderRadius: 8, fontFamily: 'Manrope', fontSize: 13, outline: 'none', marginBottom: 12 }} />
      <Badge label={text} bg={color} />
      <div style={{ marginTop: 12, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97' }}>
        {'<Badge label="'}<span style={{ color: '#e84545' }}>{text}</span>{'" bg="'}<span style={{ color: color }}>{color}</span>{'" />'}
      </div>
    </div>
  );
}

/* ---- Demo 4: useEffect timer ---- */
export function TimerDemo() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [mounts, setMounts] = useState(0);

  useEffect(() => {
    setMounts(m => m + 1);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id); // cleanup
  }, [running]);

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — useEffect</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 12 }}>
        <div style={{ textAlign: 'center' }}>
          <div style={demoStyle.value('#10b981')}>{seconds}s</div>
          <div style={{ fontSize: 11, color: '#9e9c97', fontFamily: 'JetBrains Mono' }}>elapsed</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button style={demoStyle.btn(running ? '#ef4444' : '#10b981')} onClick={() => setRunning(r => !r)}>
            {running ? '⏸ Pause' : '▶ Start'}
          </button>
          <button style={demoStyle.outlineBtn} onClick={() => { setSeconds(0); setRunning(false); }}>Reset</button>
        </div>
      </div>
      <div style={{ padding: '8px 12px', background: '#f8f7f4', borderRadius: 6, fontFamily: 'JetBrains Mono', fontSize: 10, color: '#6b6860' }}>
        <span style={{ color: '#8b5cf6' }}>useEffect</span>: cleanup fn called on pause/unmount<br />
        Timer <span style={{ color: running ? '#10b981' : '#ef4444' }}>{running ? 'running 🟢' : 'stopped 🔴'}</span>
      </div>
    </div>
  );
}

/* ---- Demo 5: Lifecycle visual ---- */
export function LifecycleDemo() {
  const [show, setShow] = useState(true);
  const [log, setLog] = useState(['App mounted']);

  function ChildComponent({ log, setLog }) {
    useEffect(() => {
      setLog(prev => [...prev, '✅ Child MOUNTED']);
      return () => setLog(prev => [...prev, '❌ Child UNMOUNTED (cleanup)']);
    }, []);

    useEffect(() => {
      // runs on every render after mount
    });

    return (
      <div style={{ padding: '10px 14px', background: '#dcfce7', border: '1px solid #86efac', borderRadius: 8, fontSize: 13, fontFamily: 'Manrope', color: '#166534', fontWeight: 600 }}>
        👶 Child Component is visible!
      </div>
    );
  }

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — Mount / Unmount</div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
        <button style={demoStyle.btn(show ? '#ef4444' : '#10b981')} onClick={() => setShow(s => !s)}>
          {show ? '💀 Unmount Child' : '🌱 Mount Child'}
        </button>
        <button style={demoStyle.outlineBtn} onClick={() => setLog(['App mounted'])}>Clear log</button>
      </div>
      {show && <ChildComponent log={log} setLog={setLog} />}
      <div style={{ marginTop: 12, maxHeight: 80, overflowY: 'auto', padding: '8px 12px', background: '#1a1917', borderRadius: 8 }}>
        {log.map((entry, i) => (
          <div key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: entry.includes('✅') ? '#86efac' : entry.includes('❌') ? '#fca5a5' : '#6b6860', lineHeight: 1.8 }}>
            {entry}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---- Demo 6: useContext theme demo ---- */
const ThemeContext = createContext('light');

export function ContextDemo() {
  const [theme, setTheme] = useState('light');

  function ThemedCard() {
    const t = useContext(ThemeContext);
    const isDark = t === 'dark';
    return (
      <div style={{ padding: '16px 20px', background: isDark ? '#1a1917' : '#ffffff', border: `1px solid ${isDark ? '#2a2825' : '#e8e4dc'}`, borderRadius: 10, color: isDark ? '#e8e8e8' : '#111', fontFamily: 'Manrope', transition: 'all 0.3s' }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>Themed Card</div>
        <div style={{ fontSize: 12, color: isDark ? '#9e9c97' : '#6b6860' }}>
          useContext says: theme = <code style={{ fontFamily: 'JetBrains Mono' }}>"{t}"</code>
        </div>
      </div>
    );
  }

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — useContext</div>
      <ThemeContext.Provider value={theme}>
        <ThemedCard />
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button style={demoStyle.btn(theme === 'light' ? '#f59e0b' : '#6b7280')} onClick={() => setTheme('light')}>
            ☀️ Light
          </button>
          <button style={demoStyle.btn(theme === 'dark' ? '#8b5cf6' : '#6b7280')} onClick={() => setTheme('dark')}>
            🌙 Dark
          </button>
        </div>
      </ThemeContext.Provider>
    </div>
  );
}

/* ---- Demo 7: useState with objects ---- */
export function ObjectStateDemo() {
  const [user, setUser] = useState({ name: 'Alice', age: 20, city: 'Mumbai' });

  return (
    <div style={demoStyle.wrapper}>
      <div style={demoStyle.label}>⚡ Live Demo — useState with objects</div>
      <div style={{ display: 'flex', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
        {[['Alice', 20, 'Mumbai'], ['Bob', 22, 'Delhi'], ['Carol', 19, 'Pune']].map(([name, age, city]) => (
          <button key={name} style={{ ...demoStyle.btn('#0ea5e9'), opacity: user.name === name ? 1 : 0.5, padding: '6px 14px', fontSize: 12 }}
            onClick={() => setUser({ name, age, city })}>
            {name}
          </button>
        ))}
      </div>
      <div style={{ padding: '12px 16px', background: '#f8f7f4', borderRadius: 10, fontFamily: 'JetBrains Mono', fontSize: 12, lineHeight: 1.9 }}>
        <span style={{ color: '#9e9c97' }}>{'{'}</span><br />
        &nbsp;&nbsp;<span style={{ color: '#ffcb6b' }}>name</span>: <span style={{ color: '#a8d8a8' }}>"{user.name}"</span>,<br />
        &nbsp;&nbsp;<span style={{ color: '#ffcb6b' }}>age</span>: <span style={{ color: '#f78c6c' }}>{user.age}</span>,<br />
        &nbsp;&nbsp;<span style={{ color: '#ffcb6b' }}>city</span>: <span style={{ color: '#a8d8a8' }}>"{user.city}"</span><br />
        <span style={{ color: '#9e9c97' }}>{'}'}</span>
      </div>
    </div>
  );
}
