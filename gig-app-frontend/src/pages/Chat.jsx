import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';
import { Send, MessageCircle } from 'lucide-react';
import './Chat.css';

const socket = io('http://localhost:5000');

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeChat, setActiveChat] = useState(null);
  const [chatList, setChatList] = useState([]);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const getUserFromStorage = () => {
    try {
      const userStr = localStorage.getItem('user');
      if (!userStr) return {};
      return JSON.parse(userStr);
    } catch (error) {
      return {};
    }
  };

  const user = getUserFromStorage();
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!user._id) {
      navigate('/login');
      return;
    }
    
    // Mock chat list (in real app, fetch from API)
    setChatList([
      { id: 'demo-chat-1', name: 'John Doe', lastMessage: 'Hi there!' },
      { id: 'demo-chat-2', name: 'Jane Smith', lastMessage: 'Thanks!' }
    ]);
  }, [user._id]);

  useEffect(() => {
    if (activeChat) {
      socket.emit('join-room', activeChat);
      
      socket.on('receive-message', (data) => {
        if (data.roomId === activeChat) {
          setMessages(prev => [...prev, data]);
        }
      });
    }

    return () => socket.off('receive-message');
  }, [activeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeChat) return;

    const messageData = {
      roomId: activeChat,
      sender: user._id,
      senderName: user.name,
      message: newMessage,
      timestamp: new Date()
    };

    socket.emit('send-message', messageData);
    setMessages(prev => [...prev, messageData]);
    setNewMessage('');
  };

  return (
    <div className="chat-container">
      <div className="chat-layout">
        {/* Chat List */}
        <div className="chat-sidebar">
          <h2>Messages</h2>
          {chatList.map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${activeChat === chat.id ? 'active' : ''}`}
              onClick={() => setActiveChat(chat.id)}
            >
              <div className="chat-avatar">{chat.name.charAt(0)}</div>
              <div className="chat-info">
                <h4>{chat.name}</h4>
                <p>{chat.lastMessage}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Chat Window */}
        <div className="chat-window">
          {!activeChat ? (
            <div className="no-chat-selected">
              <MessageCircle size={64} />
              <p>Select a chat to start messaging</p>
            </div>
          ) : (
            <>
              <div className="chat-header">
                <h3>{chatList.find(c => c.id === activeChat)?.name}</h3>
              </div>
              
              <div className="chat-messages">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`message ${msg.sender === user._id ? 'sent' : 'received'}`}
                  >
                    <div className="message-bubble">
                      <p>{msg.message}</p>
                      <span className="message-time">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-container">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="chat-input"
                />
                <button onClick={handleSendMessage} className="btn-send">
                  <Send size={20} />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
