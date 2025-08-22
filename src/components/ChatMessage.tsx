import React from 'react';
import { ChatMessage as ChatMessageType } from '../types';

interface ChatMessageProps {
  message: ChatMessageType;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isBot = message.type === 'bot';
  
  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-6 px-2`}>
      <div
        className={`max-w-sm lg:max-w-lg px-5 py-3 rounded-2xl shadow-md ${
          isBot
            ? 'bg-white border border-gray-200 text-gray-800 shadow-lg'
            : 'bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'
        }`}
      >
        <div className="text-sm leading-relaxed">{message.content}</div>
        <div className={`text-xs mt-2 ${
          isBot ? 'text-gray-500' : 'text-green-200'
        }`}>
          {message.timestamp.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;