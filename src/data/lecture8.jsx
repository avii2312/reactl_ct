import CodeBlock from '../components/CodeBlock';
import { CSSArchitectureDiagram, FrameworkComparisonDiagram } from '../components/diagrams/Diagrams';
import { StyledButtonDemo, BootstrapDemo } from '../components/demos/Demos';

const accent = '#8b5cf6';

export const lecture8 = {
  id: 8,
  accent,
  icon: '🎨',
  title: 'Cascading Style Sheets',
  subtitle: 'CSS in React, Frameworks & Libraries',
  description: 'Master styling in React - from plain CSS to popular frameworks like Bootstrap and Material-UI.',
  topics: ['Inline Styles', 'CSS Modules', 'Styled Components', 'CSS Frameworks', 'Bootstrap & Material-UI'],
  duration: '45 min',
  slideCount: 8,
  slides: [
    // ---- SLIDE 0: HERO ----
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>🎨 Lecture 8 of 8</div>
            <h1>Cascading<br /><em style={{ color: accent }}>Style Sheets</em></h1>
            <p className="slide-hero-desc">
              Learn the different ways to style React applications - from basic CSS to powerful component libraries and frameworks.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['45 min', '8 slides', 'Styling'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'Inline Styles', desc: 'Quick styling directly', delay: '0.1s' },
                { title: 'CSS Modules', desc: 'Scoped styles', delay: '0.2s' },
                { title: 'Styled Components', desc: 'CSS-in-JS', delay: '0.3s' },
                { title: 'CSS Frameworks', desc: 'Bootstrap, Tailwind', delay: '0.4s' },
                { title: 'Material-UI', desc: 'React component library', delay: '0.5s' },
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

    // ---- SLIDE 1: Ways to Style in React ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Styling Options</div>
          <h2>How to style<br /><em style={{ fontStyle: 'italic', color: accent }}>React components</em></h2>
          <p className="subtitle">React supports multiple styling approaches. Choose based on your project needs and team preferences.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16, marginBottom: 24 }}>
            {[
              { method: 'Inline Styles', desc: 'Style prop with JavaScript object', icon: '📝' },
              { method: 'Regular CSS', desc: 'Separate .css files imported', icon: '📄' },
              { method: 'CSS Modules', desc: 'Scoped class names automatically', icon: '📦' },
              { method: 'Styled Components', desc: 'CSS-in-JS library', icon: '✨' },
              { method: 'Tailwind CSS', desc: 'Utility-first CSS framework', icon: '💨' },
              { method: 'Component Libraries', desc: 'Bootstrap, Material-UI, AntD', icon: '🧩' },
            ].map((item, i) => (
              <div key={i} style={{ padding: '16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <span style={{ fontSize: 18 }}>{item.icon}</span>
                  <div style={{ fontWeight: 600, fontSize: 14, color: accent }}>{item.method}</div>
                </div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ---- SLIDE 2: Inline Styles ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Inline Styles</div>
          <h2>Inline<br /><em style={{ fontStyle: 'italic', color: accent }}>styles</em></h2>
          <p className="subtitle">The quickest way to add styles. Pass a JavaScript object to the style prop.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Basic Inline Styles" code={`function Button() {
  const styles = {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer'
  };

  return (
    <button style={styles}>
      Click Me
    </button>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="Dynamic Styles" code={`function Button({ primary }) {
  const styles = {
    backgroundColor: primary ? '#007bff' : '#6c757d',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '5px',
    // Use conditional values
    opacity: primary ? 1 : 0.8,
    transform: primary ? 'scale(1.05)' : 'scale(1)'
  };

  return (
    <button style={styles}>
      {primary ? 'Primary' : 'Secondary'}
    </button>
  );
}`} />
            </div>
          </div>
          
          <div className="callout warning" style={{ marginTop: 16 }}>
            <span>⚠️</span>
            <span>Inline styles do not support pseudo-selectors (:hover, :focus) or media queries. Use for dynamic values only.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 3: CSS Modules ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>CSS Modules</div>
          <h2>CSS<br /><em style={{ fontStyle: 'italic', color: accent }}>Modules</em></h2>
          <p className="subtitle">CSS Modules automatically scope class names to prevent conflicts. No extra setup needed with Vite or Create React App.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Button.module.css" code={`.button {
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
}

.button:hover {
  background-color: #0056b3;
}

.button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`} />
            </div>
            <div>
              <CodeBlock title="Button.jsx" code={`import styles from './Button.module.css';

function Button({ children, disabled }) {
  return (
    <button 
      className={styles.button}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// Vite generates unique class names
// like Button_button__abc123
// Prevents style conflicts!`} />
            </div>
          </div>
          
          <div className="callout success" style={{ marginTop: 16 }}>
            <span>✅</span>
            <span>CSS Modules give you scoped styles with zero runtime overhead. Highly recommended for most projects.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 4: Styled Components ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Styled Components</div>
          <h2>Styled<br /><em style={{ fontStyle: 'italic', color: accent }}>Components</em></h2>
          <p className="subtitle">CSS-in-JS library that lets you write actual CSS in your JavaScript. Popular choice for component-level styles.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Basic Styled Component" code={`import styled from 'styled-components';

const Button = styled.button\`
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  
  &:hover {
    background-color: #0056b3;
  }
\`;

function App() {
  return <Button>Click Me</Button>;
}`} />
            </div>
            <div>
              <CodeBlock title="Dynamic Props" code={`import styled from 'styled-components';

const Button = styled.button\`
  background-color: \${props => 
    props.$primary ? '#007bff' : '#6c757d'
  };
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  font-size: \${props => props.$large ? '18px' : '14px'};
  
  &:hover {
    opacity: 0.9;
  }
\`;

function App() {
  return (
    <>
      <Button $primary>Primary</Button>
      <Button $large>Large</Button>
    </>
  );
}`} />
            </div>
          </div>
          
          <div className="callout info" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>Use transient props (starting with $) to pass props to styled-components without passing them to the underlying DOM element.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 5: CSS Frameworks ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Frameworks</div>
          <h2>CSS<br /><em style={{ fontStyle: 'italic', color: accent }}>Frameworks</em></h2>
          <p className="subtitle">Pre-built styling solutions that speed up development. Most popular options for React.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
            {[
              { name: 'Bootstrap', popularity: 'Very Popular', features: 'Grid, Components, Utilities', icon: '🔵' },
              { name: 'Tailwind CSS', popularity: 'Growing Fast', features: 'Utility-first, Customizable', icon: '💨' },
              { name: 'Material-UI', popularity: 'Popular', features: 'Material Design, Components', icon: '🎨' },
              { name: 'Ant Design', popularity: 'Enterprise', features: 'Business Components', icon: '🔶' },
              { name: 'Chakra UI', popularity: 'Growing', features: 'Accessible, Simple API', icon: '💜' },
              { name: 'Bulma', popularity: 'Moderate', features: 'No JS, Pure CSS', icon: '🟦' },
            ].map((fw, i) => (
              <div key={i} style={{ padding: '16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 20 }}>{fw.icon}</span>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{fw.name}</div>
                </div>
                <div style={{ fontSize: 11, color: accent, fontWeight: 600, marginBottom: 4 }}>{fw.popularity}</div>
                <div style={{ fontSize: 11, color: '#6b6860' }}>{fw.features}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // ---- SLIDE 6: Bootstrap in React ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Bootstrap</div>
          <h2>Using<br /><em style={{ fontStyle: 'italic', color: accent }}>Bootstrap</em></h2>
          <p className="subtitle">The most popular CSS framework. Install react-bootstrap or use Bootstrap classes directly.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Install Bootstrap" code={`# Install Bootstrap
npm install bootstrap

# Or use react-bootstrap (recommended)
npm install react-bootstrap bootstrap`} />
            </div>
            <div>
              <CodeBlock title="Using React Bootstrap" code={`import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function ProductCard({ product }) {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={product.image} />
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>
          {product.description}
        </Card.Text>
        <Button variant="primary">
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}`} />
            </div>
          </div>
          
          <div className="callout tip" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>react-bootstrap provides pre-built components that follow Bootstrap design patterns but work seamlessly with React.</span>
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
          <p className="subtitle">You now know multiple ways to style React applications. Choose what works best for your project.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { n: '01', title: 'Inline Styles', desc: 'Quick, dynamic styling.', color: '#8b5cf6' },
              { n: '02', title: 'CSS Modules', desc: 'Scoped, conflict-free.', color: '#0ea5e9' },
              { n: '03', title: 'Styled Components', desc: 'CSS-in-JS power.', color: '#10b981' },
              { n: '04', title: 'Bootstrap', desc: 'Popular framework.', color: '#f59e0b' },
              { n: '05', title: 'Tailwind CSS', desc: 'Utility-first approach.', color: '#0ea5e9' },
              { n: '06', title: 'Material-UI', desc: 'Component library.', color: '#e84545' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          
          <div style={{ padding: '20px 24px', background: accent + '08', border: '1px solid ' + accent + '25', borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Congratulations!</div>
            <div style={{ fontSize: 14, color: '#6b6860', marginTop: 8 }}>You have completed all 8 React lectures!</div>
          </div>
        </div>
      ),
    },
  ],
};
