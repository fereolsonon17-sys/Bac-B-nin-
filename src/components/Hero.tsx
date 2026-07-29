import React from 'react';
import { Calculator, Sparkles, Building2, BookOpen, ShieldCheck, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { BacSeries } from '../types';

interface HeroProps {
  onNavigate: (tab: string) => void;
  selectedSeries: BacSeries | 'ALL';
  setSelectedSeries: (series: BacSeries | 'ALL') => void;
}

export const Hero: React.FC<HeroProps> = ({
  onNavigate,
  selectedSeries,
  setSelectedSeries
}) => {
  const seriesList: (BacSeries | 'ALL')[] = ['ALL', 'C', 'D', 'A1', 'A2', 'B', 'E', 'F2', 'F3', 'F4', 'G2', 'G3'];

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white pt-10 pb-16 border-b border-slate-800">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Bac+bénin • Guide Officiel MESRS Bénin</span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Trouvez la <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Filière Idéale</span> pour votre Avenir Universitaire au Bénin
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Explorez toutes les facultés de l'<strong>UAC</strong>, <strong>UP</strong>, <strong>UNSTIM</strong> et <strong>UNA</strong>. Calculez vos moyennes officielles de classement selon vos notes du BAC et laissez l'Intelligence Artificielle vous guider.
          </p>

          {/* Action CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('calculator')}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl shadow-xl shadow-emerald-500/20 text-sm transition transform hover:-translate-y-0.5"
            >
              <Calculator className="w-5 h-5 text-slate-950" />
              <span>Calculer ma Moyenne de Classement</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('ai-chat')}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold px-6 py-3.5 rounded-xl border border-slate-700 text-sm transition"
            >
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <span>Consulter l'Assistant IA d'Orientation</span>
            </button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 text-left border-t border-slate-800">
            <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
              <div className="text-2xl font-black text-emerald-400">4</div>
              <div className="text-xs text-slate-400 font-medium">Universités Publiques (UAC, UP...)</div>
            </div>

            <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
              <div className="text-2xl font-black text-teal-400">25+</div>
              <div className="text-xs text-slate-400 font-medium">Facultés & Écoles Spécialisées</div>
            </div>

            <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
              <div className="text-2xl font-black text-emerald-400">100+</div>
              <div className="text-xs text-slate-400 font-medium">Filières & Diplômes Répertoriés</div>
            </div>

            <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800">
              <div className="text-2xl font-black text-amber-400">100%</div>
              <div className="text-xs text-slate-400 font-medium">Formules & Coeffs Officiels</div>
            </div>
          </div>

          {/* Series Fast Selector */}
          <div className="pt-6">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-center gap-2">
              <span>Filtrer directement par Série de BAC</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {seriesList.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSelectedSeries(s);
                    onNavigate('filieres');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    selectedSeries === s
                      ? 'bg-emerald-500 text-slate-950 font-black shadow'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  {s === 'ALL' ? 'Toutes les Séries' : `Série ${s}`}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
