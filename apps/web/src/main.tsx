import { createRoot } from "react-dom/client";
import "./style.css";
import { Prompt, Chat } from "@repo/components";
import { EmailInterceptorModal } from "@repo/email-interceptor";
import { useState } from "react";
import { Shield } from "lucide-react";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
}

const App = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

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
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-4 mb-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <Shield className="w-4 h-4" />
                View Email Issues
              </button>
            </div>
          </div>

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

      {/* Email Interceptor Modal - Rendered outside main container */}
      <EmailInterceptorModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

createRoot(document.getElementById("app")!).render(<App />);
