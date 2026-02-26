import CodeBlock from '../components/CodeBlock';
import { LifecycleDiagram } from '../components/diagrams/Diagrams';
import { LifecycleDemo, TimerDemo } from '../components/demos/Demos';

const accent = '#10b981';

export const lecture3 = {
  id: 3,
  accent,
  icon: '🔄',
  title: 'Component Lifecycle',
  subtitle: 'Mounting, Updating & Unmounting',
  description: 'Every React component has a lifecycle — it is born, it changes, and it is removed. Learn every phase and when to run your code.',
  topics: ['Mounting', 'Updating', 'Unmounting', 'componentDidMount', 'componentDidUpdate', 'Cleanup'],
  duration: '50 min',
  slideCount: 10,
  slides: [
    // SLIDE 0: Hero
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>🔄 Lecture 3 of 4</div>
            <h1>Component<br /><em style={{ color: accent }}>Lifecycle</em></h1>
            <p className="slide-hero-desc">
              Components are born, live, update, and eventually die. React provides hooks into every stage so you can fetch data, set up subscriptions, and clean up resources at exactly the right moment.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['50 min', '10 slides', 'Core Concept'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'Mounting', desc: 'Component is added to the DOM', delay: '0.1s' },
                { title: 'Updating', desc: 'Props or state change', delay: '0.2s' },
                { title: 'Unmounting', desc: 'Component removed from DOM', delay: '0.3s' },
                { title: 'Cleanup', desc: 'Clearing timers, listeners', delay: '0.4s' },
                { title: 'useEffect', desc: 'Hooks into all three phases', delay: '0.5s' },
              ].map((b, i) => (
                <div className="bullet-item" key={i} style={{ animationDelay: b.delay }}>
                  <div className="bullet-dot" style={{ background: accent }} />
                  <div><strong>{b.title}</strong><span>{b.desc}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 1: Overview — The Three Phases
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Overview</div>
          <h2>Three phases of<br /><em style={{ fontStyle: 'italic', color: accent }}>every component</em></h2>
          <p className="subtitle">Every React component goes through three lifecycle phases. Understanding them lets you run code at exactly the right moment.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
            {[
              {
                phase: 'Mount', icon: '🌱', color: '#0ea5e9', num: '1',
                title: 'Mounting',
                desc: 'The component is created and inserted into the DOM for the first time.',
                when: 'When a page first loads, or a conditional renders it',
                use: 'Fetch initial data, set up subscriptions, manipulate DOM',
              },
              {
                phase: 'Update', icon: '🔄', color: '#f59e0b', num: '2',
                title: 'Updating',
                desc: 'The component re-renders because its state or props changed.',
                when: 'setState() is called, or parent passes new props',
                use: 'Respond to data changes, sync with external systems',
              },
              {
                phase: 'Unmount', icon: '💀', color: '#ef4444', num: '3',
                title: 'Unmounting',
                desc: 'The component is removed from the DOM (destroyed).',
                when: 'Conditional renders it as false, or navigation away',
                use: 'Cancel API calls, clear timers, remove event listeners',
              },
            ].map((p, i) => (
              <div key={i} style={{ background: '#fff', border: '1px solid #e8e4dc', borderRadius: 14, padding: '24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: `${p.color}15`, border: `1.5px solid ${p.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{p.icon}</div>
                  <div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: p.color, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Phase {p.num}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, fontFamily: 'Playfair Display, serif' }}>{p.title}</div>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: '#6b6860', lineHeight: 1.6 }}>{p.desc}</p>
                <div style={{ background: '#f8f7f4', borderRadius: 8, padding: '10px 12px', fontSize: 11 }}>
                  <span style={{ fontFamily: 'JetBrains Mono', color: '#9e9c97', display: 'block', marginBottom: 3 }}>WHEN:</span>
                  <span style={{ color: '#6b6860' }}>{p.when}</span>
                </div>
                <div style={{ background: `${p.color}08`, borderRadius: 8, padding: '10px 12px', fontSize: 11 }}>
                  <span style={{ fontFamily: 'JetBrains Mono', color: p.color, display: 'block', marginBottom: 3 }}>USEFUL FOR:</span>
                  <span style={{ color: '#6b6860' }}>{p.use}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: '16px 24px', background: `${accent}06`, border: `1px solid ${accent}25`, borderRadius: 10, textAlign: 'center' }}>
            <p style={{ fontSize: 14, color: '#6b6860' }}>
              💡 In functional components, <code style={{ fontFamily: 'JetBrains Mono', fontSize: 13, color: accent }}>useEffect</code> handles all three phases through its <strong>dependency array</strong> and <strong>cleanup function</strong>.
            </p>
          </div>
        </div>
      ),
    },

    // SLIDE 2: Class Lifecycle Methods (visual)
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Class Lifecycle Methods</div>
          <h2>Lifecycle methods in<br /><em style={{ fontStyle: 'italic', color: accent }}>class components</em></h2>
          <p className="subtitle">Class components have specific methods that React calls automatically at each lifecycle phase. Click the phases in the diagram.</p>
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div>
              <LifecycleDiagram accent={accent} />
              <CodeBlock title="Class Lifecycle Template" code={`class MyComponent extends Component {
  // ── MOUNTING ─────────────────
  constructor(props) {
    super(props);
    this.state = { data: null };
    // Initialize state, bind handlers
  }

  componentDidMount() {
    // DOM is ready. Fetch data here!
    fetch('/api/data')
      .then(res => res.json())
      .then(data => this.setState({ data }));
  }

  // ── UPDATING ─────────────────
  componentDidUpdate(prevProps, prevState) {
    // Runs after every re-render
    if (prevProps.userId !== this.props.userId) {
      // Re-fetch when userId prop changes
      this.fetchUser(this.props.userId);
    }
  }

  // ── UNMOUNTING ───────────────
  componentWillUnmount() {
    // CLEANUP: clear timers, cancel fetches
    clearInterval(this.timerId);
    this.abortController.abort();
  }

  render() {
    return <div>{this.state.data}</div>;
  }
}`} maxHeight={260} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { method: 'constructor(props)', phase: 'Mount', color: '#0ea5e9', icon: '🏗️', desc: 'First to run. Call super(props). Initialize this.state. Never fetch data here.' },
                { method: 'componentDidMount()', phase: 'Mount', color: '#0ea5e9', icon: '🌱', desc: 'Component is in the DOM. Perfect for API calls, subscriptions, and DOM measurements.' },
                { method: 'render()', phase: 'All', color: '#10b981', icon: '🖼️', desc: 'Only required method. Returns JSX. Must be a pure function — no side effects!' },
                { method: 'componentDidUpdate(prev)', phase: 'Update', color: '#f59e0b', icon: '🔄', desc: 'Runs after every update. Compare prevProps/prevState to avoid infinite loops.' },
                { method: 'componentWillUnmount()', phase: 'Unmount', color: '#ef4444', icon: '🧹', desc: 'Last chance to clean up. Clear timers, cancel subscriptions, remove listeners.' },
              ].map((m, i) => (
                <div key={i} style={{ padding: '14px 16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <span>{m.icon}</span>
                    <code style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: m.color, fontWeight: 700 }}>{m.method}</code>
                    <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono', fontSize: 9, padding: '2px 7px', borderRadius: 4, background: `${m.color}12`, color: m.color }}>{m.phase}</span>
                  </div>
                  <p style={{ fontSize: 12, color: '#6b6860', lineHeight: 1.5 }}>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 3: Mounting Phase Deep Dive
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Phase 1 — Mounting</div>
          <h2><em style={{ fontStyle: 'italic', color: accent }}>Birth</em> — when a component<br />enters the DOM</h2>
          <p className="subtitle">Mounting happens when a component is added to the page for the first time. This is where you initialize state and fetch data.</p>
          <div className="two-col">
            <CodeBlock title="Mounting Example — Data Fetch" code={`import { useState, useEffect } from 'react';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  // This runs ONCE after first render (mount)
  useEffect(() => {
    fetch('https://api.example.com/students')
      .then(res => {
        if (!res.ok) throw new Error('Failed');
        return res.json();
      })
      .then(data => {
        setStudents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []); // ← empty array = mount only

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;

  return (
    <ul>
      {students.map(s => (
        <li key={s.id}>{s.name}</li>
      ))}
    </ul>
  );
}`} maxHeight={300} />
            <div>
              <div style={{ padding: '20px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#15803d', fontWeight: 700, marginBottom: 12, textTransform: 'uppercase' }}>Mounting Order</div>
                {[
                  { step: '1', label: 'Function called', desc: 'Component function runs, initial state set' },
                  { step: '2', label: 'JSX returned', desc: 'render() / return() produces virtual DOM' },
                  { step: '3', label: 'DOM updated', desc: 'React commits changes to real browser DOM' },
                  { step: '4', label: 'useEffect fires', desc: 'Your effect code runs — DOM is ready' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#10b981', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0, fontFamily: 'JetBrains Mono' }}>{s.step}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{s.label}</div>
                      <div style={{ fontSize: 11, color: '#6b6860' }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="callout info">
                <span>💡</span>
                <span><code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>useEffect(() =&gt; {'{ }'}, [])</code> — the empty <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>[]</code> dependency array is what makes this run <strong>only on mount</strong>, like <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>componentDidMount</code>.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 4: Updating Phase
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Phase 2 — Updating</div>
          <h2><em style={{ fontStyle: 'italic', color: accent }}>Re-renders</em> — responding<br />to change</h2>
          <p className="subtitle">A component updates whenever its state or props change. React re-runs the function and recalculates the virtual DOM diff.</p>
          <div className="two-col">
            <CodeBlock title="Updating — Reacting to Prop Changes" code={`function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  // Runs when userId prop changes
  useEffect(() => {
    setUser(null); // clear old user
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]); // ← runs when userId changes

  if (!user) return <p>Loading...</p>;
  return <h2>{user.name}</h2>;
}

// ── What triggers re-renders? ──────────
// 1. setState / useState setter
const [count, setCount] = useState(0);
setCount(5); // triggers re-render

// 2. New props from parent
<UserProfile userId={selectedId} />
// When selectedId changes → re-render

// 3. Context value change
const theme = useContext(ThemeContext);
// ThemeContext changes → re-render

// ── Prevent unnecessary re-renders ────
import { memo } from 'react';
const MemoCard = memo(function Card({ name }) {
  return <div>{name}</div>;
});
// Re-renders only if 'name' prop changes`} maxHeight={280} />
            <div>
              <div style={{ background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12, padding: 20, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12 }}>Update Cycle</div>
                <div style={{ position: 'relative' }}>
                  {['State / Props change', 'Component re-renders', 'Virtual DOM diff', 'Real DOM patched', 'useEffect(deps) fires'].map((step, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: i % 2 === 0 ? '#f8f7f4' : '#fff', borderRadius: 6, marginBottom: 4 }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#f59e0b', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, fontFamily: 'JetBrains Mono', flexShrink: 0 }}>{i + 1}</div>
                      <span style={{ fontSize: 12, color: '#2a2825' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="callout warning">
                <span>⚠️</span>
                <span>Never call <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>setState</code> directly inside a <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>useEffect</code> that has no condition — it creates an infinite loop!</span>
              </div>
              <div style={{ marginTop: 12, padding: '12px 16px', background: '#1a1917', borderRadius: 10, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#ef4444' }}>
                {`// ❌ INFINITE LOOP`}<br />
                <span style={{ color: '#c792ea' }}>useEffect</span><span style={{ color: '#cdd3de' }}>({'() => setCount(count + 1)'})</span><br />
                <span style={{ color: '#546e7a' }}>// no deps → runs after every render</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 5: Unmounting & Cleanup
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Phase 3 — Unmounting</div>
          <h2><em style={{ fontStyle: 'italic', color: accent }}>Cleanup</em> — preventing<br />memory leaks</h2>
          <p className="subtitle">When a component unmounts, you MUST clean up side effects — otherwise timers keep running and you get memory leaks and React warnings.</p>
          <div className="two-col">
            <CodeBlock title="Cleanup — The Return Function" code={`function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // ── SETUP: runs on mount ──
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // ── CLEANUP: return a function ──
    // React calls this when component unmounts
    // Also called before re-running the effect
    return () => {
      clearInterval(timerId); // 🧹 clean up!
    };
  }, []); // empty array = mount/unmount only

  return <p>{time.toLocaleTimeString()}</p>;
}

// ── Event listener cleanup ────────────
function WindowSize() {
  const [size, setSize] = useState(window.innerWidth);

  useEffect(() => {
    const handler = () => setSize(window.innerWidth);

    // Setup
    window.addEventListener('resize', handler);

    // Cleanup — remove the same listener
    return () => {
      window.removeEventListener('resize', handler);
    };
  }, []);

  return <p>Width: {size}px</p>;
}`} maxHeight={300} />
            <div>
              <div style={{ padding: '20px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', marginBottom: 10 }}>Things that NEED cleanup</div>
                {[
                  { icon: '⏱️', item: 'setInterval / setTimeout', reason: 'Keeps running after unmount' },
                  { icon: '📡', item: 'Event listeners', reason: 'Piles up with each mount' },
                  { icon: '🌐', item: 'API / fetch requests', reason: 'setState on unmounted component' },
                  { icon: '📬', item: 'WebSocket connections', reason: 'Connection stays open' },
                  { icon: '📦', item: 'External subscriptions', reason: 'Memory leak in libraries' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 7, fontSize: 12 }}>
                    <span>{item.icon}</span>
                    <span style={{ fontWeight: 600, color: '#2a2825' }}>{item.item}</span>
                    <span style={{ color: '#9e9c97', marginLeft: 'auto', fontSize: 11 }}>{item.reason}</span>
                  </div>
                ))}
              </div>
              <div className="callout success">
                <span>✅</span>
                <span>The <strong>return function</strong> from <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>useEffect</code> is your cleanup. React calls it automatically when the component unmounts or before the effect re-runs.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 6: useEffect as unified lifecycle
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useEffect Deep Dive</div>
          <h2>useEffect replaces<br /><em style={{ fontStyle: 'italic', color: accent }}>all lifecycle methods</em></h2>
          <p className="subtitle">useEffect is the functional component's answer to all three lifecycle methods. The dependency array controls which phase it responds to.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 24 }}>
            {[
              { title: 'componentDidMount', color: '#0ea5e9', syntax: 'useEffect(() => {\n  // runs once\n}, []);', desc: 'Empty [] = mount only' },
              { title: 'componentDidUpdate', color: '#f59e0b', syntax: 'useEffect(() => {\n  // runs on change\n}, [dep]);', desc: '[dep] = when dep changes' },
              { title: 'componentWillUnmount', color: '#ef4444', syntax: 'useEffect(() => {\n  return () => {\n    // cleanup\n  };\n}, []);', desc: 'Return fn = cleanup' },
            ].map((item, i) => (
              <div key={i} style={{ background: '#fff', border: `1px solid ${item.color}30`, borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ padding: '10px 14px', background: `${item.color}10`, borderBottom: `1px solid ${item.color}20` }}>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: item.color, fontWeight: 700, textTransform: 'uppercase', marginBottom: 2 }}>replaces</div>
                  <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#2a2825' }}>{item.title}</div>
                </div>
                <div style={{ background: '#1a1917', padding: '12px 14px', fontFamily: 'JetBrains Mono', fontSize: 11, color: '#cdd3de', lineHeight: 1.7, whiteSpace: 'pre' }}>
                  {item.syntax}
                </div>
                <div style={{ padding: '8px 14px', fontSize: 11, color: '#6b6860' }}>{item.desc}</div>
              </div>
            ))}
          </div>
          <CodeBlock title="Full useEffect Reference" code={`// 1. Runs after EVERY render (no dependency array)
useEffect(() => { document.title = \`Count: \${count}\`; });

// 2. Runs ONCE on mount (empty array)
useEffect(() => { fetchData(); }, []);

// 3. Runs when 'userId' changes
useEffect(() => { fetchUser(userId); }, [userId]);

// 4. Runs on mount + cleanup on unmount
useEffect(() => {
  const sub = subscribe(channel);
  return () => sub.unsubscribe();   // cleanup!
}, []);

// 5. Multiple effects — separate concerns!
useEffect(() => { fetchUser(userId); },  [userId]);   // effect 1
useEffect(() => { updateTitle(title); }, [title]);    // effect 2`} />
        </div>
      ),
    },

    // SLIDE 7: Live Demo
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Live Demos</div>
          <h2>Lifecycle in<br /><em style={{ fontStyle: 'italic', color: accent }}>action</em></h2>
          <p className="subtitle">Both demos use useEffect — one to watch mount/unmount, the other to manage a timer interval with cleanup.</p>
          <div className="two-col">
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#9e9c97', textTransform: 'uppercase', marginBottom: 10 }}>Mount / Unmount Logger</div>
              <LifecycleDemo />
              <CodeBlock title="Mount/Unmount Code" code={`function Child() {
  useEffect(() => {
    console.log('✅ Mounted!');
    return () => {
      console.log('❌ Unmounted + cleanup');
    };
  }, []);  // ← once: mount + unmount
  return <div>I am visible</div>;
}`} maxHeight={120} />
            </div>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#9e9c97', textTransform: 'uppercase', marginBottom: 10 }}>Timer with Cleanup</div>
              <TimerDemo />
              <CodeBlock title="Timer Cleanup Code" code={`useEffect(() => {
  if (!running) return; // guard

  // Setup: start interval
  const id = setInterval(() => {
    setSeconds(s => s + 1);
  }, 1000);

  // Cleanup: clear interval
  // Called when: component unmounts
  //   OR when 'running' changes
  return () => clearInterval(id);

}, [running]); // re-runs when running changes`} maxHeight={140} />
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 8: Functional vs Class Lifecycle Mapping
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Reference</div>
          <h2>Class methods ↔<br /><em style={{ fontStyle: 'italic', color: accent }}>useEffect equivalents</em></h2>
          <p className="subtitle">A complete mapping of class lifecycle methods to their functional component equivalents using useEffect.</p>
          <table className="compare-table" style={{ marginBottom: 24 }}>
            <thead>
              <tr>
                <th>Class Method</th>
                <th>Phase</th>
                <th>useEffect Equivalent</th>
                <th>When it runs</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['componentDidMount()', '🌱 Mount', 'useEffect(() => { }, [])', 'Once after first render'],
                ['componentDidUpdate(prev)', '🔄 Update', 'useEffect(() => { }, [dep])', 'When dep value changes'],
                ['componentWillUnmount()', '💀 Unmount', 'return () => cleanup', 'Before unmount or re-run'],
                ['componentDidMount + DidUpdate', '🌱+🔄', 'useEffect(() => { })', 'After every render'],
                ['shouldComponentUpdate()', '🔄 Perf', 'React.memo( component )', 'Skips unnecessary renders'],
                ['getDerivedStateFromError()', '💥 Error', 'ErrorBoundary (class only)', 'When child throws error'],
              ].map(([m, p, eq, w], i) => (
                <tr key={i}>
                  <td><code style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#0ea5e9' }}>{m}</code></td>
                  <td style={{ fontSize: 12 }}>{p}</td>
                  <td><code style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#10b981' }}>{eq}</code></td>
                  <td style={{ fontSize: 12, color: '#6b6860' }}>{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="callout tip">
            <span>💡</span>
            <span>The functional approach with <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>useEffect</code> is cleaner because you organize code by <strong>concern</strong> (what it does) rather than by <strong>timing</strong> (when it runs). Each effect handles one thing.</span>
          </div>
        </div>
      ),
    },

    // SLIDE 9: Summary
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Summary</div>
          <h2>Lifecycle<br /><em style={{ fontStyle: 'italic', color: accent }}>mastered</em></h2>
          <p className="subtitle">You now understand the three phases every React component goes through and how to execute code at exactly the right time.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
            {[
              { n: '01', title: 'Mount', desc: 'Born. DOM is ready. Fetch data in useEffect(fn, []).', color: '#0ea5e9', icon: '🌱' },
              { n: '02', title: 'Update', desc: 'State/props change triggers re-render + useEffect(fn, [dep]).', color: '#f59e0b', icon: '🔄' },
              { n: '03', title: 'Unmount', desc: 'Removed. Return cleanup fn from useEffect to prevent leaks.', color: '#ef4444', icon: '💀' },
              { n: '04', title: 'Cleanup Pattern', desc: 'Always clear timers, listeners, and subscriptions on unmount.', color: '#10b981', icon: '🧹' },
              { n: '05', title: 'Dependency Array', desc: '[] = mount. [dep] = on change. omit = every render.', color: '#8b5cf6', icon: '📋' },
              { n: '06', title: 'No Infinite Loops', desc: 'Never setState in useEffect without a condition or correct deps.', color: '#e84545', icon: '⚠️' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontSize: 18 }}>{s.icon}</span>
                  <span style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700 }}>{s.n}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '20px 24px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP — Lecture 4</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>React Hooks — useState, useEffect & useContext</div>
          </div>
        </div>
      ),
    },
  ],
};
