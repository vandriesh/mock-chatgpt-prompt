import { createRoot } from "react-dom/client";
import "./style.css";
import typescriptLogo from "/typescript.svg";
import { Header, Counter } from "@repo/ui";
import { Prompt, Chat } from "@repo/components";
import { useState } from "react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const App = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  const handlePromptSubmit = (message: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Add AI response after a short delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Got it",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
       
        {/* Chat Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Chat with AI
          </h2>
          <Chat messages={messages} />
          <div className="mt-6">
            <Prompt
              placeholder="Ask me anything about email interception..."
              onSubmit={handlePromptSubmit}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

createRoot(document.getElementById("app")!).render(<App />);
