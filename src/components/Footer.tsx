import React from 'react';
import { GraduationCap, ShieldCheck, Heart, MessageCircle, Phone, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 font-black text-xl text-white">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                <GraduationCap className="w-5 h-5 text-slate-950" />
              </div>
              <span>Bac+<span className="text-emerald-400">bénin</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              La plateforme d'orientation de référence pour les nouveaux bacheliers du Bénin. Informations officielles conformes au Ministère de l'Enseignement Supérieur (MESRS).
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/2290193564869"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30 text-xs font-bold transition"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Contact WhatsApp : SONON Féréol</span>
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Navigation</h4>
            <ul className="space-y-2 text-[11px]">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('filieres')} className="hover:text-emerald-400 transition">
                  Toutes les Filières & Écoles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('calculator')} className="hover:text-emerald-400 transition">
                  Calculateur de Moyenne de Classement
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai-chat')} className="hover:text-emerald-400 transition">
                  Assistant IA d'Orientation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition text-emerald-300 font-bold">
                  Me Contacter (SONON Féréol)
                </button>
              </li>
            </ul>
          </div>

          {/* Universities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Universités Publiques</h4>
            <ul className="space-y-2 text-[11px]">
              <li>Université d'Abomey-Calavi (UAC)</li>
              <li>Université de Parakou (UP)</li>
              <li>UNSTIM (Abomey, Lokossa, Natitingou)</li>
              <li>Université Nationale d'Agriculture (UNA)</li>
            </ul>
          </div>

          {/* Official Info & Contact Direct */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Contact Direct</h4>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] space-y-2">
              <p className="font-bold text-white">SONON Féréol</p>
              <p className="text-slate-300">Responsable & Fondateur de Bac+bénin</p>
              <a
                href="https://wa.me/2290193564869"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:underline font-mono font-bold"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>+229 01 93 56 48 69</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} Bac+bénin • Réalisé par <strong>SONON Féréol</strong> - Tous droits réservés.</p>
          <div className="flex items-center gap-1">
            <span>Orientation Universitaire du Bénin 🇧🇯</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
