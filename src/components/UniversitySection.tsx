import React from 'react';
import { UNIVERSITIES, FACULTIES } from '../data/beninData';
import { Building2, MapPin, ExternalLink, GraduationCap, Users } from 'lucide-react';

interface UniversitySectionProps {
  selectedUniversityId: string | 'ALL';
  onSelectUniversity: (uniId: string | 'ALL') => void;
}

export const UniversitySection: React.FC<UniversitySectionProps> = ({
  selectedUniversityId,
  onSelectUniversity
}) => {
  return (
    <div className="space-y-8">
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h2 className="text-2xl font-black text-white">
          Les 4 Universités Publiques du Bénin
        </h2>
        <p className="text-xs text-slate-400">
          Découvrez les établissements publics d'enseignement supérieur agréés par le Ministère de l'Enseignement Supérieur et de la Recherche Scientifique (MESRS Bénin).
        </p>
      </div>

      {/* University Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UNIVERSITIES.map((uni) => {
          const facultiesCount = FACULTIES.filter(f => f.universityId === uni.id).length;
          const isSelected = selectedUniversityId === uni.id;

          return (
            <div
              key={uni.id}
              className={`bg-slate-900 border rounded-2xl p-6 transition-all flex flex-col justify-between ${
                isSelected ? 'border-emerald-500 shadow-lg shadow-emerald-500/10' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={uni.logo}
                      alt={uni.name}
                      className="w-14 h-14 rounded-2xl object-cover border border-slate-700 bg-slate-800"
                    />
                    <div>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 uppercase">
                        {uni.code}
                      </span>
                      <h3 className="text-lg font-bold text-white leading-tight mt-1">
                        {uni.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  {uni.description}
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-6 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>Ville: <strong>{uni.city}</strong></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-emerald-400" />
                    <span>Facultés: <strong>{facultiesCount} Écoles</strong></span>
                  </div>
                  {uni.studentCount && (
                    <div className="flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-emerald-400" />
                      <span>Étudiants: <strong>{uni.studentCount}</strong></span>
                    </div>
                  )}
                  {uni.creationYear && (
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-emerald-400" />
                      <span>Fondée en: <strong>{uni.creationYear}</strong></span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800">
                {uni.website && (
                  <a
                    href={uni.website}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-slate-400 hover:text-emerald-400 flex items-center gap-1 transition"
                  >
                    <span>Site Officiel</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  onClick={() => onSelectUniversity(isSelected ? 'ALL' : uni.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 shadow'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                  }`}
                >
                  {isSelected ? 'Affichage de toutes les universités' : `Voir les filières de ${uni.shortName}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
