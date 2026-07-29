import React, { useState, useEffect, useMemo } from 'react';
import { Filiere, BacSeries, DomainType } from './types';
import { FILIERES, DOMAINS, UNIVERSITIES, FACULTIES } from './data/beninData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FiliereCard } from './components/FiliereCard';
import { FiliereDetailModal } from './components/FiliereDetailModal';
import { UniversitySection } from './components/UniversitySection';
import { CalculatorView } from './components/CalculatorView';
import { AIChatView } from './components/AIChatView';
import { AdminDashboard } from './components/AdminDashboard';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';

import { Search, Filter, BookOpen, Sparkles, Building2, Calculator, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [filieres, setFilieres] = useState<Filiere[]>(FILIERES);

  // Filters State
  const [selectedSeries, setSelectedSeries] = useState<BacSeries | 'ALL'>('ALL');
  const [selectedDomain, setSelectedDomain] = useState<DomainType | 'ALL'>('ALL');
  const [selectedUniversity, setSelectedUniversity] = useState<string | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Selected Filiere for Modal
  const [selectedFiliereForModal, setSelectedFiliereForModal] = useState<Filiere | null>(null);

  // Load custom database from localStorage if present
  useEffect(() => {
    const saved = localStorage.getItem('bacplus_benin_filieres');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setFilieres(parsed);
        }
      } catch (e) {
        console.error('Error loading saved filieres:', e);
      }
    }
  }, []);

  // Save changes
  const saveFilieresToStorage = (updated: Filiere[]) => {
    setFilieres(updated);
    localStorage.setItem('bacplus_benin_filieres', JSON.stringify(updated));
  };

  // Admin CRUD Handlers
  const handleAddFiliere = (newFiliere: Filiere) => {
    const updated = [newFiliere, ...filieres];
    saveFilieresToStorage(updated);
  };

  const handleUpdateFiliere = (updatedFiliere: Filiere) => {
    const updated = filieres.map(f => f.id === updatedFiliere.id ? updatedFiliere : f);
    saveFilieresToStorage(updated);
  };

  const handleDeleteFiliere = (id: string) => {
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette filière ?")) {
      const updated = filieres.filter(f => f.id !== id);
      saveFilieresToStorage(updated);
    }
  };

  const handleResetDatabase = () => {
    if (window.confirm("Voulez-vous réinitialiser la base de données avec la liste officielle du Bénin ?")) {
      setFilieres(FILIERES);
      localStorage.removeItem('bacplus_benin_filieres');
    }
  };

  const handleImportDatabase = (imported: Filiere[]) => {
    saveFilieresToStorage(imported);
  };

  // Filtered Filieres list
  const filteredFilieres = useMemo(() => {
    return filieres.filter((f) => {
      // Series filter
      if (selectedSeries !== 'ALL' && !f.allowedSeries.includes(selectedSeries as BacSeries)) {
        return false;
      }
      // Domain filter
      if (selectedDomain !== 'ALL' && f.domain !== selectedDomain) {
        return false;
      }
      // University filter
      if (selectedUniversity !== 'ALL' && f.universityId !== selectedUniversity) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = f.title.toLowerCase().includes(q);
        const matchesCode = f.code.toLowerCase().includes(q);
        const matchesDesc = f.description.toLowerCase().includes(q);
        const matchesCareers = f.careerProspects.some(c => c.toLowerCase().includes(q));
        return matchesTitle || matchesCode || matchesDesc || matchesCareers;
      }
      return true;
    });
  }, [filieres, selectedSeries, selectedDomain, selectedUniversity, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenSearch={() => {
          setActiveTab('filieres');
          window.scrollTo({ top: 300, behavior: 'smooth' });
        }}
      />

      {/* Main View Switcher */}
      <main className="flex-1">
        
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            
            {/* Hero Banner */}
            <Hero
              onNavigate={setActiveTab}
              selectedSeries={selectedSeries}
              setSelectedSeries={setSelectedSeries}
            />

            {/* Quick Filters Bar & Catalog Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 p-4 rounded-2xl border border-slate-800">
                <div className="space-y-1">
                  <h2 className="text-lg font-black text-white flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-emerald-400" />
                    <span>Catalogue des Filières Répertoriées ({filteredFilieres.length})</span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    Consultez les conditions d'accès, matières de classement et coefficients officiels.
                  </p>
                </div>

                {/* Filter Dropdowns */}
                <div className="flex items-center gap-2 flex-wrap">
                  
                  {/* Series Select */}
                  <select
                    value={selectedSeries}
                    onChange={(e) => setSelectedSeries(e.target.value as BacSeries | 'ALL')}
                    className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ALL">Toutes les Séries BAC</option>
                    <option value="C">Série C</option>
                    <option value="D">Série D</option>
                    <option value="A1">Série A1</option>
                    <option value="A2">Série A2</option>
                    <option value="B">Série B</option>
                    <option value="E">Série E</option>
                    <option value="F2">Série F2</option>
                    <option value="F3">Série F3</option>
                    <option value="F4">Série F4</option>
                    <option value="G2">Série G2</option>
                  </select>

                  {/* Domain Select */}
                  <select
                    value={selectedDomain}
                    onChange={(e) => setSelectedDomain(e.target.value as DomainType | 'ALL')}
                    className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ALL">Tous les Domaines</option>
                    {DOMAINS.map(d => (
                      <option key={d.id} value={d.id}>{d.label}</option>
                    ))}
                  </select>

                  {/* University Select */}
                  <select
                    value={selectedUniversity}
                    onChange={(e) => setSelectedUniversity(e.target.value)}
                    className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-emerald-500"
                  >
                    <option value="ALL">Toutes les Universités</option>
                    {UNIVERSITIES.map(u => (
                      <option key={u.id} value={u.id}>{u.shortName} - {u.name}</option>
                    ))}
                  </select>

                </div>
              </div>

              {/* Filieres Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFilieres.map((filiere) => {
                  const uni = UNIVERSITIES.find(u => u.id === filiere.universityId);
                  const fac = FACULTIES.find(fac => fac.id === filiere.facultyId);

                  return (
                    <FiliereCard
                      key={filiere.id}
                      filiere={filiere}
                      university={uni}
                      faculty={fac}
                      onSelect={(f) => setSelectedFiliereForModal(f)}
                      onCalculateEligibility={() => setActiveTab('calculator')}
                    />
                  );
                })}
              </div>

              {/* Universities Overview */}
              <div className="pt-12">
                <UniversitySection
                  selectedUniversityId={selectedUniversity}
                  onSelectUniversity={(id) => {
                    setSelectedUniversity(id);
                    setActiveTab('filieres');
                  }}
                />
              </div>

            </div>

          </div>
        )}

        {/* FILIERES PAGE VIEW */}
        {activeTab === 'filieres' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4">
              <h1 className="text-2xl sm:text-3xl font-black text-white">
                Catalogue Complet des Facultés & Filières au Bénin
              </h1>
              <p className="text-xs sm:text-sm text-slate-300">
                Filtrez selon votre profil BAC, le domaine d'études ou l'université souhaitée (UAC, UP, UNSTIM, UNA).
              </p>

              {/* Search Bar */}
              <div className="relative max-w-xl pt-2">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher par mot-clé (ex: Génie Logiciel, Médecine, Comptabilité, Agronomie...)"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Filters Bar */}
            <div className="flex flex-wrap gap-3 items-center justify-between bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                
                <span className="text-xs font-bold text-slate-400 mr-1">Filtres:</span>

                <select
                  value={selectedSeries}
                  onChange={(e) => setSelectedSeries(e.target.value as BacSeries | 'ALL')}
                  className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold"
                >
                  <option value="ALL">Série: Toutes</option>
                  <option value="C">Série C</option>
                  <option value="D">Série D</option>
                  <option value="A1">Série A1</option>
                  <option value="A2">Série A2</option>
                  <option value="B">Série B</option>
                  <option value="E">Série E</option>
                  <option value="F2">Série F2</option>
                  <option value="F3">Série F3</option>
                  <option value="F4">Série F4</option>
                  <option value="G2">Série G2</option>
                </select>

                <select
                  value={selectedDomain}
                  onChange={(e) => setSelectedDomain(e.target.value as DomainType | 'ALL')}
                  className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold"
                >
                  <option value="ALL">Domaine: Tous</option>
                  {DOMAINS.map(d => (
                    <option key={d.id} value={d.id}>{d.label}</option>
                  ))}
                </select>

                <select
                  value={selectedUniversity}
                  onChange={(e) => setSelectedUniversity(e.target.value)}
                  className="bg-slate-950 text-slate-200 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold"
                >
                  <option value="ALL">Université: Toutes</option>
                  {UNIVERSITIES.map(u => (
                    <option key={u.id} value={u.id}>{u.shortName}</option>
                  ))}
                </select>

              </div>

              <span className="text-xs font-bold text-emerald-400">
                {filteredFilieres.length} filières trouvées
              </span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFilieres.map((filiere) => {
                const uni = UNIVERSITIES.find(u => u.id === filiere.universityId);
                const fac = FACULTIES.find(fac => fac.id === filiere.facultyId);

                return (
                  <FiliereCard
                    key={filiere.id}
                    filiere={filiere}
                    university={uni}
                    faculty={fac}
                    onSelect={(f) => setSelectedFiliereForModal(f)}
                    onCalculateEligibility={() => setActiveTab('calculator')}
                  />
                );
              })}
            </div>

          </div>
        )}

        {/* CALCULATOR VIEW */}
        {activeTab === 'calculator' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <CalculatorView
              filieres={filieres}
              onSelectFiliere={(f) => setSelectedFiliereForModal(f)}
            />
          </div>
        )}

        {/* UNIVERSITIES PAGE */}
        {activeTab === 'universities' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
            <UniversitySection
              selectedUniversityId={selectedUniversity}
              onSelectUniversity={(id) => {
                setSelectedUniversity(id);
                setActiveTab('filieres');
              }}
            />
          </div>
        )}

        {/* AI CHAT VIEW */}
        {activeTab === 'ai-chat' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <AIChatView
              userSeries={selectedSeries !== 'ALL' ? selectedSeries : 'D'}
            />
          </div>
        )}

        {/* ADMIN DASHBOARD */}
        {activeTab === 'admin' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <AdminDashboard
              filieres={filieres}
              onAddFiliere={handleAddFiliere}
              onUpdateFiliere={handleUpdateFiliere}
              onDeleteFiliere={handleDeleteFiliere}
              onResetDatabase={handleResetDatabase}
              onImportDatabase={handleImportDatabase}
            />
          </div>
        )}

        {/* CONTACT VIEW */}
        {activeTab === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <ContactView />
          </div>
        )}

      </main>

      {/* Floating WhatsApp Action Button */}
      <a
        href="https://wa.me/2290193564869?text=Bonjour%20SONON%20F%C3%A9r%C3%A9ol,%20j'ai%20une%20question%20sur%20Bac%2Bb%C3%A9nin"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-4 py-3 rounded-full shadow-2xl shadow-emerald-500/40 border-2 border-emerald-300 transition-all transform hover:scale-105"
        title="Contacter SONON Féréol sur WhatsApp (+229 01 93 56 48 69)"
      >
        <MessageCircle className="w-6 h-6 fill-slate-950 text-emerald-500" />
        <span className="hidden sm:inline text-xs font-black">WhatsApp • SONON Féréol</span>
      </a>

      {/* Filiere Detailed Modal View */}
      <FiliereDetailModal
        filiere={selectedFiliereForModal}
        university={UNIVERSITIES.find(u => u.id === selectedFiliereForModal?.universityId)}
        faculty={FACULTIES.find(fac => fac.id === selectedFiliereForModal?.facultyId)}
        onClose={() => setSelectedFiliereForModal(null)}
        onOpenCalculator={() => {
          setSelectedFiliereForModal(null);
          setActiveTab('calculator');
        }}
      />

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

    </div>
  );
}
