import { BacSeries } from '../types';

export interface BacSubjectDetail {
  key: string;
  name: string;
  coefficient: number;
  duration?: string;
  isPratique?: boolean;
}

export interface BacSeriesInfo {
  code: BacSeries;
  name: string;
  category: 'Général Littéraire' | 'Général Scientifique' | 'Technique Industrielle' | 'Tertiaire & Gestion' | 'Agricole & Spécialisé';
  totalCoefficient: number;
  description: string;
  subjects: BacSubjectDetail[];
}

export const BAC_SERIES_LIST: BacSeriesInfo[] = [
  {
    code: 'A1',
    name: 'Série A1 - Lettres et Langues',
    category: 'Général Littéraire',
    totalCoefficient: 22,
    description: 'Orientée vers les langues vivantes, les lettres, la littérature et la philosophie.',
    subjects: [
      { key: 'francais', name: 'Français', coefficient: 5, duration: '4 heures' },
      { key: 'philo', name: 'Philosophie', coefficient: 4, duration: '4 heures' },
      { key: 'hg', name: 'Histoire-Géographie', coefficient: 3, duration: '4 heures' },
      { key: 'lv1', name: 'Langue vivante 1 (Anglais / Allemand / Espagnol)', coefficient: 3, duration: '3 heures' },
      { key: 'lv2', name: 'Langue vivante 2', coefficient: 2, duration: '2 heures' },
      { key: 'maths', name: 'Mathématiques', coefficient: 2, duration: '1 heure 30' },
      { key: 'svt', name: 'SVT', coefficient: 2, duration: '1 heure 30' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'A2',
    name: 'Série A2 - Sciences Humaines et Lettres',
    category: 'Général Littéraire',
    totalCoefficient: 22,
    description: 'Axée sur l\'histoire, la géographie, les lettres et la philosophie.',
    subjects: [
      { key: 'hg', name: 'Histoire-Géographie', coefficient: 5, duration: '4 heures' },
      { key: 'francais', name: 'Français', coefficient: 4, duration: '4 heures' },
      { key: 'philo', name: 'Philosophie', coefficient: 3, duration: '4 heures' },
      { key: 'lv1', name: 'Langue vivante 1 (Anglais)', coefficient: 3, duration: '3 heures' },
      { key: 'lv2', name: 'Langue vivante 2', coefficient: 2, duration: '2 heures' },
      { key: 'maths', name: 'Mathématiques', coefficient: 2, duration: '1 heure 30' },
      { key: 'svt', name: 'SVT', coefficient: 2, duration: '1 heure 30' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'B',
    name: 'Série B - Sciences Économiques et Sociales',
    category: 'Tertiaire & Gestion',
    totalCoefficient: 22,
    description: 'Dédiée aux sciences économiques, à l\'histoire-géographie et aux langues.',
    subjects: [
      { key: 'eco', name: 'Économie', coefficient: 4, duration: '4 heures' },
      { key: 'francais', name: 'Français', coefficient: 4, duration: '4 heures' },
      { key: 'hg', name: 'Histoire-Géographie', coefficient: 4, duration: '4 heures' },
      { key: 'philo', name: 'Philosophie', coefficient: 3, duration: '4 heures' },
      { key: 'lv1', name: 'Langue vivante 1 (Anglais)', coefficient: 2, duration: '3 heures' },
      { key: 'maths', name: 'Mathématiques', coefficient: 2, duration: '1 heure 30' },
      { key: 'svt', name: 'SVT', coefficient: 2, duration: '1 heure 30' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'C',
    name: 'Série C - Mathématiques et Sciences Physiques',
    category: 'Général Scientifique',
    totalCoefficient: 22,
    description: 'La série scientifique reine axée sur les mathématiques et la physique-chimie.',
    subjects: [
      { key: 'maths', name: 'Mathématiques', coefficient: 6, duration: '4 heures' },
      { key: 'pct', name: 'Sciences Physiques (PCT)', coefficient: 5, duration: '4 heures' },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '4 heures' },
      { key: 'anglais', name: 'Anglais (LV1)', coefficient: 2, duration: '3 heures' },
      { key: 'svt', name: 'SVT', coefficient: 2, duration: '2 heures' },
      { key: 'hg', name: 'Histoire-Géographie', coefficient: 2, duration: '2 heures' },
      { key: 'philo', name: 'Philosophie', coefficient: 2, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'D',
    name: 'Série D - Mathématiques et Sciences de la Vie et de la Terre',
    category: 'Général Scientifique',
    totalCoefficient: 22,
    description: 'Spécialisée en sciences de la terre et du vivant, physique-chimie et mathématiques.',
    subjects: [
      { key: 'svt', name: 'SVT (Sciences de la Vie et de la Terre)', coefficient: 5, duration: '3 heures' },
      { key: 'maths', name: 'Mathématiques', coefficient: 4, duration: '4 heures' },
      { key: 'pct', name: 'Sciences Physiques (PCT)', coefficient: 4, duration: '4 heures' },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '4 heures' },
      { key: 'anglais', name: 'Anglais (LV1)', coefficient: 2, duration: '3 heures' },
      { key: 'hg', name: 'Histoire-Géographie', coefficient: 2, duration: '2 heures' },
      { key: 'philo', name: 'Philosophie', coefficient: 2, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'E',
    name: 'Série E - Mathématiques et Technique (Génie Mécanique)',
    category: 'Technique Industrielle',
    totalCoefficient: 20,
    description: 'Combinaison de mathématiques pures, sciences physiques et construction mécanique.',
    subjects: [
      { key: 'maths', name: 'Mathématiques', coefficient: 5, duration: '4 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 4, duration: '4 heures' },
      { key: 'construction_mec', name: 'Construction Mécanique', coefficient: 3, duration: '5 heures' },
      { key: 'tp_manipulation', name: 'Manipulation (Travaux Pratiques)', coefficient: 3, duration: '5 heures', isPratique: true },
      { key: 'etude_fab', name: 'Étude de Fabrication / Technologie', coefficient: 2, duration: '2 heures' },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '4 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'EA',
    name: 'Filière Eau et Assainissement (EA)',
    category: 'Technique Industrielle',
    totalCoefficient: 26,
    description: 'Spécialité technique en génie de l\'eau, assainissement et ressources hydrauliques.',
    subjects: [
      { key: 'traitement_eau', name: 'Traitement de l\'eau (TP)', coefficient: 4, duration: '6 heures', isPratique: true },
      { key: 'mobilisation_eau', name: 'Mobilisation des ressources en eau', coefficient: 4, duration: '4 heures' },
      { key: 'projet_expl', name: 'Projet d\'exploitation', coefficient: 4, duration: '5 heures' },
      { key: 'reseaux_hydr', name: 'Réseaux hydrauliques (TP)', coefficient: 3, duration: '4 heures', isPratique: true },
      { key: 'maths', name: 'Mathématiques', coefficient: 3, duration: '3 heures' },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '3 heures' },
      { key: 'assainissement', name: 'Assainissement', coefficient: 2, duration: '3 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 2, duration: '2 heures' },
      { key: 'anglais', name: 'Anglais', coefficient: 1, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'F1',
    name: 'Série F1 - Construction Mécanique',
    category: 'Technique Industrielle',
    totalCoefficient: 23,
    description: 'Génie mécanique, fabrication industrielle, automatisme et outillage.',
    subjects: [
      { key: 'construction_mec', name: 'Construction Mécanique', coefficient: 3, duration: '6 heures' },
      { key: 'analyse_fab', name: 'Analyse de Fabrication', coefficient: 3, duration: '4 heures' },
      { key: 'maths', name: 'Mathématiques', coefficient: 3, duration: '4 heures' },
      { key: 'tp_f1', name: 'Travaux Pratiques (TP)', coefficient: 3, duration: '8 à 12h', isPratique: true },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '3 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 2, duration: '3 heures' },
      { key: 'mecanique', name: 'Mécanique', coefficient: 2, duration: '4 heures' },
      { key: 'automatique', name: 'Automatique', coefficient: 2, duration: '2 heures' },
      { key: 'outillage', name: 'Étude d\'outillage', coefficient: 2, duration: '4 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'F2',
    name: 'Série F2 - Électronique',
    category: 'Technique Industrielle',
    totalCoefficient: 23,
    description: 'Électronique, systèmes numériques, télécommunications et maquettes.',
    subjects: [
      { key: 'maquette_tp', name: 'Réalisation de Maquette (TP)', coefficient: 4, duration: '8 heures', isPratique: true },
      { key: 'syst_tech', name: 'Étude d\'un Système Technique', coefficient: 4, duration: '4 heures' },
      { key: 'mesures_tp', name: 'Mesures et Essais de Labo (TP)', coefficient: 3, duration: '4 heures', isPratique: true },
      { key: 'maths', name: 'Mathématiques', coefficient: 3, duration: '4 heures' },
      { key: 'info_tp', name: 'Informatique (TP)', coefficient: 2, duration: '3 heures', isPratique: true },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '3 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 2, duration: '3 heures' },
      { key: 'construction_mec', name: 'Construction Mécanique', coefficient: 2, duration: '4 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'F3',
    name: 'Série F3 - Électrotechnique',
    category: 'Technique Industrielle',
    totalCoefficient: 23,
    description: 'Électrotechnique, installations électriques, machines tournante et automatismes.',
    subjects: [
      { key: 'syst_tech', name: 'Étude de Système Technique', coefficient: 5, duration: '4 heures' },
      { key: 'construction_tp', name: 'Construction (TP)', coefficient: 4, duration: '6 à 8h', isPratique: true },
      { key: 'mesures_tp', name: 'Mesure et Essai de Labo (TP)', coefficient: 3, duration: '6 à 8h', isPratique: true },
      { key: 'maths', name: 'Mathématiques', coefficient: 3, duration: '4 heures' },
      { key: 'electrotech', name: 'Électrotechnique', coefficient: 3, duration: '4 heures' },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '3 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 2, duration: '3 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'F4',
    name: 'Série F4 - Bâtiment et Travaux Publics (Génie Civil)',
    category: 'Technique Industrielle',
    totalCoefficient: 23,
    description: 'Bâtiment, résistance des matériaux, béton armé, métré et dessin de structures.',
    subjects: [
      { key: 'maths', name: 'Mathématiques', coefficient: 3, duration: '4 heures' },
      { key: 'rdm', name: 'Résistance des Matériaux (RDM)', coefficient: 3, duration: '3 heures' },
      { key: 'projet_expl', name: 'Projet d\'Exploitation (TP)', coefficient: 3, duration: '4 heures', isPratique: true },
      { key: 'dessin_tech', name: 'Dessin Technique (TP)', coefficient: 3, duration: '4 heures', isPratique: true },
      { key: 'francais', name: 'Français', coefficient: 2, duration: '3 heures' },
      { key: 'pct', name: 'Sciences Physiques', coefficient: 2, duration: '3 heures' },
      { key: 'beton_arme', name: 'Béton Armé', coefficient: 2, duration: '3 heures' },
      { key: 'metre_prix', name: 'Métré et Étude de Prix', coefficient: 2, duration: '4 heures' },
      { key: 'procede_const', name: 'Procédé de Construction', coefficient: 2, duration: '3 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'G1',
    name: 'Série G1 - Techniques Administratives (Secrétariat)',
    category: 'Tertiaire & Gestion',
    totalCoefficient: 20,
    description: 'Spécialisée en secrétariat, communication administrative et gestion de bureau.',
    subjects: [
      { key: 'etude_cas', name: 'Étude de Cas', coefficient: 4, duration: '4 heures' },
      { key: 'tech_sec', name: 'Techniques de base de secrétariat (Pratique)', coefficient: 3, duration: '2 heures', isPratique: true },
      { key: 'pv_rapport', name: 'Compte-Rendu PV + Rapport', coefficient: 3, duration: '2 heures' },
      { key: 'francais', name: 'Français', coefficient: 3, duration: '3 heures' },
      { key: 'eco', name: 'Économie', coefficient: 3, duration: '3 heures' },
      { key: 'anglais', name: 'Anglais', coefficient: 2, duration: '3 heures' },
      { key: 'droit_admin', name: 'Droit Administratif & Droit du Travail', coefficient: 2, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'G2',
    name: 'Série G2 - Techniques Quantitatives de Gestion (Comptabilité)',
    category: 'Tertiaire & Gestion',
    totalCoefficient: 20,
    description: 'Axée sur la comptabilité financière, le contrôle de gestion et l\'analyse financière.',
    subjects: [
      { key: 'etude_cas', name: 'Étude de Cas (Comptabilité / Gestion)', coefficient: 6, duration: '5 heures' },
      { key: 'francais', name: 'Français', coefficient: 3, duration: '3 heures' },
      { key: 'eco', name: 'Économie', coefficient: 3, duration: '3 heures' },
      { key: 'maths_app', name: 'Mathématiques Appliquées', coefficient: 3, duration: '3 heures' },
      { key: 'anglais', name: 'Anglais', coefficient: 2, duration: '3 heures' },
      { key: 'droit_finances', name: 'Droit (TBAD - Finances Publiques)', coefficient: 2, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'G3',
    name: 'Série G3 - Techniques Commerciales (Marketing)',
    category: 'Tertiaire & Gestion',
    totalCoefficient: 20,
    description: 'Dédiée aux techniques de vente, à la mercatique, à la négociation et au commerce.',
    subjects: [
      { key: 'etude_cas', name: 'Étude de Cas (Commercial / Mercatique)', coefficient: 6, duration: '5 heures' },
      { key: 'francais', name: 'Français', coefficient: 3, duration: '3 heures' },
      { key: 'eco', name: 'Économie', coefficient: 3, duration: '3 heures' },
      { key: 'maths_app', name: 'Mathématiques Appliquées', coefficient: 3, duration: '3 heures' },
      { key: 'anglais', name: 'Anglais', coefficient: 2, duration: '3 heures' },
      { key: 'droit_finances', name: 'Droit (TBAD - Finances Publiques)', coefficient: 2, duration: '2 heures' },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'DEAT',
    name: 'DEAT - Diplôme des Études Agricoles Tropicales',
    category: 'Agricole & Spécialisé',
    totalCoefficient: 20,
    description: 'Diplôme technique agricole d\'État (Production Végétale, Animale, Foresterie, Pêche, Agroalimentaire).',
    subjects: [
      { key: 'spe_agri', name: 'Épreuve de Spécialité Agricole (PV/PA/Foresterie)', coefficient: 6 },
      { key: 'tp_projet_agri', name: 'Projets & Travaux Pratiques Agricoles', coefficient: 6, isPratique: true },
      { key: 'francais', name: 'Français', coefficient: 3 },
      { key: 'maths_sci', name: 'Mathématiques & Sciences appliquées', coefficient: 4 },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  },
  {
    code: 'DT',
    name: 'DT - Diplôme de Technicien (Arts, IMI, BTP, Cuisine)',
    category: 'Technique Industrielle',
    totalCoefficient: 22,
    description: 'Baccalauréats techniques professionnels (Arts textiles, IMI, DWM, BTP, Hôtellerie).',
    subjects: [
      { key: 'spe_tech', name: 'Technologie de Spécialité & Pratique', coefficient: 8, isPratique: true },
      { key: 'maths_app', name: 'Mathématiques appliquées', coefficient: 4 },
      { key: 'francais', name: 'Français', coefficient: 4 },
      { key: 'pct', name: 'Sciences appliquées / Physique', coefficient: 3 },
      { key: 'anglais', name: 'Anglais technique', coefficient: 2 },
      { key: 'eps', name: 'EPS', coefficient: 1 }
    ]
  }
];
