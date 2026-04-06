import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Loader2, Sparkles, Search } from 'lucide-react';
import { chatWithGemini, searchGroundingQuery } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

interface Message {
  role: 'user' | 'model';
  text: string;
  isSearch?: boolean;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your Chakala Safari Assistant. How can I help you plan your dream adventure today?' }
  ]);
  const [loading, setLoading] = useState(false);
  const [useSearch, setUseSearch] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    
    // Automatic search detection
    const searchKeywords = ['weather', 'news', 'current events', 'latest', 'today', 'now', 'search for', 'current'];
    const shouldAutoSearch = searchKeywords.some(keyword => userMessage.toLowerCase().includes(keyword));
    const activeSearch = useSearch || shouldAutoSearch;

    setMessages(prev => [...prev, { role: 'user', text: userMessage, isSearch: activeSearch }]);
    setLoading(true);

    try {
      let responseText = '';
      if (activeSearch) {
        responseText = await searchGroundingQuery(userMessage);
      } else {
        const history = messages.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        }));
        responseText = await chatWithGemini(userMessage, history);
      }
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-stone-900 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-200 dark:border-stone-700 mb-4"
          >
            {/* Header */}
            <div className="bg-stone-900 dark:bg-stone-950 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-safari-500 rounded-full flex items-center justify-center">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Safari Assistant</h3>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-stone-400 text-[10px] uppercase tracking-wider">Powered by Gemini</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-stone-50 dark:bg-stone-800">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.05 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-safari-600 text-white rounded-tr-none' 
                        : 'bg-white dark:bg-stone-700 text-stone-800 dark:text-stone-100 shadow-sm border border-stone-100 dark:border-stone-600 rounded-tl-none'
                    }`}
                  >
                    {msg.isSearch && msg.role === 'user' && (
                      <div className="flex items-center gap-1 text-[10px] opacity-70 mb-1">
                        <Search size={10} />
                        <span>Search Grounding</span>
                      </div>
                    )}
                    <div className="prose prose-stone dark:prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.text}</ReactMarkdown>
                    </div>
                  </div>
                </motion.div>
              ))}
              {loading && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white dark:bg-stone-700 p-3 rounded-2xl rounded-tl-none shadow-sm border border-stone-100 dark:border-stone-600">
                    <Loader2 size={16} className="animate-spin text-safari-600 dark:text-safari-400" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white dark:bg-stone-900 border-t border-stone-100 dark:border-stone-700">
              <div className="flex items-center gap-2 mb-2">
                <button 
                  onClick={() => setUseSearch(!useSearch)}
                  className={`flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider transition-colors ${
                    useSearch 
                      ? 'bg-safari-100 dark:bg-safari-900/30 text-safari-700 dark:text-safari-400 border border-safari-200 dark:border-safari-800' 
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-500 dark:text-stone-400 border border-stone-200 dark:border-stone-700'
                  }`}
                >
                  <Search size={10} />
                  {useSearch ? 'Search On' : 'Search Off'}
                </button>
                <span className="text-[10px] text-stone-400 italic">
                  {useSearch ? 'Using Google Search for real-time info' : 'Chatting with Safari Expert'}
                </span>
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about safaris, weather, visas..."
                  className="flex-grow px-4 py-2 bg-stone-100 dark:bg-stone-800 border-none rounded-full text-sm focus:ring-2 focus:ring-safari-200 dark:focus:ring-safari-900/50 outline-none dark:text-white"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || loading}
                  className="w-10 h-10 bg-stone-900 dark:bg-safari-600 text-white rounded-full flex items-center justify-center hover:bg-safari-600 dark:hover:bg-safari-500 transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 ${
          isOpen ? 'bg-stone-900 rotate-90' : 'bg-safari-600 hover:scale-110'
        } text-white`}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
};

export default ChatBot;
