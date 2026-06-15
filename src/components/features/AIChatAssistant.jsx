import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const RESPONSES = {
  admission: 'Admissions for AY 2026-27 are now open! Visit our Admissions page or call +91 9986823131 for details.',
  courses: 'We offer B.Tech in Computer, AI & Data Science, Mechanical, Civil, and Electrical Engineering, plus Diploma programs.',
  placement: 'Our placement rate is 85% with 50+ recruiting companies. Highest package: 12 LPA.',
  campus: 'Our 100-acre green campus in Pal, Gargoti features smart classrooms, advanced labs, hostels, and sports facilities.',
  default: 'Thank you for your inquiry! For detailed information, please contact us at aacoepal@gmail.com or call +91 9986823131.',
};

function getResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('admission') || lower.includes('apply')) return RESPONSES.admission;
  if (lower.includes('course') || lower.includes('program') || lower.includes('b.tech')) return RESPONSES.courses;
  if (lower.includes('placement') || lower.includes('job')) return RESPONSES.placement;
  if (lower.includes('campus') || lower.includes('hostel') || lower.includes('facility')) return RESPONSES.campus;
  return RESPONSES.default;
}

export default function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hello! I\'m the AA COEP assistant. Ask me about admissions, courses, placements, or campus life.' },
  ]);
  const [input, setInput] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: 'user', text: userMsg }]);
    setInput('');
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: getResponse(userMsg) }]);
    }, 600);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 flex items-center justify-center hover:bg-primary-500 transition-colors"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open chat assistant"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] glass-card !rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-primary-600/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-600/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">AA COEP Assistant</h4>
                  <span className="text-xs text-emerald-400">Online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white" aria-label="Close chat">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="h-72 overflow-y-auto p-4 space-y-3" data-lenis-prevent>
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm ${
                    msg.role === 'user'
                      ? 'bg-primary-600 text-white rounded-br-md'
                      : 'bg-white/5 text-white/80 rounded-bl-md'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={send} className="p-3 border-t border-white/10 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary-500/50"
              />
              <button type="submit" className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white hover:bg-primary-500 transition-colors" aria-label="Send message">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
