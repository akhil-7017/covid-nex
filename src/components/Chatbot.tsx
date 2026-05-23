import React, { useState, useRef, useEffect } from "react";
import { 
  Bot, Send, X, ShieldAlert, Sparkles, AlertCircle, RefreshCw, 
  HelpCircle, Minimize2, ArrowUpRight, ShieldCheck 
} from "lucide-react";
import { ChatMessage } from "../types";

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Chatbot({ isOpen, onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "init-msg",
      role: "assistant",
      content: "Hello! I am **ViraDefend's AI COVID-19 Wellness & Safety assistant**.\n\n" +
               "Please ask me any questions about infection prevention, immunization schedules, or myth-busting.\n\n" +
               "*Disclaimer: I provide general health-awareness education. I am not a molecular diagnostics tool. Seek hospital attention immediately if experiencing breathing distress.*",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const queryText = input.trim();
    if (!queryText || loading) return;

    setInput("");
    setErrorNotice(null);
    setLoading(true);

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: queryText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);

    try {
      // Map history to include on prompt context
      const chatHistory = messages
        .filter((msg) => msg.id !== "init-msg") // skip the disclaimer introduction
        .slice(-6) // hold last 6 exchanges to avoid token overfalls
        .map((msg) => ({
          role: msg.role,
          content: msg.content
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: queryText, history: chatHistory })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error status ${res.status}`);
      }

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply || "I encountered an issue formulating my thoughts. Please try again.",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, assistantMsg]);

    } catch (err: any) {
      console.error("Express Chat API error:", err);
      
      // Fallback response delivery in case API key is missing or offline
      setErrorNotice(err.message || "Network Timeout");
      
      const offlineReply = 
        "**[Offline Advisory Fallback]**\n\n" +
        "It looks like my server connection is experiencing high load or my API key is not fully initialized. Let me still provide critical safety instructions:\n\n" +
        "- **Clean Hands:** Sanitizing regularly kills standard coronaviruses on contact within 20 seconds.\n" +
        "- **Facial Barriers:** Triple-ply surgical masks block respiratory spray droplets efficiently.\n" +
        "- **If symptoms sound urgent:** Go straight to nearest emergency clinic or dial local rescue numbers immediately.";

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          role: "assistant",
          content: offlineReply,
          timestamp: new Date(),
          isError: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "What are the standard symptoms of COVID-19?",
    "Do COVID vaccines cause long-term side effects?",
    "How does social distancing block viral transmission?",
  ];

  return (
    <div 
      id="assistant-chat-panel"
      className="fixed bottom-6 right-6 w-full max-w-[360px] sm:max-w-[400px] h-[550px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 flex flex-col justify-between overflow-hidden animate-fade-in"
    >
      {/* Header panel */}
      <div className="p-4 bg-blue-600 text-white flex items-center justify-between select-none">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-blue-500 text-white animate-pulse">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <span className="text-sm font-bold font-sans tracking-tight block leading-none">
              Safety Advisor Bot
            </span>
            <span className="text-[10px] font-semibold font-mono tracking-widest text-emerald-300 uppercase block mt-1 leading-none">
              ● Active Educational Guidance
            </span>
          </div>
        </div>
        
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-white/10 rounded transition-colors text-white/80 hover:text-white cursor-pointer"
        >
          <Minimize2 className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Messages Scrollbox layout */}
      <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-slate-50/80 dark:bg-slate-950/20 scrollbar-thin">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div 
              key={msg.id} 
              className={`flex gap-2.5 max-w-[85%] ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"}`}
            >
              {/* Profile icon */}
              {!isUser && (
                <div className="p-1.5 h-8 w-8 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-955 dark:text-blue-300 flex items-center justify-center shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
              )}
              
              <div className="space-y-1">
                {/* Text Bubble */}
                <div className={`p-3.5 rounded-2xl inline-block text-xs font-sans leading-relaxed ${
                  isUser 
                    ? "bg-blue-600 text-white rounded-tr-none" 
                    : msg.isError 
                      ? "bg-rose-50 dark:bg-rose-955/20 border border-rose-150 text-slate-800 dark:text-slate-205 rounded-tl-none"
                      : "bg-white dark:bg-slate-855 border border-slate-150 dark:border-slate-800/80 text-slate-800 dark:text-slate-200 rounded-tl-none"
                }`}>
                  {/* Simplistic renderer supporting double asterisks as bold and lists */}
                  <div className="space-y-1.5 whitespace-pre-wrap">
                    {msg.content.split("\n\n").map((para, pIdx) => {
                      // Check for bullet list format
                      if (para.startsWith("- ") || para.startsWith("* ")) {
                        return (
                          <ul key={pIdx} className="list-disc pl-4 space-y-1">
                            {para.split("\n").map((line, lIdx) => (
                              <li key={lIdx}>
                                {line.replace(/^[-*]\s+/, "").split("**").map((tok, tIdx) => 
                                  tIdx % 2 === 1 ? <strong key={tIdx} className="font-bold">{tok}</strong> : tok
                                )}
                              </li>
                            ))}
                          </ul>
                        );
                      }
                      
                      return (
                        <p key={pIdx}>
                          {para.split("**").map((tok, tIdx) => 
                            tIdx % 2 === 1 ? <strong key={tIdx} className="font-bold">{tok}</strong> : tok
                          )}
                        </p>
                      );
                    })}
                  </div>
                </div>

                {/* Time stamp */}
                <span className={`block text-[9px] text-slate-400 font-mono ${isUser ? "text-right" : "text-left"}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex gap-2.5 max-w-[85%] mr-auto items-center">
            <div className="p-1.5 h-8 w-8 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-955 dark:text-blue-300 flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="py-2.5 px-4 rounded-2xl bg-white dark:bg-slate-855 border border-slate-150 dark:border-slate-800/80 flex items-center gap-1.5 text-xs text-slate-400">
              <RefreshCw className="h-3 w-3 animate-spin" />
              Thinking...
            </div>
          </div>
        )}

        {errorNotice && (
          <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50 dark:bg-amber-955/20 text-amber-900 dark:text-amber-400 text-[10px] sm:text-xs flex gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-snug">
              Key check failed: Gemini API limits or configuration rules issues. Using client-side local healthcare backups safely.
            </p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts buttons row */}
      {messages.length === 1 && (
        <div className="p-2 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 overflow-x-auto whitespace-nowrap flex gap-1.5 scrollbar-none scroll-smooth">
          {samplePrompts.map((p) => (
            <button
              key={p}
              onClick={() => setInput(p)}
              className="px-2.5 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 rounded-lg text-[10px] font-sans font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {p.slice(0, 30)}...
              <ArrowUpRight className="h-3 w-3 text-slate-400" />
            </button>
          ))}
        </div>
      )}

      {/* Input console */}
      <form 
        onSubmit={handleSendMessage}
        className="p-3 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-2"
      >
        <input
          type="text"
          maxLength={150}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about vaccination or safety rules..."
          className="flex-grow text-xs px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 hover:border-slate-300 dark:border-slate-850 dark:hover:border-slate-750 focus:outline-none focus:ring-1 focus:ring-blue-500 rounded-xl text-slate-900 dark:text-white"
        />
        
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl transition-colors cursor-pointer flex items-center justify-center shrink-0 shadow-md shadow-blue-500/15"
        >
          <Send className="h-4.5 w-4.5" />
        </button>
      </form>

    </div>
  );
}
