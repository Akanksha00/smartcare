import React, { useState, useEffect, useRef } from 'react';
import { getBotResponse, getSuggestedQuestions, simulateTyping, isEmergency, getWelcomeMessage } from '../services/chatbotService';
import '../styles/global.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        { id: 1, type: 'bot', text: getWelcomeMessage(), timestamp: new Date() }
      ]);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    
    // Add user message
    const newMessages = [...messages, {
      id: messages.length + 1,
      type: 'user',
      text: userMessage,
      timestamp: new Date()
    }];
    setMessages(newMessages);

    // Check for emergency
    if (isEmergency(userMessage)) {
      setIsTyping(true);
      await simulateTyping(500, 1000);
      setMessages([...newMessages, {
        id: messages.length + 2,
        type: 'bot',
        text: getBotResponse(userMessage),
        timestamp: new Date()
      }]);
      setIsTyping(false);
      return;
    }

    // Simulate typing and get bot response
    setIsTyping(true);
    await simulateTyping();
    
    const botResponse = getBotResponse(userMessage);
    setMessages([...newMessages, {
      id: messages.length + 2,
      type: 'bot',
      text: botResponse,
      timestamp: new Date()
    }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestedQuestion = (question) => {
    setInputValue(question);
    handleSendMessage();
  };

  const clearChat = () => {
    setMessages([{ id: 1, type: 'bot', text: getWelcomeMessage(), timestamp: new Date() }]);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatMessage = (text) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <>
      <button
        className="chatbot-button floating"
        onClick={() => setIsOpen(!isOpen)}
        title="AI Health Assistant"
      >
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-chat-dots'}`}></i>
      </button>

      <div className={`chatbot-window ${isOpen ? 'active' : ''}`}>
        <div className="chatbot-header">
          <div className="d-flex align-items-center gap-3">
            <div className="position-relative">
              <div className="d-flex align-items-center justify-content-center bg-white rounded-circle" style={{ width: '40px', height: '40px' }}>
                <i className="bi bi-robot text-primary fs-5"></i>
              </div>
              <span className="position-absolute bottom-0 end-0 bg-success rounded-circle" style={{ width: '12px', height: '12px', border: '2px solid white' }}></span>
            </div>
            <div>
              <h6 className="mb-0 fw-bold">MediBot</h6>
              <small className="opacity-75">AI Health Assistant</small>
            </div>
          </div>
          <div className="d-flex gap-2">
            <button
              className="btn btn-sm btn-light rounded-circle"
              onClick={clearChat}
              title="Clear Chat"
            >
              <i className="bi bi-trash"></i>
            </button>
            <button
              className="btn btn-sm btn-light rounded-circle"
              onClick={() => setIsOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>
        </div>

        <div className="chatbot-messages">
          {messages.map((message) => (
            <div key={message.id} className={`chatbot-message ${message.type}`}>
              <div className="chatbot-message-content">
                {formatMessage(message.text)}
                <div className="small opacity-50 mt-1" style={{ fontSize: '11px' }}>
                  {formatTime(message.timestamp)}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="chatbot-message bot">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 2 && (
          <div className="px-3 pb-2">
            <p className="small text-muted mb-2">Suggested questions:</p>
            <div className="d-flex flex-wrap gap-1">
              {getSuggestedQuestions().slice(0, 4).map((question, index) => (
                <button
                  key={index}
                  className="btn btn-sm btn-light rounded-pill text-start"
                  style={{ fontSize: '11px', maxWidth: '150px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                  onClick={() => handleSuggestedQuestion(question)}
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="chatbot-input-area">
          <input
            ref={inputRef}
            type="text"
            className="chatbot-input"
            placeholder="Type your health question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            className="chatbot-send"
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTyping}
          >
            <i className="bi bi-send-fill"></i>
          </button>
        </div>

        <div className="px-3 pb-2">
          <p className="small text-muted mb-0" style={{ fontSize: '10px' }}>
            <i className="bi bi-info-circle me-1"></i>
            For emergencies, call 112. This is for educational purposes only.
          </p>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
