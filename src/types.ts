/**
 * TypeScript types for BacPlus Guide - Orientation Bénin
 */

export type BacSeries = 
  | 'A1' 
  | 'A2' 
  | 'B' 
  | 'C' 
  | 'D' 
  | 'E' 
  | 'EA'
  | 'F1' 
  | 'F2' 
  | 'F3' 
  | 'F4' 
  | 'G1' 
  | 'G2' 
  | 'G3'
  | 'DEAT'
  | 'DT';

export type DomainType = 
  | 'sciences_tech'
  | 'sante'
  | 'economie_gestion'
  | 'agronomie'
  | 'droit_politique'
  | 'lettres_humanites'
  | 'art_comm';

export interface University {
  id: string;
  name: string;
  shortName: string;
  code: string;
  city: string;
  region: string;
  logo: string;
  description: string;
  website?: string;
  studentCount?: string;
  creationYear?: number;
}

export interface Faculty {
  id: string;
  universityId: string;
  name: string;
  shortName: string;
  description: string;
  location: string;
}

export interface RankingSubject {
  subjectKey: string; // e.g., 'maths', 'pct', 'svt', 'francais', 'anglais', 'philo', 'hg', 'eco', 'compta'
  name: string;      // e.g. "Mathématiques", "Physique-Chimie-Technologie"
  coefficient: number;
}

export interface Filiere {
  id: string;
  title: string;
  code: string;
  universityId: string;
  facultyId: string;
  domain: DomainType;
  duration: string; // e.g. "3 ans (Licence Professionnelle)", "6-7 ans (Doctorat)"
  degreeLevel: 'Licence' | 'Master' | 'Ingénieur' | 'Doctorat';
  description: string;
  careerProspects: string[];
  allowedSeries: BacSeries[];
  rankingSubjects: RankingSubject[];
  minAverageToApply?: number; // e.g. 12/20
  tuitionInfo: {
    boursier: string;
    payant: string;
  };
  campusLocation: string;
  isPopular?: boolean;
}

export type SubjectKey = 
  | 'maths'
  | 'pct'
  | 'svt'
  | 'francais'
  | 'anglais'
  | 'philo'
  | 'hg'
  | 'eco'
  | 'compta'
  | 'dessin_tech';

export type UserGrades = Record<SubjectKey, number>;

export interface CalculationResult {
  filiere: Filiere;
  averageScore: number; // calculated score over 20
  isSeriesAllowed: boolean;
  isEligible: boolean;
  missingSubjects: string[];
  notesBreakdown: { subjectName: string; note: number; coeff: number }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: number;
  suggestedFiliereIds?: string[];
}
