import React from 'react';
import { Filiere, University, Faculty } from '../types';
import { DOMAINS } from '../data/beninData';
import { Clock, Building2, GraduationCap, ArrowRight, Sparkles, MapPin, CheckCircle } from 'lucide-react';

interface FiliereCardProps {
  filiere: Filiere;
  university?: University;
  faculty?: Faculty;
  onSelect: (filiere: Filiere) => void;
  onCalculateEligibility?: (filiere: Filiere) => void;
  userScore?: number;
  isEligible?: boolean;
}

export const FiliereCard: React.FC<FiliereCardProps> = ({
  filiere,
  university,
  faculty,
  onSelect,
  onCalculateEligibility,
  userScore,
  isEligible
}) => {
  const domainInfo = DOMAINS.find(d => d.id === filiere.domain);

  return (
    <div className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 flex flex-col justify-between transition-all hover:shadow-xl hover:shadow-slate-950/50 group relative">
      
      {/* Popular Tag if applicable */}
      {filiere.isPopular && (
        <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow">
          <Sparkles className="w-3 h-3 text-slate-950" />
          <span>Très Demandée</span>
        </div>
      )}

      <div>
        {/* Domain Badge & University Code */}
        <div className="flex items-center gap-2 mb-3 pr-16 flex-wrap">
          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-md border ${domainInfo?.color || 'bg-slate-800 text-slate-300'}`}>
            {domainInfo?.label || filiere.domain}
          </span>
          {university && (
            <span className="text-[10px] font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
              {university.shortName}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition mb-1 leading-snug">
          {filiere.title}
        </h3>

        {/* School / Faculty Name */}
        <p className="text-xs text-slate-400 font-medium mb-3 flex items-center gap-1.5">
          <Building2 className="w-3.5 h-3.5 text-slate-500" />
          <span>{faculty ? `${faculty.shortName} - ${faculty.name}` : filiere.facultyId}</span>
        </p>

        {/* Brief Description */}
        <p className="text-xs text-slate-300 line-clamp-2 mb-4 leading-relaxed">
          {filiere.description}
        </p>

        {/* Allowed BAC Series */}
        <div className="mb-4">
          <div className="text-[11px] font-bold text-slate-400 mb-1.5">Séries de BAC autorisées:</div>
          <div className="flex flex-wrap gap-1">
            {filiere.allowedSeries.map((s) => (
              <span
                key={s}
                className="text-[11px] font-extrabold px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-slate-700"
              >
                Série {s}
              </span>
            ))}
          </div>
        </div>

        {/* Ranking Subjects Preview */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 mb-4 space-y-1.5">
          <div className="text-[11px] font-bold text-slate-400">Matières de classement & Coeffs:</div>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {filiere.rankingSubjects.map((sub, idx) => (
              <span key={idx} className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded text-[11px] font-medium border border-slate-800">
                {sub.name} <strong className="text-emerald-400">×{sub.coefficient}</strong>
              </span>
            ))}
          </div>
        </div>

        {/* Optional calculated score badge if user ran calculator */}
        {userScore !== undefined && (
          <div className={`p-3 rounded-xl border mb-4 flex items-center justify-between ${
            isEligible 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300' 
              : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
          }`}>
            <div>
              <div className="text-[10px] font-semibold uppercase">Votre Moyenne Estimée</div>
              <div className="text-lg font-black">{userScore.toFixed(2)} / 20</div>
            </div>
            <div className="text-right">
              <span className={`text-xs font-extrabold px-2 py-1 rounded ${
                isEligible ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'
              }`}>
                {isEligible ? 'Éligible' : 'Non Éligible'}
              </span>
            </div>
          </div>
        )}

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 mb-4 pt-2 border-t border-slate-800/60">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>{filiere.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span className="truncate">{filiere.campusLocation}</span>
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center gap-2 pt-2">
        <button
          onClick={() => onSelect(filiere)}
          className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs py-2.5 px-3 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1.5"
        >
          <span>Fiche Détaillée</span>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
        </button>

        {onCalculateEligibility && (
          <button
            onClick={() => onCalculateEligibility(filiere)}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-2.5 px-3 rounded-xl transition shadow"
            title="Tester votre moyenne pour cette filière"
          >
            Tester Moyenne
          </button>
        )}
      </div>

    </div>
  );
};
