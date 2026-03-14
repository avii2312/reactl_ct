import CodeBlock from '../components/CodeBlock';
import { ListRenderingDiagram, VirtualDOMDiffingDiagram } from '../components/diagrams/Diagrams';
import { TodoListDemo, UserListDemo } from '../components/demos/Demos';

const accent = '#0ea5e9';

export const lecture7 = {
  id: 7,
  accent,
  icon: '📋',
  title: 'Lists and Keys',
  subtitle: 'Rendering lists, Using map() & Understanding keys',
  description: 'Learn how to render dynamic lists in React, understand the key prop, and avoid common pitfalls.',
  topics: ['Rendering Lists', 'Using map()', 'The Key Prop', 'Why Keys Matter', 'Index as Key - When NOT to'],
  duration: '40 min',
  slideCount: 8,
  slides: [
    // ---- SLIDE 0: HERO ----
    {
      type: 'hero',
      render: () => (
        <div className="slide-hero">
          <div className="slide-hero-left fade-up">
            <div className="slide-eyebrow" style={{ '--accent': accent }}>📋 Lecture 7 of 8</div>
            <h1>Lists<br /><em style={{ color: accent }}>& Keys</em></h1>
            <p className="slide-hero-desc">
              Most React apps need to display collections of elements. Learn how to render lists efficiently and why keys are crucial for performance.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['40 min', '8 slides', 'Core Skills'].map((t, i) => (
                <span key={i} style={{ fontFamily: 'JetBrains Mono', fontSize: 11, padding: '5px 12px', background: '#f8f7f4', border: '1px solid #e8e4dc', borderRadius: 99, color: '#6b6860' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="slide-hero-right">
            <div className="slide-hero-bullets">
              {[
                { title: 'map() Method', desc: 'Transform arrays to JSX', delay: '0.1s' },
                { title: 'Render Lists', desc: 'Display dynamic data', delay: '0.2s' },
                { title: 'Key Prop', desc: 'Unique identifiers', delay: '0.3s' },
                { title: 'Reconciliation', desc: 'How React updates lists', delay: '0.4s' },
                { title: 'Index as Key', desc: 'When to avoid it', delay: '0.5s' },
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

    // ---- SLIDE 1: Rendering Lists ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Rendering Lists</div>
          <h2>How to render<br /><em style={{ fontStyle: 'italic', color: accent }}>lists in React</em></h2>
          <p className="subtitle">Use the JavaScript map() method to transform an array into a list of JSX elements.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Data: Array of fruits" code={`const fruits = [
  'Apple',
  'Banana',
  'Cherry',
  'Date',
  'Elderberry'
];`} />
            </div>
            <div>
              <CodeBlock title="Component: Render the list" code={`function FruitList() {
  const fruits = ['Apple', 'Banana', 'Cherry'];

  return (
    <ul>
      {fruits.map(fruit => (
        <li>{fruit}</li>
      ))}
    </ul>
  );
}

// Output:
// <ul>
//   <li>Apple</li>
//   <li>Banana</li>
//   <li>Cherry</li>
// </ul>`} />
            </div>
          </div>
          
          <div className="callout info" style={{ marginTop: 24 }}>
            <span>💡</span>
            <span>map() is the most common way to render lists in React. It transforms each element in an array into JSX.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 2: Rendering Objects in Lists ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Objects</div>
          <h2>Rendering objects<br /><em style={{ fontStyle: 'italic', color: accent }}>in lists</em></h2>
          <p className="subtitle">In real apps, you will render arrays of objects. Access object properties inside map().</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Array of objects" code={`const users = [
  { id: 1, name: 'Alice', role: 'Admin' },
  { id: 2, name: 'Bob', role: 'User' },
  { id: 3, name: 'Charlie', role: 'User' }
];`} />
            </div>
            <div>
              <CodeBlock title="Render with object properties" code={`function UserList() {
  const users = [
    { id: 1, name: 'Alice', role: 'Admin' },
    { id: 2, name: 'Bob', role: 'User' }
  ];

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          <strong>{user.name}</strong>
          <span> - {user.role}</span>
        </li>
      ))}
    </ul>
  );
}`} />
            </div>
          </div>
          
          <div className="callout tip" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>Always use unique identifiers (like id) from your data, not array indices, when available.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 3: The Key Prop ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Keys</div>
          <h2>What is<br /><em style={{ fontStyle: 'italic', color: accent }}>the key prop?</em></h2>
          <p className="subtitle">Keys help React identify which items have changed, been added, or removed. They are essential for efficient list rendering.</p>
          
          <CodeBlock title="Without vs With Keys" code={`// WRONG: Without Key - React gets confused
function BadList() {
  return (
    <ul>
      {items.map(item => (
        <li>{item.name}</li>
      ))}
    </ul>
  );
}

// CORRECT: With Key - React tracks each item
function GoodList() {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          {item.name}
        </li>
      ))}
    </ul>
  );
}

// Keys help React perform reconciliation
// - Identify which items changed
// - Reuse existing DOM nodes
// - Maintain component state correctly`} maxHeight={280} />
          
          <div className="callout warning" style={{ marginTop: 20 }}>
            <span>⚠️</span>
            <span>Keys must be unique among siblings. Use database IDs when available.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 4: Why Keys Matter ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Reconciliation</div>
          <h2>Why keys<br /><em style={{ fontStyle: 'italic', color: accent }}>actually matter</em></h2>
          <p className="subtitle">React uses a diffing algorithm to compare the old and new DOM. Keys make this efficient.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 12, color: '#ef4444' }}>Without Keys (Problem)</div>
              <CodeBlock title="Before" code={`[
  <li>Apple</li>,
  <li>Banana</li>,
  <li>Cherry</li>
]`} />
              <div style={{ marginTop: 8 }}>Reorder items</div>
              <CodeBlock title="After" code={`[
  <li>Cherry</li>,
  <li>Apple</li>,
  <li>Banana</li>
]`} />
              <div style={{ marginTop: 8, fontSize: 12, color: '#6b6860' }}>
                React sees: All changed - Re-renders everything
              </div>
            </div>
            
            <div>
              <div style={{ fontWeight: 600, marginBottom: 12, color: '#10b981' }}>With Keys (Solution)</div>
              <CodeBlock title="Before" code={`[
  <li key="1">Apple</li>,
  <li key="2">Banana</li>,
  <li key="3">Cherry</li>
]`} />
              <div style={{ marginTop: 8 }}>Reorder items</div>
              <CodeBlock title="After" code={`[
  <li key="3">Cherry</li>,
  <li key="1">Apple</li>,
  <li key="2">Banana</li>
]`} />
              <div style={{ marginTop: 8, fontSize: 12, color: '#6b6860' }}>
                React sees: Same items, just moved - Reuses DOM nodes
              </div>
            </div>
          </div>
          
          <div className="callout success">
            <span>✅</span>
            <span>Keys enable React to update only what changed, resulting in much better performance, especially with large lists.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 5: Index as Key ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Index as Key</div>
          <h2>When NOT to use<br /><em style={{ fontStyle: 'italic', color: accent }}>array index as key</em></h2>
          <p className="subtitle">Using array index as a key seems convenient, but it can cause serious bugs in dynamic lists.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="Using Index (PROBLEMATIC)" code={`function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build app' }
  ]);

  function addTodo() {
    const newTodos = [
      { id: 3, text: 'New task' },
      ...todos  // Prepend!
    ];
    setTodos(newTodos);
  }

  return (
    <ul>
      {todos.map((todo, index) => (
        // Using index as key
        <li key={index}>
          <input defaultValue={todo.text} />
        </li>
      ))}
    </ul>
  );
}

// Problem: When items are added/removed
// or reordered, indices change and
// React gets confused about what changed`} />
            </div>
            <div>
              <CodeBlock title="Using ID (CORRECT)" code={`function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React' },
    { id: 2, text: 'Build app' }
  ]);

  function addTodo() {
    const newTodos = [
      { id: 3, text: 'New task' },
      ...todos
    ];
    setTodos(newTodos);
  }

  return (
    <ul>
      {todos.map(todo => (
        // Using unique ID as key
        <li key={todo.id}>
          <input defaultValue={todo.text} />
        </li>
      ))}
    </ul>
  );
}

// Works correctly: React tracks items
// by their unique IDs regardless of
// their position in the array`} />
            </div>
          </div>
          
          <div className="callout warning" style={{ marginTop: 20 }}>
            <span>⚠️</span>
            <span>Only use index as key when: (1) items have no unique ID, (2) list is static (never reordered/filtered), (3) items will not be modified.</span>
          </div>
        </div>
      ),
    },

    // ---- SLIDE 6: Keys in Components ----
    {
      type: 'content',
      render: () => (
        <div className="slide-content fade-up">
          <div className="slide-tag" style={{ '--accent': accent }}>Components</div>
          <h2>Keys in<br /><em style={{ fontStyle: 'italic', color: accent }}>child components</em></h2>
          <p className="subtitle">When rendering a list of components, the key should be on the component itself, not inside it.</p>
          
          <div className="two-col">
            <div>
              <CodeBlock title="WRONG - Key inside component" code={`function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <UserCard 
          name={user.name}
          // KEY SHOULD NOT BE HERE
          // unless UserCard accepts it
        />
      ))}
    </div>
  );
}`} />
            </div>
            <div>
              <CodeBlock title="CORRECT - Key on component" code={`function UserList({ users }) {
  return (
    <div>
      {users.map(user => (
        <UserCard 
          key={user.id}
          name={user.name}
          email={user.email}
        />
      ))}
    </div>
  );
}

// Key is a special prop that React
// uses for reconciliation. It must be
// at the top level of the mapped element`} />
            </div>
          </div>
          
          <div className="callout tip" style={{ marginTop: 16 }}>
            <span>💡</span>
            <span>Remember: key is not passed to your component as a prop. If you need it inside, use a different prop name like userId.</span>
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
          <p className="subtitle">Lists and keys are fundamental to React. Master them for performant apps.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
            {[
              { n: '01', title: 'map() Method', desc: 'Transform array to JSX elements.', color: '#0ea5e9' },
              { n: '02', title: 'Key Prop', desc: 'Unique identifier for each item.', color: '#10b981' },
              { n: '03', title: 'Reconciliation', desc: 'React uses keys to optimize updates.', color: '#f59e0b' },
              { n: '04', title: 'Use IDs', desc: 'Prefer unique IDs over indices.', color: '#8b5cf6' },
              { n: '05', title: 'Index Only', desc: 'Use index when list is static.', color: '#e84545' },
              { n: '06', title: 'Component Keys', desc: 'Key goes on the outer element.', color: '#0ea5e9' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '18px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 12 }}>
                <div style={{ fontFamily: 'JetBrains Mono', fontSize: 10, color: s.color, fontWeight: 700, marginBottom: 8 }}>{s.n}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 12, color: '#6b6860' }}>{s.desc}</div>
              </div>
            ))}
          </div>
          
          <div style={{ padding: '20px 24px', background: accent + '08', border: '1px solid ' + accent + '25', borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontFamily: 'JetBrains Mono', fontSize: 11, color: accent, marginBottom: 6 }}>NEXT UP - Lecture 8</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 700 }}>Cascading Style Sheets</div>
          </div>
        </div>
      ),
    },
  ],
};
