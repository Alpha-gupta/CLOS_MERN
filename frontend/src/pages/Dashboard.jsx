// frontend/src/pages/Dashboard.jsx
import { Activity, Flame, BookOpen, AlertTriangle } from 'lucide-react';

export default function Dashboard() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>Command Center</h1>

      {/* Top Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
        <StatCard icon={<Flame color="#ef4444" />} title="Current Streak" value="12 Days" />
        <StatCard icon={<BookOpen color="#3b82f6" />} title="Total Nodes" value="148" />
        <StatCard icon={<Activity color="#10b981" />} title="Revisions Due" value="5" />
      </div>

      {/* Fake GitHub Heatmap Area */}
      <div style={cardStyle}>
        <h3 style={{ marginBottom: '15px' }}>Activity Intelligence</h3>
        <div style={{ width: '100%', height: '150px', backgroundColor: '#f1f5f9', borderRadius: '5px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>
          [GitHub-Style Heatmap will render here]
        </div>
      </div>

      {/* Alerts Area */}
      <div style={{ ...cardStyle, marginTop: '20px', borderLeft: '4px solid #f59e0b' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#b45309', fontWeight: 'bold' }}>
          <AlertTriangle size={20} />
          <p>System Alert: Weakness Detected</p>
        </div>
        <p style={{ marginTop: '10px', color: '#475569' }}>You marked your last 3 Dynamic Programming problems as Difficulty 8+. Recommend targeted revision.</p>
      </div>
    </div>
  );
}

// Reusable mini-component for stats
const StatCard = ({ icon, title, value }) => (
  <div style={cardStyle}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#64748b', marginBottom: '10px' }}>
      {icon} <span>{title}</span>
    </div>
    <h2 style={{ fontSize: '1.8rem', margin: 0 }}>{value}</h2>
  </div>
);

const cardStyle = { backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' };