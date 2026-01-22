"use client";

import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
}

export default function ChatComponent() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: inputValue,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputValue,
          sessionId: sessionId,
        }),
      });

      const data = await response.json();

      if (data.success) {
        const assistantMessage: Message = {
          id: `msg_${Date.now()}_ai`,
          role: "assistant",
          content: data.reply,
          timestamp: data.timestamp,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        const errorMessage: Message = {
          id: `msg_${Date.now()}_error`,
          role: "assistant",
          content: `Error: ${data.error}`,
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: `msg_${Date.now()}_error`,
        role: "assistant",
        content: `Error: ${error instanceof Error ? error.message : "Failed to get response"}`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen flex-col bg-white">
      {/* Header */}
      <div className="border-b border-gray-300 bg-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5">
        <h1 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 break-words">
          Web Chat CRM (Next.js → n8n → Model Gemini 1.5 Flash)
        </h1>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto bg-white px-4 py-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
        <div className="space-y-4 sm:space-y-5 md:space-y-6 max-w-4xl mx-auto">
          {messages.length === 0 && (
            <div className="flex h-full items-center justify-center">
              <p className="text-center text-gray-400 text-sm sm:text-base">
                Start a conversation...
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div className={`flex ${message.role === "user" ? "flex-row-reverse" : "flex-row"} gap-2 sm:gap-3 items-start max-w-xs sm:max-w-sm md:max-w-xl`}>
                {/* Role Label */}
                <div className="text-xs font-semibold text-gray-600 mt-0.5 w-12 sm:w-14 md:w-16 text-center flex-shrink-0">
                  {message.role === "user" ? "user" : "assistant"}
                </div>
                
                {/* Message Bubble */}
                <div
                  className={`px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 rounded-lg border-2 flex-1 ${
                    message.role === "user"
                      ? "bg-blue-50 border-blue-300 text-gray-800"
                      : "bg-gray-50 border-gray-300 text-gray-800"
                  }`}
                >
                  <p className="text-xs sm:text-sm md:text-base leading-relaxed break-words">{message.content}</p>
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-2 sm:gap-3 items-start max-w-xs sm:max-w-sm md:max-w-xl">
                <div className="text-xs font-semibold text-gray-600 mt-0.5 w-12 sm:w-14 md:w-16 text-center flex-shrink-0">
                  assistant
                </div>
                <div className="bg-gray-50 border-2 border-gray-300 rounded-lg px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3">
                  <div className="flex space-x-1.5 sm:space-x-2">
                    <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-gray-500 animate-bounce"></div>
                    <div
                      className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-gray-500 animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-gray-500 animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Form */}
      <div className="border-t border-gray-300 bg-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5">
        <form onSubmit={handleSendMessage} className="flex gap-2 sm:gap-3 max-w-4xl mx-auto">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="พิมพ์ข้อความ"
            disabled={isLoading}
            className="flex-1 rounded-lg border-2 border-gray-300 px-3 sm:px-4 md:px-4 py-2 sm:py-2.5 md:py-2.5 text-xs sm:text-sm md:text-base focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 disabled:bg-gray-100 min-w-0"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="rounded-lg bg-black px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-2.5 text-white font-medium text-xs sm:text-sm md:text-base hover:bg-gray-800 disabled:bg-gray-400 transition-colors flex-shrink-0"
          >
            Send
          </button>
        </form>

        {/* Session ID */}
        <p className="text-xs text-gray-500 mt-2 sm:mt-2.5 md:mt-3 text-center sm:text-left break-all">
          Session: {sessionId}
        </p>
      </div>
    </div>
  );
}
