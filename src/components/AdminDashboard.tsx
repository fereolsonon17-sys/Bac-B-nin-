import React, { useState } from 'react';
import { Filiere, University, Faculty, BacSeries, DomainType } from '../types';
import { UNIVERSITIES, FACULTIES, DOMAINS } from '../data/beninData';
import { ShieldCheck, Plus, Trash2, Edit3, Download, Upload, RefreshCw, CheckCircle, Search, Building2 } from 'lucide-react';

interface AdminDashboardProps {
  filieres: Filiere[];
  onAddFiliere: (filiere: Filiere) => void;
  onUpdateFiliere: (filiere: Filiere) => void;
  onDeleteFiliere: (id: string) => void;
  onResetDatabase: () => void;
  onImportDatabase: (data: Filiere[]) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  filieres,
  onAddFiliere,
  onUpdateFiliere,
  onDeleteFiliere,
  onResetDatabase,
  onImportDatabase
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('');
  const [universityId, setUniversityId] = useState('uac');
  const [facultyId, setFacultyId] = useState('epac');
  const [domain, setDomain] = useState<DomainType>('sciences_tech');
  const [duration, setDuration] = useState('3 ans (Licence)');
  const [degreeLevel, setDegreeLevel] = useState<'Licence' | 'Master' | 'Ingénieur' | 'Doctorat'>('Licence');
  const [description, setDescription] = useState('');
  const [campusLocation, setCampusLocation] = useState('Campus Calavi');
  const [allowedSeriesInput, setAllowedSeriesInput] = useState('C, D, E');
  const [careerProspectsInput, setCareerProspectsInput] = useState('Ingénieur, Consultant');
  const [minAverageToApply, setMinAverageToApply] = useState('12.0');
  const [boursierTuition, setBoursierTuition] = useState('Bourse nationale');
  const [payantTuition, setPayantTuition] = useState('300 000 FCFA / an');

  const handleOpenNew = () => {
    setEditingId(null);
    setTitle('');
    setCode('');
    setUniversityId('uac');
    setFacultyId('epac');
    setDomain('sciences_tech');
    setDuration('3 ans (Licence)');
    setDegreeLevel('Licence');
    setDescription('');
    setCampusLocation('Abomey-Calavi');
    setAllowedSeriesInput('C, D, E');
    setCareerProspectsInput('Ingénieur Logiciel, Chef de projet');
    setMinAverageToApply('12.0');
    setBoursierTuition('Prise en charge par l\'État');
    setPayantTuition('350 000 FCFA / an');
    setShowForm(true);
  };

  const handleEdit = (f: Filiere) => {
    setEditingId(f.id);
    setTitle(f.title);
    setCode(f.code);
    setUniversityId(f.universityId);
    setFacultyId(f.facultyId);
    setDomain(f.domain);
    setDuration(f.duration);
    setDegreeLevel(f.degreeLevel);
    setDescription(f.description);
    setCampusLocation(f.campusLocation);
    setAllowedSeriesInput(f.allowedSeries.join(', '));
    setCareerProspectsInput(f.careerProspects.join(', '));
    setMinAverageToApply(f.minAverageToApply ? String(f.minAverageToApply) : '12.0');
    setBoursierTuition(f.tuitionInfo.boursier);
    setPayantTuition(f.tuitionInfo.payant);
    setShowForm(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const allowedSeries = allowedSeriesInput
      .split(',')
      .map(s => s.trim().toUpperCase() as BacSeries)
      .filter(Boolean);

    const careerProspects = careerProspectsInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const newFiliere: Filiere = {
      id: editingId || `filiere-${Date.now()}`,
      title,
      code,
      universityId,
      facultyId,
      domain,
      duration,
      degreeLevel,
      description,
      careerProspects,
      allowedSeries,
      rankingSubjects: [
        { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
        { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 3 },
        { subjectKey: 'francais', name: 'Français', coefficient: 2 }
      ],
      minAverageToApply: parseFloat(minAverageToApply) || 12.0,
      tuitionInfo: {
        boursier: boursierTuition,
        payant: payantTuition
      },
      campusLocation
    };

    if (editingId) {
      onUpdateFiliere(newFiliere);
    } else {
      onAddFiliere(newFiliere);
    }

    setShowForm(false);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filieres, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `bacplus_benin_database_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed)) {
          onImportDatabase(parsed);
          alert('Base de données importée avec succès !');
        }
      } catch (err) {
        alert('Fichier JSON invalide.');
      }
    };
    reader.readAsText(file);
  };

  const filtered = filieres.filter(f => 
    f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.universityId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Admin Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/30">
            <ShieldCheck className="w-4 h-4" />
            <span>Panneau Administrateur - Gestion des Données</span>
          </div>
          <h1 className="text-2xl font-black text-white">
            Tableau de Bord & Base de Données
          </h1>
          <p className="text-xs text-slate-300">
            Gérez la liste des filières, mettez à jour les coefficients, ajoutez de nouvelles écoles ou exportez le catalogue.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleOpenNew}
            className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter une Filière</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5"
            title="Exporter la base de données au format JSON"
          >
            <Download className="w-4 h-4 text-emerald-400" />
            <span>Exporter JSON</span>
          </button>

          <label className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-4 h-4 text-teal-400" />
            <span>Importer JSON</span>
            <input type="file" accept=".json" onChange={handleImportFile} className="hidden" />
          </label>

          <button
            onClick={onResetDatabase}
            className="px-3.5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-bold border border-rose-500/30 flex items-center gap-1.5"
            title="Réinitialiser avec les données officielles du Bénin"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Réinitialiser</span>
          </button>
        </div>
      </div>

      {/* Form Modal / Section */}
      {showForm && (
        <form onSubmit={handleSave} className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-6 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white">
              {editingId ? 'Modifier la Filière' : 'Ajouter une Nouvelle Filière'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Fermer
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-bold mb-1">Intitulé de la Filière</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Génie Logiciel & Systèmes"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Code Filière</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ex: IFRI-GL"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Université Publique</label>
              <select
                value={universityId}
                onChange={(e) => setUniversityId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              >
                {UNIVERSITIES.map(u => (
                  <option key={u.id} value={u.id}>{u.shortName} - {u.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Faculté / École</label>
              <select
                value={facultyId}
                onChange={(e) => setFacultyId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              >
                {FACULTIES.filter(f => f.universityId === universityId).map(f => (
                  <option key={f.id} value={f.id}>{f.shortName} - {f.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Séries BAC Autorisées (séparées par virgules)</label>
              <input
                type="text"
                value={allowedSeriesInput}
                onChange={(e) => setAllowedSeriesInput(e.target.value)}
                placeholder="Ex: C, D, E, F2"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Moyenne minimale indicative (/20)</label>
              <input
                type="number"
                step="0.5"
                value={minAverageToApply}
                onChange={(e) => setMinAverageToApply(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-300 font-bold mb-1">Description & Présentation</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-slate-300 font-bold mb-1">Débouchés professionnels (séparés par virgules)</label>
              <input
                type="text"
                value={careerProspectsInput}
                onChange={(e) => setCareerProspectsInput(e.target.value)}
                placeholder="Ex: Développeur Web, Chef de projet Tech, Consultant"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs shadow"
            >
              Enregistrer
            </button>
          </div>
        </form>
      )}

      {/* Database Search & Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une filière ou université..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <span className="text-xs text-slate-400 font-medium">
            Total: <strong>{filtered.length} filières</strong>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 font-bold uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Code / Intitulé</th>
                <th className="px-4 py-3">Université</th>
                <th className="px-4 py-3">Séries</th>
                <th className="px-4 py-3">Durée</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map((f) => (
                <tr key={f.id} className="hover:bg-slate-800/40">
                  <td className="px-4 py-3">
                    <div className="font-bold text-white">{f.title}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{f.code}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-emerald-400">{f.universityId.toUpperCase()}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {f.allowedSeries.map(s => (
                        <span key={s} className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px]">
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-400">{f.duration}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit(f)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
                        title="Modifier"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDeleteFiliere(f.id)}
                        className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
