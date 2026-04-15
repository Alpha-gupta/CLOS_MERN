import { useState } from 'react';

export default function Capture() {
  const [formData, setFormData] = useState({ title: '', domain: 'LeetCode', difficulty: 5, content: '' });

  const handleSimulatedSave = (e) => {
    e.preventDefault();
    console.log("Data ready for MongoDB tomorrow:", formData);
    alert("Note Captured! (Check browser console)");
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>Capture Terminal</h1>
      
      <form onSubmit={handleSimulatedSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px', backgroundColor: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
        
        <input 
          type="text" placeholder="Title (e.g., Two Sum on LeetCode)" 
          value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
          style={inputStyle} required 
        />

        <div style={{ display: 'flex', gap: '20px' }}>
          <select 
            value={formData.domain} onChange={(e) => setFormData({...formData, domain: e.target.value})}
            style={{ ...inputStyle, flex: 1 }}
          >
            <option>LeetCode</option>
            <option>System Design</option>
            <option>Core CS Theory</option>
          </select>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <label>Difficulty: {formData.difficulty}/10</label>
            <input 
              type="range" min="1" max="10" 
              value={formData.difficulty} onChange={(e) => setFormData({...formData, difficulty: e.target.value})}
              style={{ flex: 1 }}
            />
          </div>
        </div>

        <textarea 
          placeholder="Write your note here. What did you learn? What was the trick?" 
          value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})}
          style={{ ...inputStyle, minHeight: '200px', resize: 'vertical' }} required 
        />

        <button type="submit" style={{ padding: '15px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
          Simulate Save
        </button>
      </form>
    </div>
  );
}

const inputStyle = { padding: '12px', fontSize: '16px', border: '1px solid #e2e8f0', borderRadius: '5px' };