import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { PenSquare, Network, BarChart3, Bot } from 'lucide-react';
import Capture from './pages/Capture';
import Graph from './pages/Graph';
import Dashboard from './pages/Dashboard';
import Mentor from './pages/Mentor';

export default function App() {
  return (
    <Router>
      <div style={{ display: 'flex', height: '100vh', backgroundColor: '#f8fafc', fontFamily: 'system-ui, sans-serif' }}>
        
        {/* SIDEBAR */}
        <nav style={{ width: '250px', backgroundColor: '#1e293b', color: 'white', padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ color: '#38bdf8', marginBottom: '20px' }}>CLOS</h2>
          
          <Link to="/" style={linkStyle}><PenSquare size={20} /> Capture Terminal</Link>
          <Link to="/graph" style={linkStyle}><Network size={20} /> Neural Graph</Link>
          <Link to="/dashboard" style={linkStyle}><BarChart3 size={20} /> Command Center</Link>
          <Link to="/mentor" style={linkStyle}><Bot size={20} /> AI Mentor</Link>
        </nav>

        {/* MAIN CONTENT AREA */}
        <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
          <Routes>
            <Route path="/" element={<Capture />} />
            <Route path="/graph" element={<Graph />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/mentor" element={<Mentor />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}

const linkStyle = {
  color: '#cbd5e1', 
  textDecoration: 'none', 
  display: 'flex', 
  alignItems: 'center', 
  gap: '10px',
  fontSize: '16px',
  padding: '10px',
  borderRadius: '5px',
  transition: '0.2s'
};