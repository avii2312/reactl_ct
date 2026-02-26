import CodeBlock from '../components/CodeBlock';
import { ArchitectureDiagram, VirtualDOMDiagram, JSXTransformDiagram } from '../components/diagrams/Diagrams';
import { ControlledInputDemo } from '../components/demos/Demos';

const accent = '#e84545';

export const lecture1 = {
  id: 1,
  accent,
  icon: '⚛️',
  title: 'Introduction to React',
  subtitle: 'Framework, Features, Architecture & Forms',
  description: 'Understand what React is, why it exists, how it works under the hood, and how to handle form data.',
  topics: ['What is React?', 'Why React?', 'Virtual DOM', 'JSX Syntax', 'Architecture', 'Forms & Data'],
  duration: '60 min',
  slideCount: 10,
  slides: [
    // ---- SLIDE 0: HERO ----
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>⚛️ Lecture 1 of 4</div>
            <h1>Introduction to<br /><em>React</em></h1>
            <p className="slide-hero-desc">
              React is a JavaScript library for building dynamic, interactive user interfaces. 
              Learn why it was created, how it thinks, and how to start using it.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['60 min', '10 slides', 'Beginner'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'What is React?', desc: 'JS library by Meta, 2013', delay: '0.1s' },
                { title: 'Virtual DOM', desc: 'Efficient UI updates', delay: '0.2s' },
                { title: 'Components', desc: 'Reusable UI building blocks', delay: '0.3s' },
                { title: 'JSX', desc: 'HTML-like JS syntax', delay: '0.4s' },
                { title: 'Forms', desc: 'Controlled data handling', delay: '0.5s' },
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

    // ---- SLIDE 1: What is React? ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>What is React?</div>
          <h2>A library, not a<br /><em style={{ fontStyle: 'italic', color: accent }}>framework</em></h2>
          <p className="subtitle">React is focused on one thing: building the UI layer. It lets you describe what your UI should look like, and React handles updating the DOM efficiently.</p>
          <div className="three-col">
            {[
              { icon: '🏗️', title: 'Built by Meta', desc: 'Created at Facebook in 2011, open-sourced in 2013. Powers Facebook, Instagram, and thousands of apps.' },
              { icon: '🧩', title: 'Component-Based', desc: 'UIs are built by composing small, independent, reusable pieces called components.' },
              { icon: '🔁', title: 'Declarative', desc: 'Describe what you want to see. React figures out HOW to update the DOM to match your description.' },
            ].map((c, i) => (
              <div className="concept-card" key={i}>
                <div className="concept-card-icon">{c.icon}</div>
                <h4>{c.title}</h4>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="callout info" style={{ marginTop: 24 }}>
            <span>💡</span>
            <span>React is a <strong>library</strong> (not a full framework like Angular). It handles just the View layer. You combine it with other tools like React Router and Redux to build full applications.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 2: Why React? Key Features ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Key Features</div>
          <h2>Why choose<br /><em style={{ fontStyle: 'italic', color: accent }}>React?</em></h2>
          <p className="subtitle">React solves real problems that developers faced building large, dynamic web applications.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {[
              { icon: '⚡', color: '#f59e0b', title: 'Virtual DOM', desc: 'React maintains a lightweight in-memory copy of the DOM. It calculates the minimal changes needed and updates only those parts of the real DOM.' },
              { icon: '♻️', color: '#10b981', title: 'Reusable Components', desc: 'Build a Button once. Use it everywhere. Components are self-contained units with their own logic and appearance.' },
              { icon: '🔀', color: '#0ea5e9', title: 'One-Way Data Flow', desc: 'Data flows down from parent to child via props. This makes apps predictable and easy to debug.' },
              { icon: '🌍', color: '#8b5cf6', title: 'Huge Ecosystem', desc: 'React Native for mobile, Next.js for server-side, Remix, Gatsby. One skill — many platforms.' },
              { icon: '🛠️', color: '#e84545', title: 'Developer Tools', desc: 'React DevTools browser extension lets you inspect component trees, state, and props in real time.' },
              { icon: '🏢', color: '#6b7280', title: 'Industry Standard', desc: 'Used by Meta, Airbnb, Netflix, Atlassian, Shopify. Most in-demand frontend skill in the job market.' },
            ].map((f, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '14px 16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${f.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{f.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}>{f.title}</div>
                  <div style={{ fontSize: 12, color: '#6b6860', lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ---- SLIDE 3: Virtual DOM ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Virtual DOM</div>
          <h2>How React updates<br /><em style={{ fontStyle: 'italic', color: accent }}>the DOM</em></h2>
          <p className="subtitle">Direct DOM manipulation is slow. React's Virtual DOM makes updates fast by computing only what changed.</p>
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div>
              <VirtualDOMDiagram />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { step: '1', title: 'Render', desc: 'When state changes, React creates a new Virtual DOM tree.', color: '#0ea5e9' },
                { step: '2', title: 'Diff', desc: 'React compares (diffs) the new tree against the previous one to find what changed.', color: '#f59e0b' },
                { step: '3', title: 'Patch', desc: 'Only the changed parts are updated in the real DOM — nothing else is touched.', color: '#10b981' },
              ].map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: '14px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                  <div style={{ width: 28, height: 28, borderRadius: '50%', background: s.color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>{s.step}</div>
                  <div><strong style={{ fontSize: 13 }}>{s.title}</strong><p style={{ fontSize: 12, color: '#6b6860', marginTop: 2 }}>{s.desc}</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 4: JSX ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>JSX</div>
          <h2>JavaScript with<br /><em style={{ fontStyle: 'italic', color: accent }}>HTML syntax</em></h2>
          <p className="subtitle">JSX lets you write HTML-like markup inside JavaScript. It's not real HTML — Babel compiles it to React.createElement() calls.</p>
          <div style={{ marginBottom: 24 }}>
            <JSXTransformDiagram />
          </div>
          <div className="two-col">
            <CodeBlock title="JSX Rules" code={`// 1. Use className instead of class
<div className="container">

// 2. All tags must be closed
<img src="photo.jpg" />
<br />

// 3. One root element (or fragment)
return (
  <> {/* Fragment */}
    <h1>Title</h1>
    <p>Body</p>
  </>
);

// 4. JavaScript expressions use {}
const name = "Alice";
<h1>Hello, {name}!</h1>
<p>2 + 2 = {2 + 2}</p>`} maxHeight={220} />
            <CodeBlock title="JSX Examples" code={`// Conditional rendering
function Welcome({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn
        ? <h1>Welcome back!</h1>
        : <h1>Please log in</h1>
      }
    </div>
  );
}

// Inline styles (JS object)
const style = {
  color: 'red',
  fontSize: 16,         // camelCase!
  backgroundColor: 'blue',
};

<p style={style}>Styled text</p>`} maxHeight={220} />
          </div>
        </div>
      ),
    },

    // ---- SLIDE 5: React Architecture ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Architecture</div>
          <h2>How a React app<br /><em style={{ fontStyle: 'italic', color: accent }}>is structured</em></h2>
          <p className="subtitle">A React application is a tree of components. React renders this tree into real browser DOM and efficiently updates it when data changes.</p>
          <div className="two-col" style={{ alignItems: 'start' }}>
            <div className="diagram-box">
              <ArchitectureDiagram />
            </div>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Typical file structure
              </div>
              <CodeBlock title="Project" code={`my-react-app/
├── public/
│   └── index.html      ← entry HTML
├── src/
│   ├── main.jsx        ← ReactDOM.render
│   ├── App.jsx         ← root component
│   ├── components/
│   │   ├── Header.jsx
│   │   └── Button.jsx
│   └── index.css
└── package.json`} maxHeight={180} />
              <div className="callout tip" style={{ marginTop: 16 }}>
                <span>💡</span>
                <span>Every React app starts with a single <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>ReactDOM.createRoot()</code> call that mounts the root component into the HTML.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 6: First Component ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Your First Component</div>
          <h2>Writing your first<br /><em style={{ fontStyle: 'italic', color: accent }}>React component</em></h2>
          <p className="subtitle">A component is just a JavaScript function that returns JSX. Three rules: starts with capital letter, returns JSX, exported.</p>
          <div className="two-col">
            <div>
              <CodeBlock title="HelloWorld.jsx" code={`// 1. Import React (optional in React 17+)
import React from 'react';

// 2. Define as a function (capital letter!)
function HelloWorld() {

  // 3. Return JSX
  return (
    <div>
      <h1>Hello, World! 👋</h1>
      <p>My first React component.</p>
    </div>
  );
}

// 4. Export it
export default HelloWorld;`} />
            </div>
            <div>
              <CodeBlock title="App.jsx — using the component" code={`// Import like a module
import HelloWorld from './HelloWorld';

function App() {
  return (
    <div>
      {/* Use it like an HTML tag! */}
      <HelloWorld />
      <HelloWorld />  {/* reusable! */}
      <HelloWorld />
    </div>
  );
}

export default App;`} />
              <div className="callout success" style={{ marginTop: 16 }}>
                <span>✅</span>
                <span>Components must start with a capital letter — <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{'<HelloWorld />'}</code> not <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>{'<helloWorld />'}</code>.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 7: React Forms ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Forms</div>
          <h2>Handling forms with<br /><em style={{ fontStyle: 'italic', color: accent }}>React state</em></h2>
          <p className="subtitle">React forms use "controlled components" — the input value is always driven by React state. React is the single source of truth.</p>
          <div className="two-col">
            <CodeBlock title="Controlled Form" code={`import { useState } from 'react';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,      // copy old values
      [name]: value // update changed field
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload!
    console.log('Submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Your name"
      />
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Email"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
      />
      <button type="submit">Send</button>
    </form>
  );
}`} maxHeight={300} />
            <div>
              <ControlledInputDemo />
              <div className="callout warning" style={{ marginTop: 16 }}>
                <span>⚠️</span>
                <span><strong>Always</strong> call <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>e.preventDefault()</code> in your submit handler! Without it, the browser will reload the page.</span>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 8: Controlled vs Uncontrolled ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Controlled vs Uncontrolled</div>
          <h2>Two ways to<br /><em style={{ fontStyle: 'italic', color: accent }}>handle inputs</em></h2>
          <p className="subtitle">Controlled components give React full control over input values. Uncontrolled components use the DOM directly via refs.</p>
          <table className="compare-table" style={{ marginBottom: 24 }}>
            <thead>
              <tr>
                <th>Aspect</th>
                <th>Controlled ✅ (recommended)</th>
                <th>Uncontrolled</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Data lives in', 'React state', 'DOM (ref)'],
                ['Value binding', 'value={state}', 'defaultValue={initial}'],
                ['Update via', 'onChange + setState', 'ref.current.value'],
                ['Validation', 'Easy — check state', 'Must read DOM'],
                ['Testing', 'Simple', 'Complex'],
                ['Use when', 'Almost always', 'File inputs, quick forms'],
              ].map(([a, b, c], i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 600, color: '#6b6860' }}>{a}</td>
                  <td style={{ color: '#15803d' }}>{b}</td>
                  <td style={{ color: '#6b7280' }}>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="callout info">
            <span>💡</span>
            <span>Use <strong>controlled components</strong> for any form that needs validation, conditional rendering, or submission handling. Uncontrolled forms are only useful for file inputs or very simple read-once scenarios.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 9: Summary ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Summary</div>
          <h2>What we<br /><em style={{ fontStyle: 'italic', color: accent }}>covered</em></h2>
          <p className="subtitle">You now understand what React is, why it exists, and how its core mechanisms work.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { n: '01', title: 'React is a UI library', desc: 'Built by Meta. Focuses on the view layer only.', color: '#e84545' },
              { n: '02', title: 'Virtual DOM', desc: 'Efficient updates via diffing + minimal DOM patching.', color: '#0ea5e9' },
              { n: '03', title: 'JSX', desc: 'HTML-like syntax compiled to React.createElement().', color: '#f59e0b' },
              { n: '04', title: 'Components', desc: 'JS functions returning JSX. Reusable building blocks.', color: '#10b981' },
              { n: '05', title: 'Architecture', desc: 'Component tree rendered into real DOM via ReactDOM.', color: '#8b5cf6' },
              { n: '06', title: 'Forms', desc: 'Controlled components — state is single source of truth.', color: '#e84545' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '20px 24px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP — Lecture 2</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Components, Props & Functional vs Class</div>
          </div>
        </div>
      ),
    },
  ],
};
