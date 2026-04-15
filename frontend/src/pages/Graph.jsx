// frontend/src/pages/Graph.jsx
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { Network } from 'lucide-react';

// Hardcoded Mock Data (Until we connect MongoDB)
const initialNodes = [
  { 
    id: '1', 
    position: { x: 250, y: 50 }, 
    data: { label: 'LeetCode 146: LRU Cache' },
    style: { background: '#eff6ff', border: '2px solid #3b82f6', borderRadius: '8px', padding: '15px', fontWeight: 'bold' } 
  },
  { 
    id: '2', 
    position: { x: 100, y: 200 }, 
    data: { label: 'OS: Page Replacement' },
    style: { background: '#fefce8', border: '2px solid #eab308', borderRadius: '8px', padding: '15px' } 
  },
  { 
    id: '3', 
    position: { x: 400, y: 200 }, 
    data: { label: 'Data Structures: Hash Map & Doubly Linked List' },
    style: { background: '#f0fdf4', border: '2px solid #22c55e', borderRadius: '8px', padding: '15px' } 
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true, style: { stroke: '#94a3b8', strokeWidth: 2 } },
  { id: 'e1-3', source: '1', target: '3', animated: true, style: { stroke: '#94a3b8', strokeWidth: 2 } },
];

export default function Graph() {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Network size={32} color="#0ea5e9" />
          <h1 style={{ fontSize: '2rem', margin: 0 }}>Neural Graph</h1>
        </div>
        <div style={{ padding: '8px 15px', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '20px', fontSize: '14px', fontWeight: 'bold' }}>
          Simulation Mode
        </div>
      </div>

      {/* The Actual Interactive Canvas */}
      <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        <ReactFlow nodes={initialNodes} edges={initialEdges} fitView>
          <Background color="#cbd5e1" gap={16} />
          <Controls />
          <MiniMap nodeStrokeColor="#94a3b8" nodeColor="#e2e8f0" />
        </ReactFlow>
      </div>
    </div>
  );
}