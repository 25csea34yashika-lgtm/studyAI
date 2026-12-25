
import { useState } from 'react';
import './chat.css';

function Chatbot() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages(prev => [
      ...prev,
      { sender: 'user', text: userMessage }
    ]);

    setMessage('');
    setLoading(true);

    try {
      const response = await fetch(
        'http://localhost:5000/api/chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to get a reply.');
      }

      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: data.reply || 'No response received.'
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: 'Sorry! Unable to connect. Please check your backend.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([]);
  }

  return (
    <div className="chat-page">

      <div className="chat-header">
        <h1>🤖 AI Study Assistant</h1>
        <p>Ask me anything about your studies!</p>
        <button onClick={clearChat}>Clear Chat</button>
      </div>

      <div className="chat-box">

        {messages.length === 0 && (
          <div className="empty-chat">
            <h3>Welcome to StudyAI! 👋</h3>
            <p>
              Ask questions about Java, programming,
              mathematics or any subject.
            </p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            <strong>
              {msg.sender === 'user' ? 'You' : 'StudyAI'}
            </strong>

            <p>{msg.text}</p>
          </div>
        ))}

        {loading && (
          <div className="message bot">
            StudyAI is thinking...
          </div>
        )}

      </div>

      <div className="chat-input">

        <input
          type="text"
          placeholder="Ask your study question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendMessage();
          }}
        />

        <button onClick={sendMessage} disabled={loading}>
          {loading ? 'Sending...' : 'Send ➤'}
        </button>

      </div>

    </div>
  );
}

export default Chatbot;
