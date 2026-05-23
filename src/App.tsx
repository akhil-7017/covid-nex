import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutCovid from "./components/AboutCovid";
import Prevention from "./components/Prevention";
import LiveStats from "./components/LiveStats";
import Vaccination from "./components/Vaccination";
import SelfAssessment from "./components/SelfAssessment";
import NewsUpdates from "./components/NewsUpdates";
import ContactForm from "./components/ContactForm";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import { MessageSquare, HeartPulse, ChevronUp, Bot } from "lucide-react";

export default function App() {

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  // Synchoronize Dark Mode toggles to Document body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Handle Scroll to Top and Sticky header listeners
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleStartQuiz = () => {
    const quizSection = document.getElementById("quiz");
    if (quizSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = quizSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div id="app-viewport-root" className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Structural Header Navigation */}
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenChat={() => setChatOpen(true)} 
      />

      {/* Main Page Layout Content modules */}
      <main className="flex-grow">
        
        {/* Landing Hero Area */}
        <Hero 
          onStartQuiz={handleStartQuiz} 
          onOpenChat={() => setChatOpen(true)} 
        />

        {/* Symptoms & Glossary Overview */}
        <AboutCovid />

        {/* Core Prevention Protocols Cards */}
        <Prevention />

        {/* Live Outbreak metrics dashboard and Recharts line */}
        <LiveStats />

        {/* Vaccine Awareness myths accordion & slot simulation */}
        <Vaccination />

        {/* Diagnostic Self-Assessment multi-step Quiz */}
        <SelfAssessment />

        {/* Public CDC/WHO filterable publications */}
        <NewsUpdates />

        {/* Reporting/Feedback Enquiry Console */}
        <ContactForm />

        {/* Admin Management Console (only visible if user is admin) */}
        <AdminPanel />

      </main>

      {/* Footer Navigation references */}
      <Footer />

      {/* Persistent Gemini Chatbot Floating Panel */}
      <Chatbot 
        isOpen={chatOpen} 
        onClose={() => setChatOpen(false)} 
      />

      {/* Floating Action Buttons Area (bottom-left or alongside chatbot) */}
      <div className="fixed bottom-6 left-6 z-40 flex flex-col gap-3">
        {/* Quick Help floating button assistant activator */}
        {!chatOpen && (
          <button
            id="floating-ai-chat-trigger"
            onClick={() => setChatOpen(true)}
            className="p-4 rounded-full bg-blue-600 hover:bg-blue-700 hover:scale-105 active:scale-95 text-white shadow-xl shadow-blue-500/30 transition-all flex items-center justify-center cursor-pointer group"
            title="Chat with AI health assistant"
          >
            <Bot className="h-6 w-6" />
            <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 ease-out text-xs font-bold font-sans uppercase tracking-wider ml-0 group-hover:ml-2">
              Ask AI
            </span>
          </button>
        )}
      </div>

      {/* Floating Scroll back to top assistant */}
      {showScrollTop && (
        <button
          id="scroll-to-top-panel"
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 p-3 rounded-xl bg-white dark:bg-slate-850 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 border border-slate-200 dark:border-slate-800 shadow-lg cursor-pointer active:scale-95 transition-all"
          title="Back to Top"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}

    </div>
  );
}
