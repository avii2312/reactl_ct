import CodeBlock from '../components/CodeBlock';
import { UseStateDiagram, UseEffectDiagram, UseContextDiagram } from '../components/diagrams/Diagrams';
import { CounterDemo, TimerDemo, ContextDemo, ObjectStateDemo } from '../components/demos/Demos';

const accent = '#8b5cf6';

export const lecture4 = {
  id: 4,
  accent,
  icon: '🪝',
  title: 'React Hooks',
  subtitle: 'useState, useEffect & useContext',
  description: 'Hooks let functional components do everything class components could — and more. Master the three core hooks used in every React app.',
  topics: ['What are Hooks?', 'useState', 'useEffect', 'useContext', 'Rules of Hooks'],
  duration: '60 min',
  slideCount: 11,
  slides: [
    // SLIDE 0: Hero
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>🪝 Lecture 4 of 4</div>
            <h1>React<br /><em style={{ color: accent }}>Hooks</em></h1>
            <p className="slide-hero-desc">
              Introduced in React 16.8 (2019), hooks let you "hook into" React features from functional components. They replaced class components as the standard — and they're simpler.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['60 min', '11 slides', 'Core Skills'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'useState', desc: 'Add state to any function component', delay: '0.1s' },
                { title: 'useEffect', desc: 'Perform side effects after render', delay: '0.2s' },
                { title: 'useContext', desc: 'Read shared data without prop drilling', delay: '0.3s' },
                { title: 'Rules of Hooks', desc: 'Two golden rules you must follow', delay: '0.4s' },
                { title: 'Custom Hooks', desc: 'Build your own reusable hooks', delay: '0.5s' },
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

    // SLIDE 1: What are Hooks?
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Introduction</div>
          <h2>What are<br /><em style={{ fontStyle: 'italic', color: accent }}>Hooks?</em></h2>
          <p className="subtitle">Hooks are special functions that start with "use". They let you plug into React features — state, lifecycle, context — from a simple function component.</p>
          <div className="two-col" style={{ marginBottom: 24 }}>
            <div>
              <div style={{ padding: '20px', background: '#fef9c3', border: '1px solid #fde047', borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#92400e', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>Before Hooks (pre-2019)</div>
                <p style={{ fontSize: 13, color: '#78350f', lineHeight: 1.6 }}>
                  To use state or lifecycle features, you <strong>had to use a class</strong>. Simple functional components were "dumb" — they could only display data.
                </p>
                <div style={{ marginTop: 10, padding: '8px 12px', background: '#1a1917', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#ef4444' }}>
                  // Needed class for state {'\n'}
                  class Counter extends Component {'{'} ... {'}'}
                </div>
              </div>
              <div style={{ padding: '20px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#15803d', fontWeight: 700, textTransform: 'uppercase', marginBottom: 8 }}>With Hooks (React 16.8+)</div>
                <p style={{ fontSize: 13, color: '#166534', lineHeight: 1.6 }}>
                  Functions can have <strong>state, effects, context</strong> — everything. No more classes required. Less code, same power.
                </p>
                <div style={{ marginTop: 10, padding: '8px 12px', background: '#1a1917', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#86efac' }}>
                  // Functions with state now! {'\n'}
                  <span style={{ color: '#7ec8e3' }}>const</span> [count, setCount] = <span style={{ color: '#7ec8e3' }}>useState</span>(0)
                </div>
              </div>
            </div>
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#9e9c97', textTransform: 'uppercase', marginBottom: -4 }}>Built-in React Hooks</div>
                {[
                  { name: 'useState', desc: 'Manage local component state', color: accent, badge: 'Today' },
                  { name: 'useEffect', desc: 'Side effects & lifecycle', color: '#10b981', badge: 'Today' },
                  { name: 'useContext', desc: 'Read shared context values', color: '#0ea5e9', badge: 'Today' },
                  { name: 'useRef', desc: 'Reference DOM elements or persist values', color: '#f59e0b', badge: 'Advanced' },
                  { name: 'useReducer', desc: 'Complex state with actions', color: '#e84545', badge: 'Advanced' },
                  { name: 'useMemo', desc: 'Memoize expensive computations', color: '#6b7280', badge: 'Advanced' },
                  { name: 'useCallback', desc: 'Memoize functions', color: '#6b7280', badge: 'Advanced' },
                ].map((h, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                    <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: h.color, fontWeight: 700, minWidth: 120 }}>{h.name}</code>
                    <span style={{ fontSize: 12, color: '#6b6860', flex: 1 }}>{h.desc}</span>
                    <span style={{ fontFamily: 'JetBrains Mono', fontSize: 9, padding: '2px 7px', borderRadius: 4, background: h.badge === 'Today' ? `${accent}15` : '#f8f7f4', color: h.badge === 'Today' ? accent : '#9e9c97', border: `1px solid ${h.badge === 'Today' ? `${accent}30` : '#e8e4dc'}` }}>{h.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 2: Rules of Hooks
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Rules of Hooks</div>
          <h2>Two rules you<br /><em style={{ fontStyle: 'italic', color: accent }}>must never break</em></h2>
          <p className="subtitle">React's hooks system relies on the call order being consistent across renders. Breaking these rules causes bugs that are very hard to debug.</p>
          <div className="two-col" style={{ marginBottom: 24 }}>
            <div style={{ padding: '24px', background: '#fef2f2', border: '2px solid #ef4444', borderRadius: 14 }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12 }}>Rule 1 — Only call hooks at the top level</div>
              <p style={{ fontSize: 13, color: '#7f1d1d', lineHeight: 1.6, marginBottom: 14 }}>
                Never call hooks inside <strong>if statements</strong>, <strong>loops</strong>, or <strong>nested functions</strong>. They must always be called in the same order every render.
              </p>
              <CodeBlock title="❌ WRONG" code={`function Bad() {
  if (isLoggedIn) {
    // ❌ Hook inside condition!
    const [user, setUser] = useState(null);
  }

  for (let i = 0; i < count; i++) {
    // ❌ Hook inside loop!
    useEffect(() => { ... });
  }
}`} maxHeight={120} />
              <div style={{ height: 12 }} />
              <CodeBlock title="✅ CORRECT" code={`function Good() {
  // ✅ Always at the top level
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);

  // Use conditions INSIDE the hook
  useEffect(() => {
    if (isLoggedIn) fetchUser();
  }, [isLoggedIn]);
}`} maxHeight={120} />
            </div>

            <div style={{ padding: '24px', background: '#f0fdf4', border: '2px solid #10b981', borderRadius: 14 }}>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#15803d', fontWeight: 700, textTransform: 'uppercase', marginBottom: 12 }}>Rule 2 — Only call hooks from React functions</div>
              <p style={{ fontSize: 13, color: '#14532d', lineHeight: 1.6, marginBottom: 14 }}>
                Call hooks only from <strong>React function components</strong> or from <strong>custom hooks</strong>. Not from regular JS functions, classes, or event handlers.
              </p>
              <CodeBlock title="❌ WRONG" code={`// ❌ Regular JS function
function helperFunction() {
  const [x, setX] = useState(0); // NOPE!
}

// ❌ Class component method  
class MyClass extends Component {
  someMethod() {
    useState(0); // NOPE!
  }
}`} maxHeight={120} />
              <div style={{ height: 12 }} />
              <CodeBlock title="✅ CORRECT" code={`// ✅ React function component
function MyComponent() {
  const [x, setX] = useState(0); // OK!
}

// ✅ Custom Hook (starts with 'use')
function useCounter(initial) {
  const [count, setCount] = useState(initial);
  return { count, increment: () => setCount(c => c+1) };
}`} maxHeight={120} />
            </div>
          </div>
          <div className="callout tip">
            <span>💡</span>
            <span>Install the <strong>eslint-plugin-react-hooks</strong> package. It will automatically warn you when you break the rules of hooks during development.</span>
          </div>
        </div>
      ),
    },

    // SLIDE 3: useState — Core
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useState</div>
          <h2>useState — Adding<br /><em style={{ fontStyle: 'italic', color: accent }}>state to functions</em></h2>
          <p className="subtitle">useState is the most fundamental hook. It lets your component "remember" values between renders and triggers a re-render when the value changes.</p>
          <div className="two-col">
            <div>
              <UseStateDiagram accent={accent} />
              <div style={{ height: 16 }} />
              <CodeBlock title="useState Syntax" code={`// Basic syntax
const [state, setState] = useState(initialValue);
//    ^value  ^setter     ^initial value (only used once)

// Examples with different types
const [count,   setCount]   = useState(0);
const [name,    setName]    = useState('');
const [isOpen,  setIsOpen]  = useState(false);
const [items,   setItems]   = useState([]);
const [user,    setUser]    = useState(null);

// Updating state
setCount(10);             // direct value
setCount(prev => prev+1); // functional update (safe!)
setName('Alice');
setIsOpen(open => !open); // toggle

// NEVER mutate state directly!
count = 5;        // ❌ wrong
setCount(5);      // ✅ correct`} maxHeight={190} />
            </div>
            <div>
              <CounterDemo />
              <div style={{ height: 16 }} />
              <CodeBlock title="Why functional updates?" code={`// ❌ Might get stale value in async code
setCount(count + 1);
setCount(count + 1);  // both use SAME 'count'
// Result: count increases by 1, not 2!

// ✅ Always uses latest value
setCount(prev => prev + 1);
setCount(prev => prev + 1);  // chains correctly
// Result: count increases by 2 ✓

// Real example — toggling
const toggle = () => setIsOpen(prev => !prev);
// Safe even when called rapidly`} maxHeight={160} />
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 4: useState with Objects & Arrays
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useState — Objects & Arrays</div>
          <h2>Managing complex<br /><em style={{ fontStyle: 'italic', color: accent }}>state shapes</em></h2>
          <p className="subtitle">When state is an object or array, you must create a NEW copy when updating — never mutate the existing value in place.</p>
          <div className="two-col">
            <CodeBlock title="Object State — Spread Operator" code={`function ProfileForm() {
  const [profile, setProfile] = useState({
    name:  '',
    email: '',
    city:  'Mumbai',
    age:   18,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,      // ← copy ALL existing fields
      [name]: value // ← overwrite only changed field
    }));
  };

  return (
    <form>
      <input name="name"  onChange={handleChange} />
      <input name="email" onChange={handleChange} />
    </form>
  );
}

// ❌ WRONG — mutates directly
setProfile({ name: 'Alice' }); // loses email, city, age!

// ✅ CORRECT — spread then update
setProfile(prev => ({ ...prev, name: 'Alice' }));`} maxHeight={260} />
            <div>
              <ObjectStateDemo />
              <div style={{ height: 12 }} />
              <CodeBlock title="Array State" code={`const [items, setItems] = useState(['A', 'B']);

// ✅ ADD — spread + new item
setItems(prev => [...prev, 'C']);

// ✅ REMOVE — filter (doesn't mutate)
setItems(prev => prev.filter(i => i !== 'B'));

// ✅ UPDATE — map (doesn't mutate)
setItems(prev =>
  prev.map(item =>
    item === 'A' ? 'Updated A' : item
  )
);

// ❌ NEVER do this
items.push('C');     // mutation! no re-render
items.splice(0, 1);  // mutation!`} maxHeight={160} />
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 5: useEffect Full Mastery
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useEffect</div>
          <h2>useEffect — Side<br /><em style={{ fontStyle: 'italic', color: accent }}>effects after render</em></h2>
          <p className="subtitle">A "side effect" is anything that reaches outside of React — API calls, timers, subscriptions, DOM manipulation. useEffect is where they all go.</p>
          <div style={{ marginBottom: 20 }}>
            <UseEffectDiagram accent={accent} />
          </div>
          <div className="two-col">
            <CodeBlock title="useEffect Patterns" code={`// ── PATTERN 1: Fetch on mount ─────────
useEffect(() => {
  fetch('/api/posts')
    .then(r => r.json())
    .then(setPosts);
}, []);  // [] = once on mount

// ── PATTERN 2: React to state changes ─
useEffect(() => {
  document.title = \`You have \${unread} messages\`;
}, [unread]);  // runs when 'unread' changes

// ── PATTERN 3: Setup + cleanup ─────────
useEffect(() => {
  const handleResize = () => setW(window.innerWidth);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// ── PATTERN 4: Async inside effect ─────
useEffect(() => {
  async function loadData() {
    const res = await fetch('/api/data');
    const data = await res.json();
    setData(data);
  }
  loadData();
  // Note: the effect itself can't be async,
  // define async fn inside and call it
}, []);`} maxHeight={260} />
            <div>
              <TimerDemo />
              <div className="callout warning" style={{ marginTop: 16 }}>
                <span>⚠️</span>
                <span>The effect function itself cannot be <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>async</code>. Define an async function <strong>inside</strong> the effect and call it immediately.</span>
              </div>
              <div className="callout info" style={{ marginTop: 10 }}>
                <span>💡</span>
                <span>Every variable used inside useEffect that comes from outside (props, state) should be in the dependency array. ESLint's exhaustive-deps rule enforces this.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 6: useContext — The Problem
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useContext — Problem</div>
          <h2>The problem:<br /><em style={{ fontStyle: 'italic', color: accent }}>prop drilling</em></h2>
          <p className="subtitle">When many nested components need the same data, passing it as props through every level becomes painful — this is called "prop drilling".</p>
          <div className="two-col">
            <div>
              <div style={{ padding: '20px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', marginBottom: 10 }}>😩 Prop Drilling (before Context)</div>
                {['App (has user data)', '  └─ Layout (passes user down)', '       └─ Sidebar (passes user down)', '            └─ Profile (FINALLY uses it)'].map((line, i) => (
                  <div key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: i === 3 ? '#ef4444' : '#9e9c97', lineHeight: 1.9 }}>
                    {line}
                  </div>
                ))}
                <div style={{ marginTop: 10, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#ef4444' }}>
                  Layout & Sidebar don't need user — they just pass it along! 😤
                </div>
              </div>
              <CodeBlock title="Prop Drilling — The Pain" code={`// App passes user to Layout
function App() {
  const user = { name: 'Alice' };
  return <Layout user={user} />;
}

// Layout doesn't need user, just passes it
function Layout({ user }) {
  return <Sidebar user={user} />;
}

// Sidebar doesn't need it either!
function Sidebar({ user }) {
  return <Profile user={user} />;
}

// Profile finally uses it
function Profile({ user }) {
  return <h2>{user.name}</h2>;
}`} maxHeight={200} />
            </div>
            <div>
              <div style={{ padding: '20px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 12, marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#15803d', fontWeight: 700, textTransform: 'uppercase', marginBottom: 10 }}>😊 With Context + useContext</div>
                {['App (provides context)', '  └─ Layout (no user prop!)', '       └─ Sidebar (no user prop!)', '            └─ Profile (reads context ✓)'].map((line, i) => (
                  <div key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: i === 3 ? '#10b981' : '#6b6860', lineHeight: 1.9 }}>
                    {line}
                  </div>
                ))}
                <div style={{ marginTop: 10, fontFamily: 'JetBrains Mono', fontSize: 11, color: '#10b981' }}>
                  Middle components are clean! Profile reads directly. 🎉
                </div>
              </div>
              <div className="callout tip">
                <span>💡</span>
                <span>Context is perfect for: <strong>user auth</strong>, <strong>theme</strong> (dark/light), <strong>language/locale</strong>, and other global app state that many components need.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 7: useContext — Solution
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>useContext — Solution</div>
          <h2>useContext — global<br /><em style={{ fontStyle: 'italic', color: accent }}>state without drilling</em></h2>
          <p className="subtitle">Context has three parts: create the context, provide it near the top of the tree, consume it anywhere below with useContext.</p>
          <div className="two-col">
            <CodeBlock title="3-Step Context Pattern" code={`// ── STEP 1: CREATE the context ──────────
import { createContext, useContext, useState } from 'react';

const UserContext = createContext(null);
//                               ^ default value (fallback)

// ── STEP 2: PROVIDE it near the root ────
function App() {
  const [user, setUser] = useState({
    name: 'Alice',
    role: 'student',
  });

  return (
    // Wrap your app with the Provider
    <UserContext.Provider value={{ user, setUser }}>
      <Layout />   {/* no user prop needed! */}
    </UserContext.Provider>
  );
}

// ── STEP 3: CONSUME anywhere in the tree ─
function Profile() {
  // Read directly — no props needed
  const { user } = useContext(UserContext);
  return <h2>Welcome, {user.name}!</h2>;
}

function AdminBadge() {
  const { user } = useContext(UserContext);
  if (user.role !== 'admin') return null;
  return <span>⭐ Admin</span>;
}

// ── Best Practice: Context + Custom Hook ─
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be inside UserProvider');
  }
  return context;
}

// Usage: const { user } = useUser();`} maxHeight={360} />
            <div>
              <UseContextDiagram accent={accent} />
              <div style={{ height: 16 }} />
              <ContextDemo />
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 8: All Three Hooks Together
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Putting it Together</div>
          <h2>All three hooks<br /><em style={{ fontStyle: 'italic', color: accent }}>in one component</em></h2>
          <p className="subtitle">A real-world component typically uses all three hooks together. Here's a complete example — a user dashboard with authentication context, local state, and data fetching.</p>
          <CodeBlock title="Complete Real-World Example" code={`import { useState, useEffect, useContext } from 'react';

// 1. Create context (usually in separate file)
const AuthContext = createContext(null);

// 2. App wraps everything with Provider
function App() {
  const [currentUser, setCurrentUser] = useState({
    id: 1, name: 'Alice', token: 'abc123',
  });

  return (
    <AuthContext.Provider value={{ currentUser }}>
      <Dashboard />
    </AuthContext.Provider>
  );
}

// 3. Dashboard uses all three hooks
function Dashboard() {
  // useContext — read the logged-in user
  const { currentUser } = useContext(AuthContext);

  // useState — local data and UI state
  const [posts, setPosts]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  // useEffect — fetch posts when component mounts
  useEffect(() => {
    setLoading(true);
    fetch(\`/api/users/\${currentUser.id}/posts\`, {
      headers: { Authorization: \`Bearer \${currentUser.token}\` }
    })
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, [currentUser.id]); // re-fetch if user changes

  // Derived state — filter doesn't need useState
  const filtered = posts.filter(p =>
    filter === 'all' ? true : p.status === filter
  );

  return (
    <div>
      <h1>Welcome, {currentUser.name}!</h1>

      <div>
        {['all','published','draft'].map(f => (
          <button key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      {loading
        ? <p>Loading posts...</p>
        : filtered.map(post => (
            <article key={post.id}>{post.title}</article>
          ))
      }
    </div>
  );
}`} maxHeight={400} />
        </div>
      ),
    },

    // SLIDE 9: Custom Hooks
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Custom Hooks</div>
          <h2>Extract logic into<br /><em style={{ fontStyle: 'italic', color: accent }}>custom hooks</em></h2>
          <p className="subtitle">Custom hooks let you extract and reuse stateful logic between components. Any function starting with "use" that calls other hooks is a custom hook.</p>
          <div className="two-col">
            <CodeBlock title="useFetch — Reusable Data Fetching" code={`// Custom hook in useFetch.js
function useFetch(url) {
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState(null);

  useEffect(() => {
    let cancelled = false; // cleanup flag

    setLoading(true);
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (!cancelled) {
          setData(data);
          setLoading(false);
        }
      })
      .catch(err => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => { cancelled = true; }; // cleanup
  }, [url]); // re-fetch when url changes

  return { data, loading, error };
}

// ── Use it in any component ──────────
function PostList() {
  const { data, loading, error } = useFetch('/api/posts');

  if (loading) return <p>Loading...</p>;
  if (error)   return <p>Error: {error}</p>;
  return <ul>{data.map(p => <li key={p.id}>{p.title}</li>)}</ul>;
}

function UserProfile({ userId }) {
  const { data: user } = useFetch(\`/api/users/\${userId}\`);
  return <h2>{user?.name}</h2>;
}`} maxHeight={360} />
            <div>
              <CodeBlock title="useLocalStorage Custom Hook" code={`// Persist state to localStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setStoredValue = (newValue) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [value, setStoredValue];
}

// Usage — just like useState!
function Settings() {
  const [theme, setTheme] =
    useLocalStorage('theme', 'light');

  return (
    <button onClick={() =>
      setTheme(t => t === 'light' ? 'dark' : 'light')
    }>
      Toggle: {theme}
    </button>
  );
}`} maxHeight={220} />
              <div className="callout success" style={{ marginTop: 12 }}>
                <span>✅</span>
                <span>Custom hooks are the React way to share logic — no render props, no higher-order components. Just a function. Naming with <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>use</code> tells React to enforce hook rules.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 10: Final Summary
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Course Complete 🎉</div>
          <h2>All four lectures<br /><em style={{ fontStyle: 'italic', color: accent }}>summarized</em></h2>
          <p className="subtitle">You've completed the React beginner lecture series. Here's everything in one view.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
            {[
              {
                num: '01', title: 'React Intro', color: '#e84545', icon: '⚛️',
                points: ['Virtual DOM — efficient updates', 'JSX — HTML in JavaScript', 'Component architecture', 'Controlled forms'],
              },
              {
                num: '02', title: 'Components & Props', color: '#0ea5e9', icon: '🧱',
                points: ['Functional (modern) vs Class (legacy)', 'Props — read-only parent→child data', 'Any JS value can be a prop', 'Composition over inheritance'],
              },
              {
                num: '03', title: 'Lifecycle', color: '#10b981', icon: '🔄',
                points: ['Mount → Update → Unmount', 'useEffect replaces all lifecycle methods', 'Dependency array controls when it runs', 'Cleanup function prevents leaks'],
              },
              {
                num: '04', title: 'React Hooks', color: '#8b5cf6', icon: '🪝',
                points: ['useState — local component state', 'useEffect — side effects after render', 'useContext — global state, no drilling', 'Custom hooks — share logic between components'],
              },
            ].map((lec, i) => (
              <div key={i} style={{ background: '#fff', border: `1px solid ${lec.color}25`, borderRadius: 14, padding: '20px', borderTop: `3px solid ${lec.color}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                  <span style={{ fontSize: 22 }}>{lec.icon}</span>
                  <div>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 9, color: lec.color, fontWeight: 700, textTransform: 'uppercase' }}>Lecture {lec.num}</div>
                    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, fontWeight: 700 }}>{lec.title}</div>
                  </div>
                </div>
                {lec.points.map((p, pi) => (
                  <div key={pi} style={{ display: 'flex', gap: 8, marginBottom: 6, fontSize: 12, color: '#2a2825' }}>
                    <span style={{ color: lec.color, flexShrink: 0 }}>✓</span>{p}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ padding: '24px 32px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 16, textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🏆</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 900, marginBottom: 8 }}>You've completed React Basics!</div>
            <p style={{ color: '#6b6860', fontSize: 14, maxWidth: 500, margin: '0 auto 16px' }}>
              You now know how React thinks, how components work, how the lifecycle runs, and how hooks power it all. Ready for the practicals? 🚀
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
              {['React Router', 'Redux / Zustand', 'API Integration', 'Next.js', 'TypeScript + React'].map(topic => (
                <span key={topic} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {topic} →
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
    },
  ],
};
