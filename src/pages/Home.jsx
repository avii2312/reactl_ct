import { useNavigate } from 'react-router-dom';
import { lecture1 } from '../data/lecture1';
import { lecture2 } from '../data/lecture2';
import { lecture3 } from '../data/lecture3';
import { lecture4 } from '../data/lecture4';
import { lecture5 } from '../data/lecture5';
import { lecture6 } from '../data/lecture6';
import { lecture7 } from '../data/lecture7';
import { lecture8 } from '../data/lecture8';

const LECTURES = [lecture1, lecture2, lecture3, lecture4, lecture5, lecture6, lecture7, lecture8];

const CARD_COLORS = {
  1: '#e84545',
  2: '#0ea5e9',
  3: '#10b981',
  4: '#8b5cf6',
  5: '#f59e0b',
  6: '#10b981',
  7: '#0ea5e9',
  8: '#8b5cf6',
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      {/* Nav */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="navbar-atom">⚛️</div>
          <div>
            <div className="navbar-title">React Lectures</div>
            <div className="navbar-sub">Visual Learning Series</div>
          </div>
        </div>
        <div className="navbar-tag">Beginner Friendly</div>
      </nav>

      {/* Hero */}
      <section className="home-hero">
        <div className="hero-eyebrow">
          <span>📚</span> React Fundamentals — 8 Visual Lectures
        </div>
        <h1 className="hero-title">
          Learn React<br />
          <em>the visual way.</em>
        </h1>
        <p className="hero-desc">
          8 complete lectures covering everything a beginner needs — from "what is React?" to hooks mastery. Every concept explained with diagrams, live demos, and real code.
        </p>

        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-num">8</span>
            <span className="hero-stat-label">Lectures</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">73</span>
            <span className="hero-stat-label">Slides</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">20+</span>
            <span className="hero-stat-label">Live Demos</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">6h</span>
            <span className="hero-stat-label">Content</span>
          </div>
        </div>
      </section>

      {/* Lecture Grid */}
      <section className="lectures-section">
        <div className="lectures-section-title">Choose a lecture to begin</div>

        <div className="lectures-grid">
          {LECTURES.map((lec) => (
            <button
              key={lec.id}
              className="lecture-card"
              style={{ '--card-color': CARD_COLORS[lec.id] }}
              onClick={() => navigate(`/lecture/${lec.id}`)}
            >
              <div className="card-number">LECTURE {String(lec.id).padStart(2, '0')}</div>

              <div className="card-icon-row">
                <div className="card-icon" style={{ background: `${CARD_COLORS[lec.id]}12`, border: `1px solid ${CARD_COLORS[lec.id]}25` }}>
                  {lec.icon}
                </div>
                <div className="card-arrow">→</div>
              </div>

              <div className="card-title">{lec.title}</div>
              <div style={{ fontSize: 12, color: CARD_COLORS[lec.id], fontFamily: 'JetBrains Mono', marginBottom: 8, fontWeight: 600 }}>
                {lec.subtitle}
              </div>
              <div className="card-desc">{lec.description}</div>

              <div className="card-topics">
                {lec.topics.map((t, i) => (
                  <span key={i} className="card-topic">{t}</span>
                ))}
              </div>

              <div className="card-meta">
                <div className="card-meta-item">⏱ {lec.duration}</div>
                <div className="card-meta-item">📄 {lec.slideCount} slides</div>
              </div>
            </button>
          ))}
        </div>

        {/* Feature highlights */}
        <div className="features-grid">
          {[
            { icon: '🖼️', title: 'Visual Diagrams', desc: 'Every concept illustrated with clear, animated SVG diagrams you can interact with.' },
            { icon: '⚡', title: 'Live Demos', desc: 'See state, props, and hooks in action with real running React components on the slide.' },
            { icon: '💻', title: 'Real Code', desc: 'Syntax-highlighted, copyable code examples you can paste directly into your project.' },
          ].map((f, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '28px 24px' }}>
              <div style={{ fontSize: 32, marginBottom: 10 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: '#6b6860', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer / Credits */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', borderTop: '1px solid #e5e5e5', marginTop: 40 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>
          Created by Avii
        </div>
        <div style={{ fontSize: 13, color: '#6b6860', marginBottom: 12 }}>
          <a 
            href="https://github.com/avii2312/react-lectures" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: '#8b5cf6', textDecoration: 'none' }}
          >
            View on GitHub ↗
          </a>
        </div>
        <div style={{ fontSize: 11, color: '#9ca3af' }}>
          © 2024 React Lectures
        </div>
      </footer>
    </div>
  );
}
