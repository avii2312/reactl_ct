import CodeBlock from '../components/CodeBlock';
import { EventHandlingDiagram } from '../components/diagrams/Diagrams';
import { ButtonClickDemo, ToggleDemo, InputChangeDemo } from '../components/demos/Demos';

const accent = '#f59e0b';

export const lecture5 = {
  id: 5,
  accent,
  icon: '👆',
  title: 'Event Handling',
  subtitle: 'Binding handlers, Arrow vs Regular functions',
  description: 'Learn how to handle user interactions in React - from simple clicks to complex event binding patterns.',
  topics: ['What is Event Handling?', 'onClick & onChange', 'Binding Event Handlers', 'Arrow Functions vs Regular Functions', 'this keyword in React'],
  duration: '45 min',
  slideCount: 8,
  slides: [
    // ---- SLIDE 0: HERO ----
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>👆 Lecture 5 of 8</div>
            <h1>Event<br /><em style={{ color: accent }}>Handling</em></h1>
            <p className="slide-hero-desc">
              Events are how React apps respond to user interactions. Learn the patterns that make handling clicks, inputs, and other events simple and predictable.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['45 min', '8 slides', 'Core Skills'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'onClick', desc: 'Handle button clicks', delay: '0.1s' },
                { title: 'onChange', desc: 'Track input changes', delay: '0.2s' },
                { title: 'Binding', desc: 'this keyword explained', delay: '0.3s' },
                { title: 'Arrow vs Regular', desc: 'Know the difference', delay: '0.4s' },
                { title: 'Best Practices', desc: 'Clean event handlers', delay: '0.5s' },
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

    // ---- SLIDE 1: What is Event Handling? ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Event Handling</div>
          <h2>React events are<br /><em style={{ fontStyle: 'italic', color: accent }}>different</em></h2>
          <p className="subtitle">React wraps native browser events into synthetic events. This gives you a consistent API across all browsers.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="HTML (vanilla)" code={`<button onclick="handleClick()">
  Click me
</button>

<script>
function handleClick() {
  alert('Clicked!');
}
</script>`} />
            </div>
            <div>
              <CodeBlock title="React (synthetic event)" code={`function MyButton() {
  function handleClick() {
    alert('Clicked!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}`} />
            </div>
          </div>
          
          <div className="callout info" style={{ marginTop: 24 }}>
            <span>💡</span>
            <span>React events use <strong>camelCase</strong> (onClick) instead of lowercase (onclick). You pass a <strong>function reference</strong>, not a string.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 2: Common Events ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Common Events</div>
          <h2>Events you'll<br /><em style={{ fontStyle: 'italic', color: accent }}>use most</em></h2>
          <p className="subtitle">React supports all DOM events. Here are the ones you'll use every day.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
            {[
              { event: 'onClick', desc: 'Button clicks, links, any clickable element', icon: '👆' },
              { event: 'onChange', desc: 'Text input, textarea, select changes', icon: '✏️' },
              { event: 'onSubmit', desc: 'Form submission', icon: '📤' },
              { event: 'onMouseEnter', desc: 'Mouse hovering over element', icon: '🖱️' },
              { event: 'onMouseLeave', desc: 'Mouse leaving element', icon: '👋' },
              { event: 'onFocus', desc: 'Input gets focus', icon: '🎯' },
              { event: 'onBlur', desc: 'Input loses focus', icon: '👁️' },
              { event: 'onKeyDown', desc: 'Keyboard key pressed', icon: '⌨️' },
            ].map((e, i) => (
              <div key={i} style={{ padding: '16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: 18 }}>{e.icon}</span>
                  <code style={{ fontFamily: 'JetBrains Mono', fontSize: 13, color: accent, fontWeight: 600 }}>{e.event}</code>
                </div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{e.desc}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ---- SLIDE 3: Handling Click Events ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>onClick</div>
          <h2>Handling<br /><em style={{ fontStyle: 'italic', color: accent }}>click events</em></h2>
          <p className="subtitle">The most common event in React. Pass a function to onClick and React will call it when the user clicks.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Basic Click Handler" code={`function Counter() {
  function handleClick() {
    console.log('Button clicked!');
  }

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="With State" code={`function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => {
        setCount(count + 1);
      }}>
        Increment
      </button>
    </div>
  );
}`} />
            </div>
          </div>
          
          <div className="callout tip" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>You can also write inline handlers: <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>onClick={() => alert('Hi!')}</code></span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 4: Arrow Functions vs Regular Functions ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Arrow vs Regular</div>
          <h2>Arrow functions<br /><em style={{ fontStyle: 'italic', color: accent }}>vs regular functions</em></h2>
          <p className="subtitle">The key difference: <strong>this</strong> binding. Arrow functions inherit <strong>this</strong> from their surrounding scope.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Regular Function (needs binding)" code={`class MyComponent extends React.Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    // 'this' refers to the component
    console.log(this.props.name);
  }

  render() {
    return (
      <button onClick={this.handleClick}>
        Click me
      </button>
    );
  }
}`} />
            </div>
            <div>
              <CodeBlock title="Arrow Function (auto-binding)" code={`function MyComponent({ name }) {
  const handleClick = () => {
    // 'this' works naturally!
    console.log(name);
  };

  return (
    <button onClick={handleClick}>
      Click me
    </button>
  );
}

// Or inline:
<button onClick={() => console.log(name)}>
  Click me
</button>`} />
            </div>
          </div>
          
          <div className="callout success" style={{ marginTop: 16 }}>
            <span>✅</span>
            <span><strong>Arrow functions</strong> are recommended for event handlers in React. They don't require manual binding and have cleaner syntax.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 5: Binding Event Handlers ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Binding</div>
          <h2>Ways to bind<br /><em style={{ fontStyle: 'italic', color: accent }}>event handlers</em></h2>
          <p className="subtitle">There are several ways to ensure <strong>this</strong> refers to your component. Here are the options, ranked by modern best practice.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { method: 'Arrow function in render', code: '<button onClick={() => this.handleClick()}>', pros: 'No binding needed', cons: 'New function created each render', rec: '✅ Best for simple cases' },
              { method: 'Arrow function as class property', code: 'handleClick = () => { }', pros: 'No binding needed, one function', cons: 'Experimental syntax (stage 3)', rec: '✅ Recommended' },
              { method: 'bind() in constructor', code: 'this.handleClick = this.handleClick.bind(this)', pros: 'Works in all React versions', cons: 'Verbose, extra code', rec: '⚠️ Use if needed' },
              { method: 'bind() in render', code: 'onClick={this.handleClick.bind(this)}', pros: 'Quick fix', cons: 'Creates new function each render', rec: '❌ Avoid' },
            ].map((item, i) => (
              <div key={i} style={{ padding: '14px 18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{item.method}</div>
                  <div style={{ fontSize: 12, color: item.rec.startsWith('✅') ? '#10b981' : item.rec.startsWith('⚠️') ? '#f59e0b' : '#ef4444', fontWeight: 600 }}>{item.rec.split(' ')[0]}</div>
                </div>
                <code style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#6b6860', display: 'block', marginBottom: 6 }}>{item.code}</code>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{item.pros} • {item.cons}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ---- SLIDE 6: Passing Arguments to Handlers ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Passing Data</div>
          <h2>Passing arguments<br /><em style={{ fontStyle: 'italic', color: accent }}>to handlers</em></h2>
          <p className="subtitle">Sometimes you need to pass extra data to your event handler. Here's how.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Using Arrow Function" code={`function TodoList() {
  function deleteItem(id) {
    console.log('Delete item:', id);
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name}
          <button 
            onClick={() => deleteItem(item.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="Using bind() Method" code={`function TodoList() {
  function deleteItem(id) {
    console.log('Delete item:', id);
  }

  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name}
          <button 
            onClick={deleteItem.bind(this, item.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

// bind() passes arguments automatically`} />
            </div>
          </div>
          
          <div className="callout tip" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>Both methods work. Arrow functions are more readable and are the recommended approach in modern React.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 7: Summary ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Summary</div>
          <h2>What we<br /><em style={{ fontStyle: 'italic', color: accent }}>covered</em></h2>
          <p className="subtitle">You now know how to handle events in React.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { n: '01', title: 'Synthetic Events', desc: 'React wraps native events with a consistent API.', color: '#f59e0b' },
              { n: '02', title: 'camelCase', desc: 'Use onClick, not onclick.', color: '#0ea5e9' },
              { n: '03', title: 'Arrow Functions', desc: 'Recommended for cleaner this binding.', color: '#10b981' },
              { n: '04', title: 'Binding', desc: 'Arrow functions auto-bind this.', color: '#8b5cf6' },
              { n: '05', title: 'Passing Args', desc: 'Use arrow functions to pass extra data.', color: '#e84545' },
              { n: '06', title: 'Inline Handlers', desc: 'Fine for simple cases, extract for complex.', color: '#0ea5e9' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          
          <div style={{ padding: '20px 24px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP — Lecture 6</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Working with Forms</div>
          </div>
        </div>
      ),
    },
  ],
};
