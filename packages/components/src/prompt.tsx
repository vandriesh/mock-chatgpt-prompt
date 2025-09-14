import React, { useState, useRef, useEffect } from "react";
import { Mic, AudioLines, ArrowUp } from "lucide-react";
// import "./styles.css";

interface PromptProps {
  placeholder?: string;
  onSubmit?: (message: string) => void;
  disabled?: boolean;
  className?: string;
  maxLength?: number;
}

export const Prompt: React.FC<PromptProps> = ({
  placeholder = "Message ChatGPT...",
  onSubmit,
  disabled = false,
  className = "",
}) => {
  const [message, setMessage] = useState("");
  const [isComposing, setIsComposing] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const contentEditableRef = useRef<HTMLDivElement>(null);

  // Auto-resize contenteditable based on content
  useEffect(() => {
    const element = contentEditableRef.current;
    if (element) {
      element.style.height = "auto";
      element.style.height = `${element.scrollHeight}px`;
    }
  }, [message]);

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    const text = e.currentTarget.textContent || "";
    setMessage(text);
    setIsTyping(text.length > 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled && onSubmit) {
      onSubmit(message.trim());
      setMessage("");
      setIsTyping(false);
      if (contentEditableRef.current) {
        contentEditableRef.current.textContent = "";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey && !isComposing) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleCompositionStart = () => {
    setIsComposing(true);
  };

  const handleCompositionEnd = () => {
    setIsComposing(false);
  };

  const handleMicrophoneClick = () => {
    console.log("Microphone clicked - voice input not implemented");
  };

  const handleVoiceModeClick = () => {
    console.log("Voice mode clicked - not implemented");
  };

  return (
    <div className={`w-full max-w-4xl mx-auto ${className}`}>
      <form
        onSubmit={handleSubmit}
        className="group/composer w-full"
        style={{ viewTransitionName: "var(--vt-composer)" }}
        data-type="unified-composer"
      >
        <div className="relative flex items-end bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-600 rounded-xl p-3 shadow-sm transition-all duration-200 focus-within:border-blue-500 focus-within:shadow-blue-100 focus-within:shadow-lg">
          <div
            ref={contentEditableRef}
            contentEditable="true"
            translate="no"
            className="ProseMirror flex-1 border-none outline-none bg-transparent text-base leading-6 text-gray-700 dark:text-gray-200 font-inherit p-0 m-0 resize-none overflow-hidden min-h-6 max-h-48 focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-gray-400 dark:empty:before:text-gray-500 empty:before:pointer-events-none"
            id="prompt-textarea"
            data-virtualkeyboard="true"
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            onCompositionStart={handleCompositionStart}
            onCompositionEnd={handleCompositionEnd}
            data-placeholder={placeholder}
            style={{
              minHeight: "24px",
              maxHeight: "200px",
              overflow: "hidden",
            }}
          />

          {/* Fixed width button container to prevent layout shift */}
          <div className="flex items-center gap-2 ml-2 flex-shrink-0 w-20 justify-end">
            <button
              type="button"
              className="flex items-center justify-center w-8 h-8 border-none rounded-full bg-transparent text-gray-500 dark:text-gray-400 cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200"
              onClick={handleMicrophoneClick}
              aria-label="Microphone"
            >
              <Mic className="w-5 h-5" />
            </button>

            {/* Absolute positioned button to maintain consistent width */}
            <div className="relative w-8 h-8">
              {isTyping ? (
                <button
                  type="submit"
                  disabled={disabled || !message.trim()}
                  className="absolute inset-0 flex items-center justify-center w-8 h-8 border-none rounded-full bg-gray-800 text-white cursor-pointer transition-all duration-200 hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <ArrowUp className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  className="absolute inset-0 flex items-center justify-center w-8 h-8 border-none rounded-full bg-transparent text-gray-500 dark:text-gray-400 cursor-pointer transition-all duration-200 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200"
                  onClick={handleVoiceModeClick}
                  aria-label="Voice mode"
                >
                  <AudioLines className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
