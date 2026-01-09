import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, AlertCircle, Loader2 } from 'lucide-react';
import { consultarAssistenteJuridico } from '../services/geminiService';
import { MensagemChat } from '../types';
import { LOGO_URL } from '../constants';

const AssistenteJuridico: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<MensagemChat[]>([
    { role: 'model', text: 'Olá! Sou o assistente jurídico da Trilha. Tem dúvidas sobre o contrato, direitos de imagem ou cortes? Posso ajudar!' }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const response = await consultarAssistenteJuridico(userMessage);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Desculpe, tive um problema ao consultar as bases legais. Tente novamente em instantes.', isError: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-navy-800/50 rounded-xl border border-white/10 flex flex-col h-[500px] overflow-hidden">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-3 items-start ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden ${msg.role === 'model' ? 'bg-navy-950 border border-white/10' : 'bg-slate-700 text-slate-200'}`}>
              {msg.role === 'model' ? (
                <img src={LOGO_URL} alt="Bot" className="w-full h-full object-cover" />
              ) : (
                <User size={16} />
              )}
            </div>
            <div className={`max-w-[80%] rounded-lg p-3 text-sm leading-relaxed ${
              msg.role === 'user' 
                ? 'bg-neon-cyan/20 text-slate-200' 
                : msg.isError 
                  ? 'bg-red-500/10 text-red-300 border border-red-500/30' 
                  : 'bg-navy-950/50 text-slate-300'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 items-start">
             <div className="w-8 h-8 rounded-full bg-navy-950 border border-white/10 flex items-center justify-center overflow-hidden">
                <img src={LOGO_URL} alt="Bot" className="w-full h-full object-cover" />
            </div>
            <div className="bg-navy-950/50 rounded-lg p-3 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-slate-500" />
              <span className="text-xs text-slate-500">Consultando legislação...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-navy-900/50 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tire sua dúvida sobre o contrato..."
          className="flex-1 px-4 py-2 bg-navy-950/50 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-neon-cyan focus:border-neon-cyan text-slate-200 placeholder-slate-500"
        />
        <button 
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-neon-cyan text-navy-950 p-2 rounded-lg hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-bold flex items-center justify-center"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default AssistenteJuridico;
