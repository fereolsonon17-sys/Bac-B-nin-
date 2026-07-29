import React from 'react';
import { Filiere, University, Faculty } from '../types';
import { DOMAINS } from '../data/beninData';
import { X, Building2, MapPin, Clock, GraduationCap, Briefcase, Calculator, BookOpen, ShieldCheck, DollarSign } from 'lucide-react';

interface FiliereDetailModalProps {
  filiere: Filiere | null;
  university?: University;
  faculty?: Faculty;
  onClose: () => void;
  onOpenCalculator: (filiere: Filiere) => void;
}

export const FiliereDetailModal: React.FC<FiliereDetailModalProps> = ({
  filiere,
  university,
  faculty,
  onClose,
  onOpenCalculator
}) => {
  if (!filiere) return null;

  const domainInfo = DOMAINS.find(d => d.id === filiere.domain);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl my-8 relative text-white animate-in fade-in duration-200">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 border-b border-slate-800 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2 flex-wrap pr-10">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${domainInfo?.color || 'bg-slate-800 text-slate-300'}`}>
              {domainInfo?.label || filiere.domain}
            </span>
            {university && (
              <span className="text-xs font-extrabold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded">
                {university.shortName} - {university.name}
              </span>
            )}
          </div>

          <h2 className="text-2xl font-black text-white mb-2 leading-tight">
            {filiere.title}
          </h2>

          <div className="flex items-center gap-4 text-xs text-slate-400 flex-wrap">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <strong>{faculty ? faculty.name : filiere.facultyId}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{filiere.campusLocation}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{filiere.duration}</span>
            </span>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          
          {/* Presentation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Présentation & Description de la Filière</span>
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              {filiere.description}
            </p>
          </div>

          {/* Admission Conditions & Series */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Séries de BAC Autorisées</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {filiere.allowedSeries.map((s) => (
                  <span
                    key={s}
                    className="text-xs font-black px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                  >
                    Série {s}
                  </span>
                ))}
              </div>
              {filiere.minAverageToApply && (
                <p className="text-xs text-slate-400 mt-3 pt-2 border-t border-slate-800">
                  Moyenne indicative recommandée: <strong className="text-emerald-400">{filiere.minAverageToApply}/20</strong>
                </p>
              )}
            </div>

            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-400" />
                <span>Diplôme & Niveau délivré</span>
              </h3>
              <p className="text-sm font-bold text-white mb-1">
                {filiere.degreeLevel} ({filiere.duration})
              </p>
              <p className="text-xs text-slate-400">
                L'inscription est régie par la commission nationale d'orientation du MESRS Bénin.
              </p>
            </div>

          </div>

          {/* Ranking Subjects & Coefficients */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              <span>Matières de Classement Officiellement Prises en Compte</span>
            </h3>

            <div className="bg-slate-950/60 rounded-xl border border-slate-800 overflow-hidden">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-800/80 text-slate-400 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="px-4 py-2.5">Matière du BAC</th>
                    <th className="px-4 py-2.5 text-center">Coefficient</th>
                    <th className="px-4 py-2.5 text-right">Rôle dans la Moyenne</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filiere.rankingSubjects.map((sub, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/30">
                      <td className="px-4 py-2.5 font-bold text-white">{sub.name}</td>
                      <td className="px-4 py-2.5 text-center font-black text-emerald-400">× {sub.coefficient}</td>
                      <td className="px-4 py-2.5 text-right text-slate-400">Pondéré à {sub.coefficient} point(s)</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Career Opportunities */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              <span>Débouchés Professionnels & Métiers</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {filiere.careerProspects.map((career, idx) => (
                <div key={idx} className="flex items-start gap-2 bg-slate-950/40 p-3 rounded-xl border border-slate-800/60">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="text-xs text-slate-200 font-medium">{career}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tuition Fees */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-400 mb-3 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              <span>Frais de Formation (Boursier vs Titre Payant)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-3.5 rounded-xl">
                <div className="text-xs font-bold text-emerald-300 mb-1">Étudiants Boursiers / Allocataires</div>
                <div className="text-xs text-slate-300">{filiere.tuitionInfo.boursier}</div>
              </div>

              <div className="bg-slate-800/60 border border-slate-700 p-3.5 rounded-xl">
                <div className="text-xs font-bold text-slate-300 mb-1">Étudiants à Titre Payant (Non Boursiers)</div>
                <div className="text-xs text-slate-300 font-bold text-white">{filiere.tuitionInfo.payant}</div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400">
            Université: <strong className="text-white">{university?.name || filiere.universityId}</strong>
          </p>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs"
            >
              Fermer
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenCalculator(filiere);
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-xs shadow flex items-center gap-2"
            >
              <Calculator className="w-4 h-4 text-slate-950" />
              <span>Calculer ma Moyenne pour cette filière</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
