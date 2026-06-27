import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Send, Sparkles, Bot, User, Film } from 'lucide-react';
import MovieCard from '../components/MovieCard';
import { api } from '../utils/api';
import './AiChat.css';

const QUICK_PROMPTS = [
  "Kechqurun oilam bilan ko'radigan yaxshi film bormi?",
  "Eng yaxshi o'zbek filmlarini ayt",
  "Sarguzasht va aksiyon filmlar tavsiya qil",
  "Hayotiy drama filmlar ko'rishim kerak",
];

export default function AiChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Salom! 🎬 Men UzMovie AI yordamchisiman. Kayfiyatingizga mos film topishga yordam beraman. Qanday film ko'rishni xohlaysiz?",
      movies: []
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text };
    const history = messages.map(m => ({ role: m.role, content: m.content }));

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await api.aiRecommend({ message: text, history });
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: res.message,
        movies: res.suggestedMovies || []
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "Kechirasiz, server bilan bog'lanishda xatolik yuz berdi. Backend ishga tushirilganini tekshirib, qayta urinib ko'ring.",
        movies: []
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="ai-chat-page">
      <div className="container chat-container">
        <div className="chat-header">
          <div className="chat-title">
            <div className="ai-avatar"><Sparkles size={20} /></div>
            <div>
              <h1>AI Film Tavsiyachisi</h1>
              <p>Claude AI tomonidan quvvatlanadi</p>
            </div>
          </div>
        </div>

        <div className="messages-area">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.role}`}>
              <div className="msg-avatar">
                {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className="msg-content">
                <div className="msg-bubble">{msg.content}</div>
                {msg.movies?.length > 0 && (
                  <div className="msg-movies">
                    {msg.movies.map(m => <MovieCard key={m.id} movie={m} size="small" />)}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <div className="msg-avatar"><Bot size={16} /></div>
              <div className="msg-content">
                <div className="msg-bubble typing">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick prompts */}
        {messages.length <= 1 && (
          <div className="quick-prompts">
            {QUICK_PROMPTS.map(p => (
              <button key={p} className="quick-btn" onClick={() => sendMessage(p)}>
                <Film size={13} /> {p}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="chat-input-area">
          <input
            type="text"
            placeholder="Film haqida so'rang..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            disabled={loading}
          />
          <button className="send-btn" onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
