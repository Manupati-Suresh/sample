'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { api } from '~/app/_trpc/provider';

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  imageUrl?: string;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Mock user for demo
  const user = {
    name: 'Demo User',
    picture: 'https://via.placeholder.com/32',
  };

  const sendMessageMutation = api.chat.sendMessage.useMutation({
    onSuccess: (data) => {
      const botMessage: Message = {
        id: Date.now().toString() + '-bot',
        content: data.message,
        isUser: false,
        timestamp: data.timestamp,
      };
      setMessages(prev => [...prev, botMessage]);
    },
  });

  const generateImageMutation = api.chat.generateImage.useMutation({
    onSuccess: (data) => {
      const botMessage: Message = {
        id: Date.now().toString() + '-image',
        content: data.description,
        isUser: false,
        timestamp: data.timestamp,
        imageUrl: data.imageUrl,
      };
      setMessages(prev => [...prev, botMessage]);
      setIsGeneratingImage(false);
    },
    onError: () => {
      setIsGeneratingImage(false);
    },
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    
    // Check if user wants to generate an image
    if (inputMessage.toLowerCase().includes('generate image') || 
        inputMessage.toLowerCase().includes('create image') ||
        inputMessage.toLowerCase().includes('draw')) {
      setIsGeneratingImage(true);
      generateImageMutation.mutate({ prompt: inputMessage });
    } else {
      sendMessageMutation.mutate({ message: inputMessage });
    }
    
    setInputMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };



  return (
    <div className="container-fluid vh-100 d-flex flex-column p-0">
      {/* Header */}
      <nav className="navbar navbar-dark bg-dark px-3">
        <div className="d-flex align-items-center w-100">
          <span className="navbar-brand mb-0 h1">ChatGPT Clone</span>
          <div className="ms-auto d-flex align-items-center">
            <Image 
              src={user.picture || '/default-avatar.png'} 
              alt="Profile" 
              className="rounded-circle me-2"
              width={32}
              height={32}
            />
            <span className="text-white me-3">{user.name}</span>
            <button className="btn btn-outline-light btn-sm" disabled>
              Demo Mode
            </button>
          </div>
        </div>
      </nav>

      {/* Messages Container */}
      <div className="flex-grow-1 overflow-auto p-3" style={{ maxHeight: 'calc(100vh - 140px)' }}>
        {messages.length === 0 ? (
          <div className="text-center mt-5">
            <h3 className="text-muted">Start a conversation</h3>
            <p className="text-muted">Ask me anything or request an image generation!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`mb-3 d-flex ${message.isUser ? 'justify-content-end' : 'justify-content-start'}`}>
              <div className={`card ${message.isUser ? 'bg-primary text-white' : 'bg-light'}`} style={{ maxWidth: '80%' }}>
                <div className="card-body p-3">
                  {message.imageUrl && (
                    <Image 
                      src={message.imageUrl} 
                      alt="Generated" 
                      className="img-fluid rounded mb-2"
                      width={400}
                      height={400}
                      style={{ maxWidth: '100%', height: 'auto' }}
                    />
                  )}
                  <p className="card-text mb-1">{message.content}</p>
                  <small className={`${message.isUser ? 'text-white-50' : 'text-muted'}`}>
                    {message.timestamp.toLocaleTimeString()}
                  </small>
                </div>
              </div>
            </div>
          ))
        )}
        
        {(sendMessageMutation.isPending || isGeneratingImage) && (
          <div className="mb-3 d-flex justify-content-start">
            <div className="card bg-light" style={{ maxWidth: '80%' }}>
              <div className="card-body p-3">
                <div className="d-flex align-items-center">
                  <div className="spinner-border spinner-border-sm me-2" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <span>{isGeneratingImage ? 'Generating image...' : 'Thinking...'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-top p-3 bg-white">
        <div className="input-group">
          <textarea
            className="form-control"
            placeholder="Type your message... (Try 'generate image of a sunset')"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            rows={1}
            style={{ resize: 'none', minHeight: '38px' }}
          />
          <button 
            className="btn btn-primary" 
            type="button"
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || sendMessageMutation.isPending || isGeneratingImage}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}