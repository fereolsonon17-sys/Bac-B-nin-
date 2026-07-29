import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, BacSeries, UserGrades } from '../types';
import { Sparkles, Send, Bot, User, RefreshCw, GraduationCap, ShieldCheck } from 'lucide-react';

interface AIChatViewProps {
  userSeries?: BacSeries;
  userGrades?: Partial<UserGrades>;
}

export const AIChatView: React.FC<AIChatViewProps> = ({
  userSeries,
  userGrades
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: "Bonjour ! Je suis l'Assistant IA certifié de **Bac+bénin**. Je peux vous aider à choisir les meilleures filières à l'**UAC**, l'**UP**, l'**UNSTIM** ou l'**UNA** selon votre série au BAC, vos notes et vos passions. Posez-moi toutes vos questions !",
      timestamp: Date.now()
    }
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const presets = [
    "Série D avec 14 en Maths et 15 en SVT: quelles filières me recommandez-vous ?",
    "Quelles sont les meilleures filières en Génie Informatique au Bénin ?",
    "Comment fonctionne la sélection des Boursiers par le MESRS ?",
    "Où étudier la Médecine au Bénin et quelles sont les conditions ?"
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text.trim(),
          history: messages,
          userProfile: userSeries ? { series: userSeries, grades: userGrades } : undefined
        })
      });

      if (!response.ok) {
        throw new Error("Erreur réseau du serveur de l'Assistant IA.");
      }

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "Désolé, je n'ai pas pu générer de réponse.",
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('Error fetching AI reply:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "Désolé, une erreur s'est produite lors de la connexion à l'assistant d'orientation. Veuillez réessayer.",
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Propulsé par Gemini 3.6 Flash AI</span>
          </div>
          <h2 className="text-xl font-black text-white">
            Assistant Virtuel d'Orientation Universitaire
          </h2>
          <p className="text-xs text-slate-300">
            Posez toutes vos questions sur les filières, facultés, conditions d'accès, bourses et débouchés au Bénin.
          </p>
        </div>

        {userSeries && (
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-right shrink-0">
            <div className="text-[10px] text-slate-400 uppercase font-bold">Profil Actif</div>
            <div className="text-xs font-black text-emerald-400">Série {userSeries}</div>
          </div>
        )}
      </div>

      {/* Preset Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {presets.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white text-xs px-3.5 py-2 rounded-xl border border-slate-800 shrink-0 transition"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 min-h-[400px] max-h-[600px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div
              key={msg.id}
              className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-slate-950 shrink-0 shadow">
                  <Bot className="w-5 h-5 text-slate-950" />
                </div>
              )}

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                  isUser
                    ? 'bg-emerald-500 text-slate-950 font-semibold rounded-tr-none'
                    : 'bg-slate-950 text-slate-200 border border-slate-800 rounded-tl-none'
                }`}
              >
                {/* Render simple formatting with linebreaks */}
                <div className="whitespace-pre-wrap">
                  {msg.text}
                </div>
              </div>

              {isUser && (
                <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-3 items-center text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800 w-fit">
            <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
            <span>L'Assistant IA analyse votre demande...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2 bg-slate-900 p-2 rounded-2xl border border-slate-800 focus-within:border-emerald-500 transition"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ex: Quelle moyenne faut-il pour le Génie Logiciel à l'IFRI ?"
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
        />

        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-bold p-3 rounded-xl transition shadow"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

    </div>
  );
};
