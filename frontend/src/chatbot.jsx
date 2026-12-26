
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './chat.css';

function Chatbot() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    const userMessage = message.trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { text: userMessage, sender: 'user' }
    ]);

    setMessage('');
    setLoading(true);

    try {
      const response = await fetch(
        'https://studyai-backend-9amq.onrender.com/api/chat',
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
        throw new Error(data.error || 'Unable to get response');
      }

      setMessages((prev) => [
        ...prev,
        {
          text: data.reply,
          sender: 'bot'
        }
      ]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          text: 'Sorry! Something went wrong. Please try again.',
          sender: 'bot'
        }
      ]);

      console.error('Chat error:', error);

    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setMessage('');
  };

  return (
    <div className="chat-page">

      <div className="chat-header">
        <h1>🤖 AI Study Assistant</h1>
        <p>Ask me anything about your studies!</p>

        <button onClick={clearChat}>
          Clear Chat
        </button>
      </div>

      <div className="chat-box">

        {messages.length === 0 && (
          <div className="empty-chat">
            <h3>Welcome to StudyAI! 👋</h3>
            <p>
              Ask questions, learn concepts and
              improve your knowledge.
            </p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`message ${msg.sender}`}
          >
            {msg.sender === 'bot' ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {msg.text}
              </ReactMarkdown>
            ) : (
              <p>{msg.text}</p>
            )}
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
            if (e.key === 'Enter') {
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading || !message.trim()}
        >
          {loading ? 'Sending...' : 'Send'}
        </button>

      </div>

    </div>
  );
}

export default Chatbot;
