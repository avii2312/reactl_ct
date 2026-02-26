import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { lecture1 } from '../data/lecture1';
import { lecture2 } from '../data/lecture2';
import { lecture3 } from '../data/lecture3';
import { lecture4 } from '../data/lecture4';

const LECTURES = { 1: lecture1, 2: lecture2, 3: lecture3, 4: lecture4 };

export default function LectureViewer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lectureId = parseInt(id, 10);
  const lecture = LECTURES[lectureId];

  const [slide, setSlide] = useState(0);
  const [showHint, setShowHint] = useState(true);

  const total = lecture?.slides.length || 0;
  const progress = ((slide + 1) / total) * 100;

  useEffect(() => {
    setSlide(0);
    setShowHint(true);
    window.scrollTo(0, 0);
  }, [lectureId]);

  useEffect(() => {
    const timer = setTimeout(() => setShowHint(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const goNext = useCallback(() => {
    if (slide < total - 1) { setSlide(s => s + 1); window.scrollTo(0, 0); }
  }, [slide, total]);

  const goPrev = useCallback(() => {
    if (slide > 0) { setSlide(s => s - 1); window.scrollTo(0, 0); }
  }, [slide]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Space') {
        e.preventDefault();
        goNext();
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      }
      if (e.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, navigate]);

  if (!lecture) {
    return (
      <div style={{ padding: 60, textAlign: 'center' }}>
        <h2>Lecture not found</h2>
        <button onClick={() => navigate('/')} style={{ marginTop: 16, padding: '10px 20px', cursor: 'pointer', fontFamily: 'Manrope, sans-serif' }}>
          ← Back
        </button>
      </div>
    );
  }

  const currentSlide = lecture.slides[slide];
  const accent = lecture.accent;

  // Prev/Next lectures
  const prevLecture = LECTURES[lectureId - 1];
  const nextLecture = LECTURES[lectureId + 1];

  return (
    <div className="lecture-viewer" style={{ '--accent': accent }}>
      {/* Top bar */}
      <div className="lecture-topbar">
        <button className="topbar-back" onClick={() => navigate('/')}>
          ← All Lectures
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>{lecture.icon}</span>
          <span className="topbar-title">{lecture.title}</span>
        </div>

        {/* Slide dots */}
        <div className="topbar-center">
          {lecture.slides.map((_, i) => (
            <button
              key={i}
              className={`slide-dot ${i === slide ? 'active' : ''}`}
              style={{ '--accent': accent }}
              onClick={() => { setSlide(i); window.scrollTo(0, 0); }}
              title={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Nav */}
        <div className="topbar-nav">
          <button className="nav-btn" onClick={goPrev} disabled={slide === 0} title="Previous (←)">‹</button>
          <span className="topbar-counter">{slide + 1} / {total}</span>
          <button
            className={`nav-btn ${slide < total - 1 ? 'primary' : ''}`}
            style={{ '--accent': accent }}
            onClick={slide < total - 1 ? goNext : nextLecture ? () => { navigate(`/lecture/${lectureId + 1}`); } : () => navigate('/')}
            title="Next (→)"
          >
            {slide < total - 1 ? '›' : nextLecture ? '→' : '⌂'}
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="slide-progress">
        <div className="slide-progress-fill" style={{ width: `${progress}%`, background: accent }} />
      </div>

      {/* Slide content */}
      <div className="slide-area">
        {currentSlide?.render()}

        {/* Bottom nav for last slide */}
        {slide === total - 1 && (
          <div style={{ padding: '24px 72px 48px', display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            {prevLecture && (
              <button
                onClick={() => navigate(`/lecture/${lectureId - 1}`)}
                style={{ padding: '12px 24px', background: '#fff', border: '1px solid #e8e4dc', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontFamily: 'Manrope, sans-serif', fontWeight: 600, color: '#6b6860', display: 'flex', alignItems: 'center', gap: 8 }}
              >
                ← {prevLecture.icon} {prevLecture.title}
              </button>
            )}
            {nextLecture && (
              <button
                onClick={() => navigate(`/lecture/${lectureId + 1}`)}
                style={{ padding: '12px 28px', background: accent, border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontFamily: 'Manrope, sans-serif', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}
              >
                {nextLecture.icon} {nextLecture.title} →
              </button>
            )}
            {!nextLecture && (
              <button
                onClick={() => navigate('/')}
                style={{ padding: '12px 28px', background: accent, border: 'none', borderRadius: 10, cursor: 'pointer', fontSize: 14, fontFamily: 'Manrope, sans-serif', fontWeight: 700, color: '#fff' }}
              >
                ⌂ Back to Home
              </button>
            )}
          </div>
        )}
      </div>

      {/* Keyboard hint */}
      {showHint && (
        <div className="kbd-hint">
          <kbd>←</kbd> <kbd>→</kbd> to navigate slides &nbsp;·&nbsp; <kbd>Esc</kbd> to exit
        </div>
      )}
    </div>
  );
}
