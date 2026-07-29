import React, { useState, useEffect } from 'react';
import { BacSeries, UserGrades, Filiere, CalculationResult } from '../types';
import { FILIERES, SUBJECT_LABELS, SERIES_SUBJECTS, UNIVERSITIES, FACULTIES } from '../data/beninData';
import { BAC_SERIES_LIST, BacSeriesInfo } from '../data/bacSeriesData';
import { evaluateAllFilieres } from '../utils/calculator';
import { Calculator, CheckCircle2, AlertTriangle, XCircle, FileText, Info, ChevronDown, ChevronUp, BookOpen, ExternalLink } from 'lucide-react';

interface CalculatorViewProps {
  filieres: Filiere[];
  onSelectFiliere: (filiere: Filiere) => void;
  preselectedFiliere?: Filiere | null;
}

export const CalculatorView: React.FC<CalculatorViewProps> = ({
  filieres,
  onSelectFiliere,
}) => {
  const [series, setSeries] = useState<BacSeries>('D');
  const [grades, setGrades] = useState<Partial<UserGrades>>({
    svt: 15,
    maths: 14,
    pct: 13,
    francais: 12,
    anglais: 14,
    philo: 11,
    hg: 13,
    eps: 15
  });

  const [results, setResults] = useState<CalculationResult[]>([]);
  const [calculated, setCalculated] = useState(false);
  const [filterMode, setFilterMode] = useState<'ALL' | 'ELIGIBLE' | 'NON_ELIGIBLE'>('ELIGIBLE');
  const [showOfficialGuide, setShowOfficialGuide] = useState(false);
  const [selectedGuideCategory, setSelectedGuideCategory] = useState<string>('TOUS');

  const currentSeriesInfo = BAC_SERIES_LIST.find(s => s.code === series) || BAC_SERIES_LIST[4];

  // Load saved grades if available in localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bacplus_user_grades');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.series) setSeries(parsed.series);
        if (parsed.grades) setGrades(parsed.grades);
      } catch (e) {
        console.error('Failed to parse saved grades:', e);
      }
    }
  }, []);

  // Update series subjects defaults when series changes
  const handleSeriesChange = (newSeries: BacSeries) => {
    setSeries(newSeries);
    const seriesInfo = BAC_SERIES_LIST.find(s => s.code === newSeries);
    const newGrades: Partial<UserGrades> = {};

    if (seriesInfo) {
      seriesInfo.subjects.forEach(sub => {
        newGrades[sub.key as keyof UserGrades] = grades[sub.key as keyof UserGrades] ?? 12;
      });
    } else {
      const requiredSubjectKeys = SERIES_SUBJECTS[newSeries] || [];
      requiredSubjectKeys.forEach((key) => {
        newGrades[key as keyof UserGrades] = grades[key as keyof UserGrades] ?? 12;
      });
    }

    setGrades(newGrades);
    setCalculated(false);
  };

  const handleGradeChange = (key: string, value: string) => {
    const num = Math.min(20, Math.max(0, parseFloat(value) || 0));
    setGrades(prev => ({
      ...prev,
      [key]: num
    }));
    setCalculated(false);
  };

  const handleCalculate = () => {
    const computed = evaluateAllFilieres(filieres, series, grades);
    setResults(computed);
    setCalculated(true);

    // Save to local storage
    localStorage.setItem('bacplus_user_grades', JSON.stringify({ series, grades }));
  };

  // Filter results
  const filteredResults = results.filter(r => {
    if (filterMode === 'ELIGIBLE') return r.isEligible;
    if (filterMode === 'NON_ELIGIBLE') return !r.isEligible;
    return true;
  });

  const allSeriesCodes: BacSeries[] = ['A1', 'A2', 'B', 'C', 'D', 'E', 'EA', 'F1', 'F2', 'F3', 'F4', 'G1', 'G2', 'G3', 'DEAT', 'DT'];

  const filteredGuideSeries = BAC_SERIES_LIST.filter(s => {
    if (selectedGuideCategory === 'TOUS') return true;
    return s.category === selectedGuideCategory;
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
              <Calculator className="w-4 h-4" />
              <span>Arrêté Interministériel MESRS - Office du Baccalauréat Bénin</span>
            </div>

            <button
              onClick={() => setShowOfficialGuide(!showOfficialGuide)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-emerald-300 border border-slate-700 transition"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{showOfficialGuide ? 'Masquer le Guide Officiel' : 'Guide des Séries & Coefficients Officiels'}</span>
              {showOfficialGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Calculateur de Moyenne de Classement MESRS
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Mettez à jour vos notes du Baccalauréat selon votre série (A1, A2, B, C, D, E, EA, F1-F4, G1-G3, DEAT, DT) pour connaître instantanément votre score pondéré officiel et les filières accessibles dans toutes les universités publiques du Bénin.
          </p>
        </div>
      </div>

      {/* Official Series & Coefficients Guide Accordion */}
      {showOfficialGuide && (
        <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-6 animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 flex-wrap gap-3">
            <div>
              <h2 className="text-lg font-black text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                <span>Nomenclature Officielle des Séries & Coefficients du BAC Béninois</span>
              </h2>
              <p className="text-xs text-slate-400">Source: Office du Baccalauréat du Bénin (MESRS / METFP)</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['TOUS', 'Général Littéraire', 'Général Scientifique', 'Technique Industrielle', 'Tertiaire & Gestion', 'Agricole & Spécialisé'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedGuideCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    selectedGuideCategory === cat
                      ? 'bg-emerald-500 text-slate-950 font-black'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredGuideSeries.map(seriesInfo => (
              <div key={seriesInfo.code} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded border border-emerald-500/30">
                    Série {seriesInfo.code}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    Total Coeff: <strong className="text-white">{seriesInfo.totalCoefficient}</strong> (Moyenne sur {seriesInfo.totalCoefficient * 20} pts)
                  </span>
                </div>

                <h3 className="text-sm font-bold text-white">{seriesInfo.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{seriesInfo.description}</p>

                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-bold text-slate-300 uppercase tracking-wider">Matières & Coefficients:</div>
                  <div className="grid grid-cols-1 gap-1 text-xs">
                    {seriesInfo.subjects.map(sub => (
                      <div key={sub.key} className="flex items-center justify-between bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                        <span className="text-slate-200 font-medium">
                          {sub.name} {sub.isPratique && <span className="text-[10px] text-amber-400 font-bold ml-1">(Pratique)</span>}
                        </span>
                        <div className="flex items-center gap-2">
                          {sub.duration && <span className="text-[10px] text-slate-400">{sub.duration}</span>}
                          <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                            Coeff {sub.coefficient}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Calculator Inputs Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
        
        {/* Step 1: Choose BAC Series */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-3">
            Étape 1: Sélectionnez votre Série du BAC Béninois
          </label>
          <div className="flex flex-wrap gap-2">
            {allSeriesCodes.map((s) => (
              <button
                key={s}
                onClick={() => handleSeriesChange(s)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition ${
                  series === s
                    ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 font-black scale-105'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                Série {s}
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Enter Notes */}
        <div>
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                Étape 2: Saisissez vos Notes obtenues au BAC (sur 20)
              </label>
              <span className="text-[11px] text-slate-400">
                Matières et coefficients officiels du Baccalauréat pour la <strong className="text-emerald-400">{currentSeriesInfo.name}</strong>
              </span>
            </div>
            <div className="bg-slate-800 px-3 py-1 rounded-lg border border-slate-700 text-xs font-bold text-slate-300">
              Coeff Total Série: <span className="text-emerald-400 font-black">{currentSeriesInfo.totalCoefficient}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {currentSeriesInfo.subjects.map((sub) => {
              const value = grades[sub.key as keyof UserGrades] ?? '';

              return (
                <div key={sub.key} className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between gap-1">
                    <label className="text-xs font-bold text-slate-200 block truncate" title={sub.name}>
                      {sub.name}
                    </label>
                    <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                      Coeff {sub.coefficient}
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      max="20"
                      step="0.25"
                      value={value}
                      onChange={(e) => handleGradeChange(sub.key, e.target.value)}
                      placeholder="Note /20"
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white font-bold focus:outline-none focus:border-emerald-500 pr-12"
                    />
                    <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-medium">
                      / 20
                    </span>
                  </div>

                  {sub.duration && (
                    <div className="text-[10px] text-slate-500">
                      Durée d'épreuve: {sub.duration} {sub.isPratique && '• Pratique'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Submit Calculate Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Formule de classement: <strong>∑(Note × Coeff) / ∑(Coeff)</strong> calculée selon le barème officiel MESRS.</span>
          </p>

          <button
            onClick={handleCalculate}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2.5 transition transform hover:scale-[1.02]"
          >
            <Calculator className="w-5 h-5 text-slate-950" />
            <span>Calculer mes Moyennes & Éligibilité</span>
          </button>
        </div>

      </div>

      {/* Results Section */}
      {calculated && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Filter Tabs */}
          <div className="flex items-center justify-between bg-slate-900 p-2 rounded-2xl border border-slate-800 flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setFilterMode('ELIGIBLE')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  filterMode === 'ELIGIBLE'
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Filières Éligibles ({results.filter(r => r.isEligible).length})</span>
              </button>

              <button
                onClick={() => setFilterMode('ALL')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  filterMode === 'ALL'
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <span>Toutes les Filières ({results.length})</span>
              </button>

              <button
                onClick={() => setFilterMode('NON_ELIGIBLE')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  filterMode === 'NON_ELIGIBLE'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <XCircle className="w-4 h-4" />
                <span>Non Éligibles ({results.filter(r => !r.isEligible).length})</span>
              </button>
            </div>

            <span className="text-xs text-slate-400 font-medium px-3">
              Trié par score de classement décroissant
            </span>
          </div>

          {/* Results List */}
          {filteredResults.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-2">
              <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-sm font-bold text-white">Aucune filière trouvée pour ce filtre.</p>
              <p className="text-xs">Essayez de modifier le filtre pour afficher toutes les filières.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredResults.map((result) => {
                const f = result.filiere;
                const uni = UNIVERSITIES.find(u => u.id === f.universityId);
                const fac = FACULTIES.find(fac => fac.id === f.facultyId);

                return (
                  <div
                    key={f.id}
                    className={`bg-slate-900 border rounded-2xl p-5 transition-all ${
                      result.isEligible 
                        ? 'border-emerald-500/40 hover:border-emerald-500' 
                        : 'border-slate-800 opacity-80'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      
                      {/* Left: Info */}
                      <div className="space-y-2 max-w-xl">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded ${
                            result.isEligible ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500/20 text-rose-300'
                          }`}>
                            {result.isEligible ? 'Éligibilité Confirmée' : 'Non Éligible'}
                          </span>
                          
                          {uni && (
                            <span className="text-[10px] font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                              {uni.shortName}
                            </span>
                          )}

                          <span className="text-[10px] text-slate-400">
                            {fac?.shortName}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-white">
                          {f.title}
                        </h3>

                        {/* Breakdown of calculation */}
                        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                          {result.notesBreakdown.map((nb, i) => (
                            <span key={i} className="bg-slate-950 px-2 py-1 rounded text-[11px] border border-slate-800">
                              {nb.subjectName}: <strong>{nb.note}/20</strong> (Coeff {nb.coeff})
                            </span>
                          ))}
                        </div>

                        {!result.isSeriesAllowed && (
                          <p className="text-xs text-rose-400 flex items-center gap-1 font-medium">
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Série {series} non autorisée pour cette filière (Séries autorisées: {f.allowedSeries.join(', ')})</span>
                          </p>
                        )}
                      </div>

                      {/* Right: Score & CTA */}
                      <div className="flex items-center justify-between md:justify-end gap-6 bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                        <div className="text-right">
                          <div className="text-[10px] text-slate-400 uppercase font-semibold">Moyenne de Classement</div>
                          <div className={`text-2xl font-black ${result.isEligible ? 'text-emerald-400' : 'text-slate-400'}`}>
                            {result.averageScore.toFixed(2)} <span className="text-xs font-normal text-slate-500">/ 20</span>
                          </div>
                          {f.minAverageToApply && (
                            <div className="text-[10px] text-slate-500">
                              Min. requis: {f.minAverageToApply}/20
                            </div>
                          )}
                        </div>

                        <button
                          onClick={() => onSelectFiliere(f)}
                          className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold border border-slate-700 shrink-0"
                        >
                          Fiche Détaillée
                        </button>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      )}

    </div>
  );
};
