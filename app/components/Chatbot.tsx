"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Layout, 
  ShieldCheck, 
  Network,
  ChevronRight
} from "lucide-react";

// Knowledge Base
const KNOWLEDGE = {
  company: "S P Computers",
  owner: "Satyen M. Panchal",
  location: "Apmc Building, Raliyati Rd, Dahod, Gujarat",
  phone: "+91 6354170064",
  email: "spcomputers.dhd@gmail.com",
  whatsapp: "916354170064",
  products: [
    { name: "CCTV CAMERA", price: "₹1200/-" },
    { name: "IT & NETWORKING", price: "₹500/-" },
    { name: "INTRUDER SYSTEM", price: "₹15000/-" },
    { name: "FIRE ALARM SYSTEM", price: "₹3250/-" },
    { name: "EPABX & INTERCOM SYSTEM", price: "₹8000/-" },
    { name: "PA SYSTEM", price: "₹15000/-" },
  ],
  services: [
    "IT Solutions (Consulting, Infrastructure)",
    "Network Installation (Wired/Wireless)",
    "CCTV Surveillance (AI & Remote Monitoring)",
    "Access Control (Biometric/Smart)",
    "Fire Alarm Systems (Safety Standards)",
    "Public Address Systems",
    "ELV Integration (BMS/AV/Security)",
    "Maintenance & Support"
  ]
};

type Message = {
  id: number;
  role: "bot" | "user";
  content: string;
  type?: "text" | "options" | "product" | "contact";
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      role: "bot", 
      content: "Hi! I'm your S P Computers assistant. How can I help you today?", 
      type: "options" 
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text: string = inputValue) => {
    if (!text.trim()) return;

    const userMessage: Message = { id: Date.now(), role: "user", content: text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate Bot Intelligence
    setTimeout(() => {
      const botResponse = getBotResponse(text);
      setMessages(prev => [...prev, botResponse]);
    }, 600);
  };

  const getBotResponse = (input: string): Message => {
    const text = input.toLowerCase();
    const id = Date.now() + 1;

    if (text.includes("product") || text.includes("price") || text.includes("buy")) {
      return {
        id,
        role: "bot",
        content: `Here are our top products:\n${KNOWLEDGE.products.map(p => `• ${p.name}: ${p.price}`).join("\n")}\n\nAnything else you'd like to know?`,
        type: "text"
      };
    }

    if (text.includes("service") || text.includes("what you do")) {
      return {
        id,
        role: "bot",
        content: `S P Computers provides:\n${KNOWLEDGE.services.map(s => `• ${s}`).join("\n")}`,
        type: "text"
      };
    }

    if (text.includes("contact") || text.includes("call") || text.includes("email") || text.includes("where")) {
       return {
        id,
        role: "bot",
        content: `You can reach us at:\n📞 ${KNOWLEDGE.phone}\n📧 ${KNOWLEDGE.email}\n📍 ${KNOWLEDGE.location}`,
        type: "contact"
      };
    }

    if (text.includes("help") || text.includes("option") || text.includes("hello") || text.includes("hi")) {
      return {
        id,
        role: "bot",
        content: "I can help you with Information about Products, Services, or Contact details. What are you looking for?",
        type: "options"
      };
    }

    return {
      id,
      role: "bot",
      content: "I'm not sure I understand. You can ask me about our products, services, or how to contact us!",
      type: "text"
    };
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-sky-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-sky-500/20 hover:bg-sky-600 transition-colors"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
            >
              <MessageSquare size={24} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[90vw] md:w-[400px] h-[500px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-gray-100"
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-sky-500 to-sky-600 text-white flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight">SP Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-[10px] text-sky-100 font-medium uppercase tracking-widest">Online</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`flex ${msg.role === "bot" ? "justify-start" : "justify-end"}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.role === "bot" ? "flex-row" : "flex-row-reverse"}`}>
                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                      msg.role === "bot" ? "bg-sky-100 text-sky-600" : "bg-gray-100 text-gray-600"
                    }`}>
                      {msg.role === "bot" ? <Bot size={14} /> : <User size={14} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      msg.role === "bot" ? "bg-white text-gray-800" : "bg-sky-500 text-white"
                    }`}>
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      
                      {/* Options / Suggestions */}
                      {msg.type === "options" && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {["Products", "Services", "Contact Us"].map((opt) => (
                            <button
                              key={opt}
                              onClick={() => handleSend(opt)}
                              className="px-3 py-1.5 bg-sky-50 text-sky-600 rounded-lg text-xs font-semibold hover:bg-sky-100 transition-colors border border-sky-100 flex items-center gap-1"
                            >
                              {opt} <ChevronRight size={12} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Contact Icons (Floating) */}
            <div className="px-6 py-2 flex items-center gap-4 bg-white border-t border-gray-100 text-gray-400">
              <a href={`tel:${KNOWLEDGE.phone}`} className="hover:text-sky-500 transition-colors"><Phone size={14} /></a>
              <a href={`mailto:${KNOWLEDGE.email}`} className="hover:text-sky-500 transition-colors"><Mail size={14} /></a>
              <a href="https://wa.me/916354170064" target="_blank" className="hover:text-green-500 transition-colors"><MessageSquare size={14} /></a>
              <a href="#" className="hover:text-gray-900 transition-colors"><MapPin size={14} /></a>
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me something..."
                  className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-4 pr-12 text-sm focus:ring-2 focus:ring-sky-500/20 transition-shadow outline-none text-gray-900"
                />
                <button
                  onClick={() => handleSend()}
                  className="absolute right-2 p-2 text-sky-500 hover:text-sky-600 transition-colors"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
