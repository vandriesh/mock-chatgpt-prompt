import React from "react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatProps {
  messages: Message[];
  className?: string;
}

export const Chat: React.FC<ChatProps> = ({ messages, className = "" }) => {
  return (
    <div className={`w-full max-w-4xl mx-auto h-96 flex flex-col ${className}`}>
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
            <p>Start a conversation by typing a message below.</p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex flex-col max-w-[80%] ${
                message.isUser ? "self-end" : "self-start"
              }`}
            >
              <div
                className={`px-4 py-3 rounded-xl text-sm leading-relaxed break-words ${
                  message.isUser
                    ? "bg-blue-500 text-white rounded-br-md"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-bl-md"
                }`}
              >
                {message.content}
              </div>
              <div
                className={`text-xs text-gray-400 dark:text-gray-500 mt-1 px-1 ${
                  message.isUser ? "text-right" : "text-left"
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
