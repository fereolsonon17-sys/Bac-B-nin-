import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, User, ShieldCheck, Send, CheckCircle2, HelpCircle, ExternalLink, Sparkles, MapPin } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState("Aide à l'orientation BAC");
  const [customNote, setCustomNote] = useState('');
  const [series, setSeries] = useState('D');

  const rawPhone = "2290193564869";
  const formattedPhone = "+229 01 93 56 48 69";
  const contactName = "SONON Féréol";

  const topics = [
    "Aide à l'orientation BAC",
    "Calcul & Vérification de Moyenne de Classement",
    "Orientation Filières Boursières / Payantes",
    "Question sur les Écoles & Facultés (UAC, UP, UNSTIM, UNA)",
    "Autre demande d'assistance"
  ];

  const generateWhatsAppLink = () => {
    let msg = `Bonjour *${contactName}*,\n\nJe vous contacte depuis la plateforme *Bac+bénin*.\n`;
    msg += `📌 *Série BAC:* Série ${series}\n`;
    msg += `📌 *Sujet:* ${selectedTopic}\n`;
    if (customNote.trim()) {
      msg += `💬 *Message:* ${customNote.trim()}\n`;
    }
    msg += `\nMerci pour votre assistance !`;

    return `https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Support Officiel WhatsApp • Bac+bénin</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Contact & Assistance Directe
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            Une question sur la plateforme <strong>Bac+bénin</strong>, vos moyennes de classement MESRS ou l'orientation dans les universités publiques du Bénin ? Contactez directement <strong>{contactName}</strong> via WhatsApp.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Contact Profile Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-500/20 shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-emerald-400 font-black text-xl">
                  <User className="w-8 h-8 text-emerald-400" />
                </div>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Fondateur & Orientation
                </span>
                <h3 className="text-lg font-black text-white mt-1">{contactName}</h3>
                <p className="text-xs text-slate-400 font-medium">Responsable Bac+bénin</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2.5 text-slate-300 font-medium">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </div>
                <strong className="text-white font-mono">{formattedPhone}</strong>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2.5 text-slate-300 font-medium">
                  <Phone className="w-4 h-4 text-teal-400" />
                  <span>Téléphone</span>
                </div>
                <strong className="text-white font-mono">{formattedPhone}</strong>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                <div className="flex items-center gap-2.5 text-slate-300 font-medium">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Pays</span>
                </div>
                <strong className="text-white">Bénin 🇧🇯</strong>
              </div>
            </div>
          </div>

          <a
            href={`https://wa.me/${rawPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm py-3.5 px-4 rounded-xl shadow-lg shadow-emerald-500/20 transition transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Ouvrir WhatsApp Directement</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Form Generator to Send Message */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5">
          <div>
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Send className="w-5 h-5 text-emerald-400" />
              <span>Composer un message rapide sur WhatsApp</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Personnalisez votre demande ci-dessous et cliquez pour ouvrir l'application WhatsApp directement avec le message prêt à être envoyé à <strong>{contactName}</strong>.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Series selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Votre Série au BAC Béninois
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['C', 'D', 'A1', 'A2', 'B', 'E', 'F1-F4', 'G1-G3', 'DEAT/DT'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSeries(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      series === s
                        ? 'bg-emerald-500 text-slate-950 font-black'
                        : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    Série {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Subject / Topic */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                Motif de votre message
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTopic(t)}
                    className={`p-3 rounded-xl text-xs text-left font-medium transition border ${
                      selectedTopic === t
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom message */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1.5">
                Message personnalisé ou précision (optionnel)
              </label>
              <textarea
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Ex: J'ai obtenu 14 en Maths et 13 en PCT, j'aimerais savoir si je peux postuler à l'EPAC ou l'IFRI..."
                rows={3}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Preview Box */}
            <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Aperçu du message WhatsApp qui sera envoyé :</span>
              <p className="text-xs text-slate-300 italic whitespace-pre-line leading-relaxed font-sans bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                {`Bonjour ${contactName},
Je vous contacte depuis la plateforme Bac+bénin.
📌 Série BAC: Série ${series}
📌 Sujet: ${selectedTopic}
${customNote.trim() ? `💬 Message: ${customNote.trim()}` : ''}`}
              </p>
            </div>

            {/* CTA Button */}
            <a
              href={generateWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm py-3.5 rounded-xl shadow-xl shadow-emerald-500/20 transition transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 fill-slate-950" />
              <span>Envoyer sur WhatsApp à {contactName} ({formattedPhone})</span>
            </a>

          </div>
        </div>

      </div>

    </div>
  );
};
