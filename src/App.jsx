import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home           from './pages/Home';
import LectureViewer  from './pages/LectureViewer';

export default function App() {
  return (
    <BrowserRouter basename="/reactl_ct/">
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/lecture/:id"   element={<LectureViewer />} />
        <Route path="*" element={
          <div style={{ padding: 80, textAlign: 'center', fontFamily: 'Manrope, sans-serif' }}>
            <h2>Page not found</h2>
            <a href="/" style={{ color: '#8b5cf6', marginTop: 16, display: 'inline-block' }}>← Home</a>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
}
