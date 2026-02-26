import CodeBlock from '../components/CodeBlock';
import { ComponentTreeDiagram, PropsFlowDiagram, FuncVsClassDiagram } from '../components/diagrams/Diagrams';
import { PropsDemo } from '../components/demos/Demos';

const accent = '#0ea5e9';

export const lecture2 = {
  id: 2,
  accent,
  icon: '🧱',
  title: 'Components & Props',
  subtitle: 'Functional Components, Class Components & Props',
  description: 'Deep dive into React components — the two types, how they differ, and how props carry data between them.',
  topics: ['Functional Components', 'Class Components', 'Props', 'Component Tree', 'Composition'],
  duration: '50 min',
  slideCount: 10,
  slides: [
    // SLIDE 0: Hero
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>🧱 Lecture 2 of 4</div>
            <h1>Components<br /><em style={{ color: accent }}>&amp; Props</em></h1>
            <p className="slide-hero-desc">Components are the heart of React. Everything you see on screen is a component. Learn how they're built, how they receive data, and how they compose into complex UIs.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['50 min', '10 slides', 'Fundamental'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>{t}</span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'Functional Components', desc: 'Modern, simple, recommended', delay: '0.1s' },
                { title: 'Class Components', desc: 'Legacy, but still used', delay: '0.2s' },
                { title: 'Props', desc: 'Passing data to children', delay: '0.3s' },
                { title: 'Component Tree', desc: 'Hierarchical UI structure', delay: '0.4s' },
                { title: 'Composition', desc: 'Building complex from simple', delay: '0.5s' },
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

    // SLIDE 1: What is a Component?
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Components</div>
          <h2>What is a<br /><em style={{ fontStyle: 'italic', color: accent }}>component?</em></h2>
          <p className="subtitle">A component is an independent, reusable piece of UI. Think of it like a custom HTML tag that you define yourself.</p>
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97', marginBottom: 10, textTransform: 'uppercase' }}>Without Components</div>
                <div style={{ background: '#fff5f5', border: '1px solid #fca5a5', borderRadius: 10, padding: 16, fontSize: 12, color: '#6b6860', lineHeight: 1.7 }}>
                  <span style={{ color: '#e84545' }}>Problem: </span>
                  You need to copy-paste the same HTML for every user card, every button, every nav item. Change it once? Change it 50 places. 😩
                </div>
              </div>
              <div>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97', marginBottom: 10, textTransform: 'uppercase' }}>With Components</div>
                <div style={{ background: '#f0fdf4', border: '1px solid #86efac', borderRadius: 10, padding: 16, fontSize: 12, color: '#6b6860', lineHeight: 1.7 }}>
                  <span style={{ color: '#10b981' }}>Solution: </span>
                  Define a <code style={{ fontFamily: 'JetBrains Mono' }}>{'<UserCard />'}</code> component once. Use it 50 times. Change it once — all 50 update. 🎉
                </div>
              </div>
            </div>
            <div>
              <ComponentTreeDiagram accent={accent} />
              <p style={{ fontSize: 12, color: '#9e9c97', textAlign: 'center', marginTop: 8 }}>A typical React app component tree</p>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 2: Functional Components
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Functional Components</div>
          <h2>The modern way:<br /><em style={{ fontStyle: 'italic', color: accent }}>function components</em></h2>
          <p className="subtitle">A functional component is simply a JavaScript function that receives props and returns JSX. This is the recommended approach in modern React.</p>
          <div className="two-col">
            <CodeBlock title="Functional Component" code={`// The simplest possible component
function Greeting() {
  return <h1>Hello!</h1>;
}

// Arrow function syntax (same thing)
const Greeting = () => <h1>Hello!</h1>;

// With logic
function UserCard({ name, role }) {
  const isAdmin = role === 'admin';

  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{role}</p>
      {isAdmin && (
        <span className="badge">⭐ Admin</span>
      )}
    </div>
  );
}

export default UserCard;`} />
            <div>
              {[
                { title: 'Simple function', code: '() => JSX', color: '#10b981', desc: 'No class, no this, no extends. Just a function.' },
                { title: 'Uses Hooks', code: 'useState, useEffect', color: '#8b5cf6', desc: 'Hooks add state and side effects to functions.' },
                { title: 'Less code', code: '~50% less boilerplate', color: '#0ea5e9', desc: 'No constructor, no render() method needed.' },
                { title: 'Easier to test', code: 'pure function', color: '#f59e0b', desc: 'Same input always gives same output. Predictable.' },
              ].map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: `${p.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>✓</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{p.title}</div>
                    <code style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: p.color }}>{p.code}</code>
                    <p style={{ fontSize: 11, color: '#9e9c97', marginTop: 2 }}>{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 3: Class Components
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Class Components</div>
          <h2>The original way:<br /><em style={{ fontStyle: 'italic', color: accent }}>class components</em></h2>
          <p className="subtitle">Before hooks (React 16.8, 2019), all state and lifecycle logic required class components. You'll encounter them in older codebases.</p>
          <div className="two-col">
            <CodeBlock title="Class Component" code={`import React, { Component } from 'react';

class Counter extends Component {
  // 1. Constructor to initialize state
  constructor(props) {
    super(props); // always call super!
    this.state = {
      count: 0,
    };
  }

  // 2. Event handler — arrow fn binds 'this'
  increment = () => {
    this.setState(prev => ({
      count: prev.count + 1
    }));
  }

  // 3. Lifecycle method
  componentDidMount() {
    console.log('Component mounted!');
  }

  componentWillUnmount() {
    console.log('Component will unmount!');
  }

  // 4. render() is required
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;`} maxHeight={320} />
            <div>
              <div className="callout warning" style={{ marginBottom: 16 }}>
                <span>⚠️</span>
                <span>Class components still <strong>work fine</strong>, but the React team recommends functional components + hooks for all new code.</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97', marginBottom: 12, textTransform: 'uppercase' }}>
                Key differences
              </div>
              <table className="compare-table">
                <thead><tr><th>Feature</th><th>Class</th><th>Function</th></tr></thead>
                <tbody>
                  {[
                    ['State', 'this.state', 'useState()'],
                    ['Update', 'this.setState()', 'setter fn'],
                    ['Lifecycle', 'methods', 'useEffect'],
                    ['this', 'required', 'not needed'],
                    ['Boilerplate', 'lots', 'minimal'],
                  ].map(([f, c, fn], i) => (
                    <tr key={i}><td>{f}</td><td style={{ color: '#f59e0b' }}>{c}</td><td style={{ color: '#10b981' }}>{fn}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 4: Func vs Class visual
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Comparison</div>
          <h2>Same component,<br /><em style={{ fontStyle: 'italic', color: accent }}>two ways</em></h2>
          <p className="subtitle">Here's the exact same counter component written both ways — see how much cleaner hooks are.</p>
          <div className="two-col">
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#f59e0b', marginBottom: 8, textTransform: 'uppercase', fontWeight: 700 }}>🏛️ Class Component (old)</div>
              <CodeBlock title="Counter — Class" code={`class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return (
      <div>
        <p>{this.state.count}</p>
        <button onClick={this.increment}>
          +1
        </button>
      </div>
    );
  }
}`} maxHeight={200} />
            </div>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#10b981', marginBottom: 8, textTransform: 'uppercase', fontWeight: 700 }}>⚡ Function Component (modern)</div>
              <CodeBlock title="Counter — Function" code={`function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
    </div>
  );
}`} maxHeight={200} />
              <div className="callout success" style={{ marginTop: 16 }}>
                <span>✅</span>
                <span>The functional version is <strong>half the lines</strong>, no <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>this</code>, no <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>constructor</code>, no <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>render()</code>. Same result.</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20 }}><FuncVsClassDiagram /></div>
        </div>
      ),
    },

    // SLIDE 5: Props Introduction
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Props</div>
          <h2>Passing data with<br /><em style={{ fontStyle: 'italic', color: accent }}>props</em></h2>
          <p className="subtitle">Props (short for "properties") are how parent components pass data to their children. They're read-only — children never modify their own props.</p>
          <div className="two-col">
            <div>
              <PropsFlowDiagram accent={accent} />
              <div className="callout warning" style={{ marginTop: 16 }}>
                <span>⚠️</span>
                <span>Props are <strong>read-only</strong>. A child must NEVER modify <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>props.something</code> — this breaks React's data flow.</span>
              </div>
            </div>
            <CodeBlock title="Props Example" code={`// PARENT — passes props like attributes
function App() {
  return (
    <div>
      {/* name and age are props */}
      <StudentCard
        name="Alice Sharma"
        age={20}
        grade="A"
        isTopStudent={true}
      />
      <StudentCard
        name="Bob Verma"
        age={22}
        grade="B"
        isTopStudent={false}
      />
    </div>
  );
}

// CHILD — receives props as first argument
function StudentCard({ name, age, grade, isTopStudent }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>Age: {age} | Grade: {grade}</p>
      {isTopStudent && (
        <span>⭐ Top Student!</span>
      )}
    </div>
  );
}

// Default props — used if prop is missing
StudentCard.defaultProps = {
  grade: 'N/A',
  isTopStudent: false,
};`} maxHeight={280} />
          </div>
        </div>
      ),
    },

    // SLIDE 6: Props types
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Prop Types</div>
          <h2>What can you<br /><em style={{ fontStyle: 'italic', color: accent }}>pass as props?</em></h2>
          <p className="subtitle">Any JavaScript value can be a prop — strings, numbers, booleans, arrays, objects, and even functions (callbacks).</p>
          <div className="two-col">
            <CodeBlock title="All Prop Types" code={`function Demo() {
  return (
    <ExampleComponent
      // Strings
      name="Alice"
      title={'Hello World'}

      // Numbers (use curly braces!)
      age={20}
      price={99.99}

      // Booleans
      isActive={true}
      isDisabled={false}
      // shorthand: isActive (= true)

      // Arrays
      items={['React', 'Vue', 'Angular']}

      // Objects
      user={{ name: 'Alice', age: 20 }}

      // Functions (callbacks!)
      onClick={() => console.log('clicked')}
      onDelete={(id) => handleDelete(id)}

      // JSX / React elements
      icon={<StarIcon />}
      children={<p>Inner content</p>}
    />
  );
}`} maxHeight={260} />
            <div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { type: 'string', ex: 'name="Alice"', color: '#10b981', note: 'Quotes for strings. No curly braces.' },
                  { type: 'number/bool/expression', ex: 'age={20}', color: '#0ea5e9', note: 'Curly braces for JS values.' },
                  { type: 'function (callback)', ex: 'onClick={handler}', color: '#f59e0b', note: 'Pass functions to let children talk back to parent.' },
                  { type: 'children (special)', ex: '<Card>...</Card>', color: '#8b5cf6', note: 'Content between tags is props.children.' },
                ].map((p, i) => (
                  <div key={i} style={{ padding: '12px 14px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                    <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: p.color, fontWeight: 700, marginBottom: 4 }}>{p.type}</div>
                    <code style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#2a2825', display: 'block', marginBottom: 4 }}>{p.ex}</code>
                    <div style={{ fontSize: 11, color: '#9e9c97' }}>{p.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // SLIDE 7: Live Props Demo
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Live Demo</div>
          <h2>Props in<br /><em style={{ fontStyle: 'italic', color: accent }}>action</em></h2>
          <p className="subtitle">Change the props below and watch the component re-render instantly. The child has no idea where its data comes from.</p>
          <div className="two-col">
            <PropsDemo />
            <CodeBlock title="This demo's code" code={`// Parent — controls the props
function Parent() {
  const [color, setColor] = useState('#0ea5e9');
  const [text, setText]   = useState('Hello!');

  return (
    <div>
      {/* Controls */}
      <ColorPicker
        value={color}
        onChange={setColor}
      />
      <input
        value={text}
        onChange={e => setText(e.target.value)}
      />

      {/* Child receives props */}
      <Badge
        label={text}
        bg={color}
      />
    </div>
  );
}

// Child — just renders what it receives
function Badge({ label, bg }) {
  return (
    <div style={{ background: bg, color: 'white' }}>
      {label}
    </div>
  );
}`} maxHeight={280} />
          </div>
        </div>
      ),
    },

    // SLIDE 8: Component Composition
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Composition</div>
          <h2>Building UIs by<br /><em style={{ fontStyle: 'italic', color: accent }}>composition</em></h2>
          <p className="subtitle">Composition means building complex UIs from simple components. Prefer composition over inheritance in React.</p>
          <div className="two-col">
            <CodeBlock title="Component Composition" code={`// Small, focused components
function Avatar({ src, alt }) {
  return <img src={src} alt={alt} className="avatar" />;
}

function Badge({ children, color }) {
  return (
    <span style={{ background: color }}>
      {children}
    </span>
  );
}

function UserInfo({ name, email }) {
  return (
    <div>
      <strong>{name}</strong>
      <small>{email}</small>
    </div>
  );
}

// Compose them into a ProfileCard
function ProfileCard({ user }) {
  return (
    <div className="card">
      <Avatar src={user.avatar} alt={user.name} />
      <UserInfo name={user.name} email={user.email} />
      <Badge color={user.role === 'admin' ? 'red' : 'blue'}>
        {user.role}
      </Badge>
    </div>
  );
}

// Use ProfileCard in a list
function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <ProfileCard key={user.id} user={user} />
      ))}
    </div>
  );
}`} maxHeight={300} />
            <div>
              <div style={{ padding: 20, background: '#f8f7f4', borderRadius: 12, border: '1px solid #e8e4dc', marginBottom: 16 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#9e9c97', marginBottom: 12, textTransform: 'uppercase' }}>Component hierarchy</div>
                {['UserList', '  └─ ProfileCard (×3)', '       ├─ Avatar', '       ├─ UserInfo', '       └─ Badge'].map((line, i) => (
                  <div key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 12, color: i === 0 ? accent : i === 1 ? '#6b6860' : '#9e9c97', lineHeight: 1.9 }}>{line}</div>
                ))}
              </div>
              <div className="callout tip">
                <span>💡</span>
                <span><strong>Single Responsibility:</strong> Each component should do ONE thing well. If a component is getting too complex, split it into smaller components.</span>
              </div>
            </div>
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
          <h2>Key concepts<br /><em style={{ fontStyle: 'italic', color: accent }}>covered</em></h2>
          <p className="subtitle">You can now build and compose React components, pass data with props, and understand the difference between functional and class components.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
            {[
              { n: '01', title: 'Functional Components', desc: 'JS function → JSX. Modern standard. Use hooks for state.', color: accent },
              { n: '02', title: 'Class Components', desc: 'ES6 class extending Component. Has render(), this.state.', color: '#f59e0b' },
              { n: '03', title: 'Props', desc: 'Read-only data from parent. Any JS value. Passed as attributes.', color: '#10b981' },
              { n: '04', title: 'Callback Props', desc: 'Functions passed down so children can communicate upward.', color: '#8b5cf6' },
              { n: '05', title: 'Component Tree', desc: 'Hierarchical structure — every app has a root component.', color: '#e84545' },
              { n: '06', title: 'Composition', desc: 'Build complex UIs from small, focused, reusable components.', color: '#0ea5e9' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '20px 24px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP — Lecture 3</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Component Lifecycle: Mounting, Updating & Unmounting</div>
          </div>
        </div>
      ),
    },
  ],
};
