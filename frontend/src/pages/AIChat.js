import React, { useState } from 'react';
import './AIChat.css';

function AIChat() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setError('');
    const userMessage = { from: 'user', text: input };
    setMessages((msgs) => [...msgs, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage.text }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setMessages((msgs) => [...msgs, { from: 'ai', text: data.response }]);
    } catch (err) {
      setError('Error connecting to AI server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="aichat-page">
      <header className="aichat-header">
        <h2>AI Career Chat</h2>
        <p>Ask anything about careers, colleges, or scholarships in Kashmir.</p>
      </header>

      <section className="aichat-chatbox">
        <div className="aichat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`aichat-message ${msg.from}`}>
              {msg.text}
            </div>
          ))}
          {loading && <div className="aichat-message ai">Thinking...</div>}
          {error && <div className="aichat-message ai error">{error}</div>}
        </div>

        <form className="aichat-form" onSubmit={sendMessage}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your question..."
            disabled={loading}
          />
          <button type="submit" disabled={loading || !input.trim()}>
            Send
          </button>
        </form>
      </section>
    </div>
  );
}

export default AIChat;
