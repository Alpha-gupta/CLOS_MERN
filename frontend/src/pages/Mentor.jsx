// frontend/src/pages/Mentor.jsx
import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';

export default function Mentor() {
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Start with one greeting message
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hello! I am your CLOS Second Brain. Ask me about any concepts you have saved.' }
  ]);

  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    // 1. Add User Message to screen
    const userMsg = query;
    setMessages((prev) => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setIsTyping(true);

    // 2. Simulate AI thinking for 1.5 seconds (Mock RAG delay)
    setTimeout(() => {
      setMessages((prev) => [...prev, { 
        role: 'ai', 
        text: `Based on your notes, here is what I found regarding "${userMsg}": You previously noted that this involves understanding the core underlying mechanics. (This is a simulated response until we connect the Gemini API!)` 
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>AI Mentor (RAG)</h1>

      {/* Chat History Window */}
      <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '10px', padding: '20px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '20px' }}>
        
        {messages.map((msg, index) => (
          <div key={index} style={{ display: 'flex', gap: '15px', alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', backgroundColor: msg.role === 'user' ? '#eff6ff' : '#f1f5f9', padding: '15px', borderRadius: '10px', maxWidth: '80%' }}>
            {msg.role === 'ai' && <Bot color="#475569" style={{ minWidth: '24px' }} />}
            <p style={{ margin: 0, lineHeight: '1.5' }}>{msg.text}</p>
            {msg.role === 'user' && <User color="#2563eb" style={{ minWidth: '24px' }} />}
          </div>
        ))}

        {/* Loading Spinner when AI is "thinking" */}
        {isTyping && (
          <div style={{ display: 'flex', gap: '15px', alignSelf: 'flex-start', backgroundColor: '#f1f5f9', padding: '15px', borderRadius: '10px' }}>
            <Loader2 className="animate-spin" color="#94a3b8" />
            <span style={{ color: '#94a3b8' }}>Searching your knowledge base...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px' }}>
        <input 
          type="text" placeholder="Ask your second brain..." 
          value={query} onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: '15px', fontSize: '16px', borderRadius: '10px', border: '1px solid #cbd5e1' }}
          disabled={isTyping}
        />
        <button type="submit" disabled={isTyping} style={{ padding: '15px 25px', backgroundColor: isTyping ? '#94a3b8' : '#0f172a', color: 'white', border: 'none', borderRadius: '10px', cursor: isTyping ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Send size={20} /> Ask
        </button>
      </form>
    </div>
  );
}