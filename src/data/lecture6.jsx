import CodeBlock from '../components/CodeBlock';
import { ControlledInputDiagram, FormStateDiagram } from '../components/diagrams/Diagrams';
import { FormDemo, ValidationDemo } from '../components/demos/Demos';

const accent = '#10b981';

export const lecture6 = {
  id: 6,
  accent,
  icon: '📝',
  title: 'Working with Forms',
  subtitle: 'Controlled components, validation & submission',
  description: 'Master form handling in React - from simple inputs to complex forms with validation.',
  topics: ['Controlled Components', 'Handling Form Input', 'Submitting Forms', 'Form Validation', 'Form Libraries'],
  duration: '50 min',
  slideCount: 9,
  slides: [
    // ---- SLIDE 0: HERO ----
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>📝 Lecture 6 of 8</div>
            <h1>Working with<br /><em style={{ color: accent }}>Forms</em></h1>
            <p className="slide-hero-desc">
              Forms are at the heart of every web app. Learn how to build powerful, validated forms with React's controlled component pattern.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['50 min', '9 slides', 'Intermediate'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'Controlled Components', desc: 'State drives the input', delay: '0.1s' },
                { title: 'Single Source of Truth', desc: 'React state = form data', delay: '0.2s' },
                { title: 'Handling Input', desc: 'onChange event', delay: '0.3s' },
                { title: 'Form Submission', desc: 'onSubmit handler', delay: '0.4s' },
                { title: 'Validation', desc: 'Client-side checks', delay: '0.5s' },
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

    // ---- SLIDE 1: Controlled Components ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Controlled Components</div>
          <h2>What are<br /><em style={{ fontStyle: 'italic', color: accent }}>controlled components?</em></h2>
          <p className="subtitle">A controlled component is an input form element whose value is controlled by React state. The form data is handled by a React component.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Uncontrolled (traditional)" code={`// Value is managed by DOM
function MyForm() {
  function handleSubmit(e) {
    e.preventDefault();
    const value = e.target.elements.name.value;
    console.log(value);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" />
      <button type="submit">Submit</button>
    </form>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="Controlled (React way)" code={`// Value is managed by React state
function MyForm() {
  const [name, setName] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    console.log(name); // Already in state!
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}`} />
            </div>
          </div>
          
          <div className="callout info" style={{ marginTop: 24 }}>
            <span>💡</span>
            <span>Controlled components give you <strong>complete control</strong> over the input value. You can transform, validate, or disable the input before it updates state.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 2: Basic Form Handling ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Basic Form</div>
          <h2>Building a<br /><em style={{ fontStyle: 'italic', color: accent }}>simple form</em></h2>
          <p className="subtitle">Handle multiple inputs by using a single state object. This scales well as forms grow.</p>
          
          <CodeBlock title="Contact Form Example" code={`function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log('Form submitted:', formData);
  }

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
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Your email"
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Your message"
      />
      <button type="submit">Send</button>
    </form>
  );
}`} maxHeight={320} />
        </div>
      ),
    },

    // ---- SLIDE 3: Handling Different Input Types ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Input Types</div>
          <h2>All form elements<br /><em style={{ fontStyle: 'italic', color: accent }}>in React</em></h2>
          <p className="subtitle">React handles every HTML form element the same way - with controlled components.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {[
              { element: '<input>', example: 'type="text", type="email", type="password"' },
              { element: '<textarea>', example: 'Multi-line text input' },
              { element: '<select>', example: 'Dropdown selection' },
              { element: '<input type="checkbox">', example: 'Boolean toggle' },
              { element: '<input type="radio">', example: 'Mutually exclusive options' },
              { element: '<input type="file">', example: 'File upload' },
            ].map((item, i) => (
              <div key={i} style={{ padding: '16px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10 }}>
                <code style={{ fontFamily: 'JetBrains Mono', fontSize: 14, color: accent, fontWeight: 600, display: 'block', marginBottom: 6 }}>{item.element}</code>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{item.example}</div>
              </div>
            ))}
          </div>
          
          <div className="callout tip" style={{ marginTop: 20 }}>
            <span>💡</span>
            <span>All form elements in React accept <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>value</code> and <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>onChange</code> props.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 4: Checkbox and Radio ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Special Cases</div>
          <h2>Checkboxes & Radio<br /><em style={{ fontStyle: 'italic', color: accent }}>buttons</em></h2>
          <p className="subtitle">Checkboxes and radio buttons need special handling because their values work differently.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Checkbox (boolean)" code={`function Newsletter() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <label>
      <input
        type="checkbox"
        checked={subscribed}
        onChange={(e) => setSubscribed(e.target.checked)}
      />
      Subscribe to newsletter
    </label>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="Radio buttons" code={`function PaymentMethod() {
  const [method, setMethod] = useState('card');

  return (
    <div>
      <label>
        <input
          type="radio"
          name="payment"
          value="card"
          checked={method === 'card'}
          onChange={(e) => setMethod(e.target.value)}
        />
        Credit Card
      </label>
      <label>
        <input
          type="radio"
          name="payment"
          value="paypal"
          checked={method === 'paypal'}
          onChange={(e) => setMethod(e.target.value)}
        />
        PayPal
      </label>
    </div>
  );
}`} />
            </div>
          </div>
          
          <div className="callout info" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>Use <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>checked</code> (not <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>value</code>) for checkboxes and radio buttons.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 5: Form Submission ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Submission</div>
          <h2>Handling<br /><em style={{ fontStyle: 'italic', color: accent }}>form submission</em></h2>
          <p className="subtitle">The onSubmit handler is where all the magic happens. Prevent default behavior and process the data.</p>
          
          <CodeBlock title="Form with Submission" code={`function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault(); // Stop page reload!
    setIsSubmitting(true);

    try {
      const response = await loginUser({ email, password });
      console.log('Success:', response);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}`} maxHeight={300} />
          
          <div className="callout success" style={{ marginTop: 16 }}>
            <span>✅</span>
            <span>Always use <code style={{ fontFamily: 'JetBrains Mono', fontSize: 12 }}>e.preventDefault()</code> to stop the default form submission that reloads the page.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 6: Form Validation ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Validation</div>
          <h2>Form<br /><em style={{ fontStyle: 'italic', color: accent }}>validation</em></h2>
          <p className="subtitle">Validate user input before submission. Show helpful error messages to guide users.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Basic Validation" code={`function RegisterForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  function validate() {
    const newErrors = {};
    
    if (!formData.email.includes('@')) {
      newErrors.email = 'Invalid email address';
    }
    if (formData.password.length < 8) {
      newErrors.password = 'Password must be 8+ characters';
    }
    
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    
    // Submit the form...
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      {errors.email && <span className="error">{errors.email}</span>}
      
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
      />
      {errors.password && <span className="error">{errors.password}</span>}
      
      <button type="submit">Register</button>
    </form>
  );
}`} />
            </div>
            <div>
              <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: '#9e9c97', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Validation Types
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { type: 'Required', example: '<input required />', desc: 'HTML5 built-in' },
                  { type: 'Pattern', example: 'pattern="[A-Za-z]{3}"', desc: 'Regex validation' },
                  { type: 'Type', example: 'type="email"', desc: 'Browser checks format' },
                  { type: 'Custom', example: 'validate() function', desc: 'Your own logic' },
                ].map((v, i) => (
                  <div key={i} style={{ padding: '12px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 8 }}>
                    <div style={{ fontWeight: 600, fontSize: 13, color: accent }}>{v.type}</div>
                    <code style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: '#6b6860', display: 'block', marginTop: 4 }}>{v.example}</code>
                    <div style={{ fontSize: 11, color: '#9e9c97', marginTop: 4 }}>{v.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 7: Real-time Validation ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Real-time</div>
          <h2>Validate on<br /><em style={{ fontStyle: 'italic', color: accent }}>input change</em></h2>
          <p className="subtitle">Show validation errors as the user types, not just on submit. This provides better UX.</p>
          
          <CodeBlock title="Real-time Validation" code={`function SignupForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: ''
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});

  // Validate on every change
  function validate(field, value) {
    if (field === 'username') {
      if (value.length < 3) return 'Min 3 characters';
      if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Alphanumeric only';
    }
    if (field === 'email') {
      if (!value.includes('@')) return 'Invalid email';
    }
    return '';
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Validate as user types (if already touched)
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  }

  return (
    <form>
      <input
        name="username"
        value={formData.username}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.username && errors.username && (
        <span className="error">{errors.username}</span>
      )}
      
      <input
        name="email"
        value={formData.email}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {touched.email && errors.email && (
        <span className="error">{errors.email}</span>
      )}
    </form>
  );
}`} maxHeight={350} />
        </div>
      ),
    },

    // ---- SLIDE 8: Summary ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Summary</div>
          <h2>What we<br /><em style={{ fontStyle: 'italic', color: accent }}>covered</em></h2>
          <p className="subtitle">Forms are essential. You now know how to build them the React way.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { n: '01', title: 'Controlled Components', desc: 'State drives input values.', color: '#10b981' },
              { n: '02', title: 'Single State Object', desc: 'Manage all fields together.', color: '#0ea5e9' },
              { n: '03', title: 'onChange Handler', desc: 'Update state on input.', color: '#f59e0b' },
              { n: '04', title: 'onSubmit', desc: 'Handle form submission.', color: '#8b5cf6' },
              { n: '05', title: 'preventDefault()', desc: 'Stop page reload.', color: '#e84545' },
              { n: '06', title: 'Validation', desc: 'Validate before submit.', color: '#10b981' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          
          <div style={{ padding: '20px 24px', background: `${accent}08`, border: `1px solid ${accent}25`, borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP — Lecture 7</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Lists and Keys</div>
          </div>
        </div>
      ),
    },
  ],
};
