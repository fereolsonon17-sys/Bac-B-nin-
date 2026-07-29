import { University, Faculty, Filiere, DomainType } from '../types';

export const DOMAINS: { id: DomainType; label: string; icon: string; color: string }[] = [
  { id: 'sciences_tech', label: 'Sciences, Technologies & Ingénierie', icon: 'Cpu', color: 'bg-blue-500/10 text-blue-600 border-blue-200' },
  { id: 'sante', label: 'Sciences de la Santé & Médical', icon: 'HeartPulse', color: 'bg-red-500/10 text-red-600 border-red-200' },
  { id: 'economie_gestion', label: 'Économie, Management & Gestion', icon: 'TrendingUp', color: 'bg-emerald-500/10 text-emerald-600 border-emerald-200' },
  { id: 'agronomie', label: 'Agronomie, Environnement & Agriculture', icon: 'Sprout', color: 'bg-amber-500/10 text-amber-600 border-amber-200' },
  { id: 'droit_politique', label: 'Droit, Sciences Politiques & Administration', icon: 'Scale', color: 'bg-purple-500/10 text-purple-600 border-purple-200' },
  { id: 'lettres_humanites', label: 'Lettres, Langues & Sciences Humaines', icon: 'BookOpen', color: 'bg-indigo-500/10 text-indigo-600 border-indigo-200' },
  { id: 'art_comm', label: 'Arts, Culture & Communication', icon: 'Palette', color: 'bg-pink-500/10 text-pink-600 border-pink-200' },
];

export const UNIVERSITIES: University[] = [
  {
    id: 'uac',
    name: "Université d'Abomey-Calavi",
    shortName: 'UAC',
    code: 'UAC',
    city: 'Abomey-Calavi',
    region: 'Atlantique',
    logo: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=150&auto=format&fit=crop&q=80',
    description: "La plus grande université publique du Bénin, regroupant les facultés classiques, grandes écoles d'ingénieurs (EPAC, IFRI, INE) et instituts médico-sanitaires.",
    website: 'https://uac.bj',
    studentCount: '100 000+',
    creationYear: 1970
  },
  {
    id: 'up',
    name: 'Université de Parakou',
    shortName: 'UP',
    code: 'UP',
    city: 'Parakou',
    region: 'Borgou',
    logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=150&auto=format&fit=crop&q=80',
    description: "Pôle d'excellence universitaire du Septentrion (Médecine, Agronomie, IUT, Droit & Économie, Lettres).",
    website: 'https://univ-parakou.bj',
    studentCount: '25 000+',
    creationYear: 2001
  },
  {
    id: 'unstim',
    name: 'Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques',
    shortName: 'UNSTIM',
    code: 'UNSTIM',
    city: 'Abomey (Siège)',
    region: 'Zou',
    logo: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=150&auto=format&fit=crop&q=80',
    description: "Université publique thématique dédiée à l'ingénierie, aux technologies, à la construction, à la biotechnologie et à la formation des enseignants techniques (Lokossa, Natitingou, Dassa, Abomey).",
    website: 'https://unstim.bj',
    studentCount: '15 000+',
    creationYear: 2016
  },
  {
    id: 'una',
    name: "Université Nationale d'Agriculture",
    shortName: 'UNA',
    code: 'UNA',
    city: 'Porto-Novo (Siège)',
    region: 'Ouémé',
    logo: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=150&auto=format&fit=crop&q=80',
    description: "Université publique spécialisée dans les sciences agronomiques, l'horticulture, la foresterie, la transformation agroalimentaire et l'agrobusiness (Porto-Novo, Kétou, Sakété, Idigny).",
    website: 'https://una.bj',
    studentCount: '8 000+',
    creationYear: 2016
  },
  {
    id: 'iuep',
    name: "Institut Universitaire d'Enseignement Professionnel",
    shortName: 'IUEP',
    code: 'IUEP',
    city: 'Govié / Cotonou',
    region: 'Littoral / Zou',
    logo: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&auto=format&fit=crop&q=80',
    description: "Institut public dédié à la formation professionnelle directe aux métiers de l'agriculture et des technologies appliquées.",
    studentCount: '3 000+',
    creationYear: 2018
  },
  {
    id: 'inter_etats',
    name: 'Écoles Inter-États',
    shortName: 'Inter-États',
    code: 'INTER_ETATS',
    city: 'Sub-Région (Dakar, Lomé, Casablanca, Yaoundé)',
    region: 'International',
    logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=150&auto=format&fit=crop&q=80',
    description: "Grandes écoles sous-régionales et internationales sélectionnant les bacheliers béninois boursiers (EISMV Dakar, EAMAU Lomé, ESMT Dakar, IFORD, CAPESA, Centrale Casablanca).",
    studentCount: 'International',
    creationYear: 1975
  },
  {
    id: 'uadc',
    name: 'Université Africaine de Développement Coopératif',
    shortName: 'UADC',
    code: 'UADC',
    city: 'Cotonou',
    region: 'Littoral',
    logo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&auto=format&fit=crop&q=80',
    description: "Institution internationale de référence sur l'économie sociale, les coopératives, le micro-financement et la gestion du développement.",
    studentCount: '2 000+',
    creationYear: 1977
  },
  {
    id: 'seme_city',
    name: 'Établissements de Sèmè City',
    shortName: 'Sèmè City',
    code: 'SEME_CITY',
    city: 'Ouidah / Cotonou',
    region: 'Atlantique',
    logo: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=150&auto=format&fit=crop&q=80',
    description: "Cité internationale de l'innovation et du savoir accueillant des écoles d'élite (EPITECH Bénin, Africa Design School).",
    website: 'https://semecity.bj',
    studentCount: '1 500+',
    creationYear: 2017
  },
  {
    id: 'epes',
    name: "Établissements Privés d'Enseignement Supérieur",
    shortName: 'EPES Privés',
    code: 'EPES',
    city: 'Cotonou / Porto-Novo / Parakou',
    region: 'National',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=150&auto=format&fit=crop&q=80',
    description: "Réseau des Établissements Privés d'Enseignement Supérieur (EPES) reconnus et homologués par le MESRS du Bénin (ASE, PIGIER, HECM, ISM Adonaï, ESGIS, Les Cours Sonou, etc.).",
    studentCount: '40 000+',
    creationYear: 1995
  }
];

export const FACULTIES: Faculty[] = [
  // --- UAC ---
  { id: 'epac', universityId: 'uac', name: "École Polytechnique d'Abomey-Calavi", shortName: 'EPAC', description: "Génie Civil, Électrique, Mécanique, Informatique, Biomédical, Chimie, Imagerie.", location: 'Campus Calavi' },
  { id: 'ifri', universityId: 'uac', name: "Institut de Formation et de Recherche en Informatique", shortName: 'IFRI', description: "Génie Logiciel, Sécurité Informatique, IA, Systèmes Embarqués & IoT, Internet & Multimédia.", location: 'Campus Calavi' },
  { id: 'fss', universityId: 'uac', name: "Faculté des Sciences de la Santé", shortName: 'FSS', description: "Médecine Générale, Pharmacie, Kinésithérapie, Assistance Sociale, Nutrition & Diététique.", location: 'Cotonou (Champs de Foire)' },
  { id: 'inmes', universityId: 'uac', name: "Institut National Médico-Sanitaire", shortName: 'INMeS', description: "Sciences Infirmières et Sciences Obstétricales (Sage-Femme).", location: 'Cotonou' },
  { id: 'irsp', universityId: 'uac', name: "Institut Régional de Santé Publique", shortName: 'IRSP', description: "Santé publique polyvalente, épidémiologie, hygiène et assainissement.", location: 'Ouidah' },
  { id: 'ine', universityId: 'uac', name: "Institut National de l'Eau", shortName: 'INE', description: "Hydrologie, Hydrogéologie, Génie Rural, Hydraulique & Assainissement, Climat.", location: 'Campus Calavi' },
  { id: 'fast', universityId: 'uac', name: "Faculté des Sciences et Techniques", shortName: 'FAST', description: "Maths-Info, Physique-Chimie, SVT, Énergies Renouvelables, Biotechnologies.", location: 'Campus Calavi' },
  { id: 'faseg', universityId: 'uac', name: "Faculté des Sciences Économiques et de Gestion", shortName: 'FASEG', description: "Sciences Économiques et de Gestion, Économétrie, Finances & Comptabilité.", location: 'Campus Calavi' },
  { id: 'eneam', universityId: 'uac', name: "École Nationale d'Économie Appliquée et de Management", shortName: 'ENEAM', description: "Finance, Comptabilité, Marketing, Transport, Logistique, Réseaux, Statistique, Planification.", location: 'Gbégamey, Cotonou' },
  { id: 'fadesp', universityId: 'uac', name: "Faculté de Droit et de Science Politique", shortName: 'FADESP', description: "Droit Privé, Droit Public, Sciences Politiques et Relations Internationales.", location: 'Campus Calavi' },
  { id: 'fsa', universityId: 'uac', name: "Faculté des Sciences Agronomiques", shortName: 'FSA', description: "Production Végétale/Animale, Foresterie, Génie Rural, Nutrition, Agroéconomie.", location: 'Campus Calavi' },
  { id: 'fllac', universityId: 'uac', name: "Faculté des Lettres, Langues, Arts et Communication", shortName: 'FLLAC', description: "Lettres Modernes, Anglais, Allemand, Espagnol, Sciences du Langage.", location: 'Campus Calavi' },
  { id: 'fashs', universityId: 'uac', name: "Faculté des Sciences Humaines et Sociales", shortName: 'FASHS', description: "Géographie, Histoire, Sociologie, Psychologie, Philosophie.", location: 'Campus Calavi' },
  { id: 'enstic', universityId: 'uac', name: "École Nationale des Sciences et Techniques de l'Information et de la Communication", shortName: 'ENSTIC', description: "Journalisme et Métiers de l'Audiovisuel et du Multimédia.", location: 'Porto-Novo' },
  { id: 'enam', universityId: 'uac', name: "École Nationale d'Administration", shortName: 'ENAM', description: "Administration Générale, Finances, Secrétariat de Gestion, Archivistique.", location: 'Cotonou' },
  { id: 'inmaac', universityId: 'uac', name: "Institut National des Métiers d'Arts, d'Archéologie et de la Culture", shortName: 'INMAAC', description: "Arts Dramatiques, Arts Plastiques, Musique, Cinéma, Administration Culturelle.", location: 'Campus Calavi' },
  { id: 'cifred', universityId: 'uac', name: "Centre Inter Facultaire de Formation et de Recherche en Environnement", shortName: 'CIFRED', description: "Environnement, Hygiène et Santé publique.", location: 'Campus Calavi' },
  { id: 'igate', universityId: 'uac', name: "Institut du Cadre de Vie (ex IGATE)", shortName: 'IGATE', description: "Gestion du Cadre de Vie, Changements Climatiques, Géomatique, Urbanisme.", location: 'Campus Calavi' },
  { id: 'imsp', universityId: 'uac', name: "Institut de Mathématiques et de Sciences Physiques", shortName: 'IMSP', description: "Classes Préparatoires MPSI / PCSI et Master d'Ingénierie.", location: 'Dangbo' },
  { id: 'injeps', universityId: 'uac', name: "Institut National de l'Éducation Physique et Sportive", shortName: 'INJEPS', description: "EPS, Entraînement Sportif, Développement Communautaire, Andragogie.", location: 'Porto-Novo' },
  { id: 'ens_pn', universityId: 'uac', name: "École Normale Supérieure de Porto-Novo", shortName: 'ENS Porto-Novo', description: "Formation des professeurs certifiés de Lettres, Langues et Sciences Humaines.", location: 'Porto-Novo' },
  { id: 'herci', universityId: 'uac', name: "Haute École Régionale de Commerce International", shortName: 'HERCI', description: "Négoce International, Commerce International, Relations Maritimes.", location: 'Cotonou' },
  { id: 'ceforp', universityId: 'uac', name: "Centre de Formation et de Recherche en matière de Population", shortName: 'CEFORP', description: "Dynamique de Population et Planification Régionale.", location: 'Campus Calavi' },
  { id: 'epa', universityId: 'uac', name: "École du Patrimoine Africain", shortName: 'EPA', description: "Gestion du Patrimoine Culturel et Muséologie.", location: 'Porto-Novo' },
  { id: 'confucius', universityId: 'uac', name: "Institut Confucius", shortName: 'Confucius', description: "Langue Chinoise et Didactique du Chinois.", location: 'Campus Calavi' },
  { id: 'flash_adjarra', universityId: 'uac', name: "FLASH Adjarra", shortName: 'FLASH-Adjarra', description: "Géographie, Socio-Anthropologie, Anglais.", location: 'Adjarra' },

  // --- UP ---
  { id: 'fm_up', universityId: 'up', name: "Faculté de Médecine de Parakou", shortName: 'FM-UP', description: "Médecine Humaine générale et spécialités cliniques.", location: 'Parakou' },
  { id: 'fa_up', universityId: 'up', name: "Faculté d'Agronomie de Parakou", shortName: 'FA-UP', description: "Production Végétale/Animale, Ressources Naturelles, Économie Rurale, Agroalimentaire.", location: 'Parakou' },
  { id: 'faseg_up', universityId: 'up', name: "Faculté des Sciences Économiques et de Gestion de Parakou", shortName: 'FASEG-UP', description: "Finance, Comptabilité, Analyse Économique, Économie Agricole, Marketing.", location: 'Parakou' },
  { id: 'fdsp_up', universityId: 'up', name: "Faculté de Droit et de Science Politique de Parakou", shortName: 'FDSP-UP', description: "Droit Privé, Droit Public, Sciences Politiques & Relations Internationales.", location: 'Parakou' },
  { id: 'iut_up', universityId: 'up', name: "Institut Universitaire de Technologie de Parakou", shortName: 'IUT-UP', description: "Informatique de Gestion, Banque, Entreprises, Commerce, Transports, GRH.", location: 'Parakou' },
  { id: 'enatse', universityId: 'up', name: "École Nationale des Techniciens Supérieurs en Santé Publique", shortName: 'ENATSE', description: "Santé publique et surveillance épidémiologique.", location: 'Parakou' },
  { id: 'ifsio', universityId: 'up', name: "Institut de Formation en Soins Infirmiers et Obstétricaux", shortName: 'IFSIO', description: "Soins Infirmiers et Soins Obstétricaux (Sage-Femme).", location: 'Parakou' },
  { id: 'enspd', universityId: 'up', name: "École Nationale de Statistique, de Planification et de Démographie", shortName: 'ENSPD', description: "Statistiques Appliquées et Planification Suivi-Évaluation.", location: 'Parakou' },
  { id: 'flash_up', universityId: 'up', name: "Faculté des Lettres, Arts et Sciences Humaines de Parakou", shortName: 'FLASH-UP', description: "Anglais, Allemand, Espagnol, Géographie, Sociologie, Lettres Modernes.", location: 'Parakou' },

  // --- UNSTIM ---
  { id: 'insti_lokossa', universityId: 'unstim', name: "Institut National Supérieur de Technologie Industrielle", shortName: 'INSTI', description: "Génie Civil, Énergétique, Électrique & Informatique, Maintenance Industrielle, Génie Mécanique.", location: 'Lokossa' },
  { id: 'enset_lokossa', universityId: 'unstim', name: "École Normale Supérieure d'Enseignement Technique", shortName: 'ENSET', description: "Formation des professeurs de l'enseignement technique (Comptabilité, Génie Civil, Électrotechnique, Mécanique, Hôtellerie).", location: 'Lokossa' },
  { id: 'inspei_abomey', universityId: 'unstim', name: "Classes Préparatoires aux Études d'Ingénieurs", shortName: 'INSPEI', description: "Sciences et Techniques de l'Ingénieur (MPSI/PCSI).", location: 'Abomey' },
  { id: 'ens_natitingou', universityId: 'unstim', name: "École Normale Supérieure de Natitingou", shortName: 'ENS Natitingou', description: "Formation des professeurs de Mathématiques, PCT et SVT.", location: 'Natitingou' },
  { id: 'ensbba_dassa', universityId: 'unstim', name: "École Nationale Supérieure des Biosciences et Biotechnologies Appliquées", shortName: 'ENSBBA', description: "Biotechnologie Médicale, Pharmaceutique, Génétique, Génie Biologique, Nutrition.", location: 'Dassa-Zoumé' },
  { id: 'fast_natitingou', universityId: 'unstim', name: "Faculté des Sciences et Techniques de Natitingou", shortName: 'FAST Natitingou', description: "Mathématiques-Informatique et Physique-Chimie.", location: 'Natitingou' },
  { id: 'ensgep_abomey', universityId: 'unstim', name: "École Nationale Supérieure de Génie Énergétique et Procédés", shortName: 'ENSGEP', description: "Froid & Climatisation, Équipements Motorisés.", location: 'Abomey' },
  { id: 'enstp_abomey', universityId: 'unstim', name: "École Nationale Supérieure des Travaux Publics", shortName: 'ENSTP', description: "Génie Civil, Géomatique, Architecture & Urbanisme, Hydraulique & Assainissement.", location: 'Abomey' },

  // --- UNA ---
  { id: 'eaq_una', universityId: 'una', name: "École d'Aquaculture", shortName: 'EAq', description: "Production aquacole, pisciculture, alimentation des poissons.", location: 'Idigny' },
  { id: 'ehaev_una', universityId: 'una', name: "École d'Horticulture et d'Aménagement des Espaces Verts", shortName: 'EHAEV', description: "Horticulture, cultures maraîchères, aménagement paysager.", location: 'Kétou' },
  { id: 'egpvs_una', universityId: 'una', name: "École de Gestion et de Production Végétale et Semencière", shortName: 'EGPVS', description: "Production végétale, fertilité des sols, technologie semencière.", location: 'Kétou' },
  { id: 'estctpa_una', universityId: 'una', name: "École des Sciences et Techniques de Conservation et Transformation", shortName: 'ESTCTPA', description: "Industrie Agro-Alimentaire, Bio-Ressources, Conditionnement et Stockage.", location: 'Sakété' },
  { id: 'egr_una', universityId: 'una', name: "École de Génie Rural", shortName: 'EGR', description: "Agroéquipement, Électrification Rurale & Énergies Renouvelables, Infrastructures Rurales.", location: 'Kétou' },
  { id: 'egese_una', universityId: 'una', name: "École de Gestion et d'Exploitation des Systèmes d'Élevage", shortName: 'EGESE', description: "Productions et Santé Animales, zootechnie.", location: 'Kétou' },
  { id: 'eapa_una', universityId: 'una', name: "École d'Agrobusiness et de Politiques Agricoles", shortName: 'EAPA', description: "Finance Agricole, Gestion des Exploitations Agricoles, Marketing des Intrants.", location: 'Kétou' },
  { id: 'esrva_una', universityId: 'una', name: "École de Sociologie Rurale et de Vulgarisation Agricole", shortName: 'ESRVA', description: "Sociologie rurale, conseil agricole, gouvernance des filières.", location: 'Kétou' },
  { id: 'efort_una', universityId: 'una', name: "École de Foresterie Tropicale", shortName: 'EForT', description: "Gestion des forêts tropicales, faune, aires protégées, bois.", location: 'Kétou' },

  // --- IUEP / INTER-ETATS / UADC / SEME CITY / EPES ---
  { id: 'iuep_agri', universityId: 'iuep', name: "IUEP Métiers de l'Agriculture", shortName: 'IUEP Agri', description: "Formations professionnelles pratiques aux métiers de l'agriculture.", location: 'Govié' },
  { id: 'eismv', universityId: 'inter_etats', name: "École Inter-États des Sciences et Médecine Vétérinaires", shortName: 'EISMV', description: "Médecine Vétérinaire (Dakar).", location: 'Dakar (Sénégal)' },
  { id: 'eamau', universityId: 'inter_etats', name: "École Africaine des Métiers de l'Architecture et de l'Urbanisme", shortName: 'EAMAU', description: "Architecture, Urbanisme et Design urbain (Lomé).", location: 'Lomé (Togo)' },
  { id: 'esmt', universityId: 'inter_etats', name: "École Supérieure Multinationale de Télécommunications", shortName: 'ESMT', description: "Télécommunications, Réseaux et Multimédia (Dakar).", location: 'Dakar (Sénégal)' },
  { id: 'uadc_egc', universityId: 'uadc', name: "UFR Économie et Gestion Coopératives", shortName: 'UADC-EGC', description: "Entrepreneuriat social, gestion des coopératives et micro-finance.", location: 'Cotonou' },
  { id: 'seme_ads', universityId: 'seme_city', name: "Africa Design School", shortName: 'ADS', description: "Licence en Design numérique, produit et espace.", location: 'Sèmè City Cotonou' },
  { id: 'seme_epitech', universityId: 'seme_city', name: "EPITECH Bénin", shortName: 'EPITECH', description: "Licence et Expertise en Informatique et Innovation.", location: 'Sèmè City Cotonou' },
  { id: 'epes_ase', universityId: 'epes', name: "African School of Economics", shortName: 'ASE', description: "Économie, Statistique, Finance et Data Science.", location: 'Abomey-Calavi' },
  { id: 'epes_pigier', universityId: 'epes', name: "PIGIER Bénin", shortName: 'PIGIER', description: "Audit, Finance, Réseaux, Génie Logiciel, GRH, Transport.", location: 'Cotonou & Calavi' },
  { id: 'epes_hecm', universityId: 'epes', name: "Haute École de Commerce et de Management", shortName: 'HECM', description: "Banque, Finance, Journalisme, Génie Informatique, Télécoms, Droit.", location: 'Cotonou / Porto-Novo / Parakou' },
  { id: 'epes_esgis', universityId: 'epes', name: "École Supérieure de Gestion, d'Informatique et des Sciences", shortName: 'ESGIS', description: "Réseaux, Télécoms, Génie Logiciel, Management, CCA.", location: 'Cotonou' },
  { id: 'epes_cours_sonou', universityId: 'epes', name: "Les Cours Sonou", shortName: 'LCS', description: "Sciences Politiques, Droit, Banque, Marketing, Informatique, Tourisme.", location: 'Cotonou & Calavi' }
];

export const FILIERES: Filiere[] = [
  // ==========================================
  // I. UNIVERSITÉ D'ABOMEY-CALAVI (UAC)
  // ==========================================

  // IRSP
  {
    id: 'uac-irsp-sp',
    title: 'Santé publique polyvalente',
    code: 'IRSP-SPP',
    universityId: 'uac',
    facultyId: 'irsp',
    domain: 'sante',
    duration: '3 ans (Licence Professionnelle)',
    degreeLevel: 'Licence',
    description: "Formation aux métiers de la santé communautaire, la surveillance épidémiologique, la planification sanitaire et l'assainissement du milieu.",
    careerProspects: [
      "Agent de santé communautaire",
      "Responsable de surveillance épidémiologique",
      "Attaché de recherche en santé",
      "Assistant en planification et évaluation sanitaire",
      "Agent d'hygiène et d'assainissement du milieu"
    ],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Quota d'allocations nationales", payant: "350 000 FCFA / an" },
    campusLocation: "Ouidah"
  },

  // FLASH-Adjarra
  {
    id: 'uac-flash-adjarra-geo',
    title: 'Géographie et Aménagement du Territoire',
    code: 'FLASH-ADJ-GAT',
    universityId: 'uac',
    facultyId: 'flash_adjarra',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Étude des dynamiques spatiales, aménagement territorial, assainissement et cartographie.",
    careerProspects: ["Enseignement", "Laboratoires et institutions de recherche", "Assainissement"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 5 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 3 }
    ],
    minAverageToApply: 10.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Adjarra"
  },
  {
    id: 'uac-flash-adjarra-socio',
    title: 'Socio-Anthropologie',
    code: 'FLASH-ADJ-SOC',
    universityId: 'uac',
    facultyId: 'flash_adjarra',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Analyse des faits sociaux, anthropologie culturelle, étude des communautés et développement local.",
    careerProspects: ["Agent dans les centres sociaux", "Ministères", "Instituts de Recherche"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 10.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Adjarra"
  },
  {
    id: 'uac-flash-adjarra-anglais',
    title: 'Études Anglaises',
    code: 'FLASH-ADJ-ANG',
    universityId: 'uac',
    facultyId: 'flash_adjarra',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Langue, littérature et civilisation des pays anglophones.",
    careerProspects: ["Interprétariat", "Tourisme", "Enseignement dans le secondaire"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'anglais', name: 'Anglais (LV1)', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Allocations d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Adjarra"
  },

  // IMSP
  {
    id: 'uac-imsp-prepa',
    title: 'Classes Préparatoires (MPSI / PCSI)',
    code: 'IMSP-CP',
    universityId: 'uac',
    facultyId: 'imsp',
    domain: 'sciences_tech',
    duration: '2 ans (Prépa) + 3 ans (Ingénieur)',
    degreeLevel: 'Ingénieur',
    description: "Formation scientifique d'excellence intensive préparant à l'entrée dans les grandes écoles d'ingénieurs et masters de haut niveau.",
    careerProspects: [
      "Entrée dans les grandes écoles d'ingénieurs",
      "Masters de Mathématiques, Physique et Informatique",
      "Enseignement supérieur et Recherche scientifique"
    ],
    allowedSeries: ['C', 'D', 'E'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 6 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 13.5,
    tuitionInfo: { boursier: "Bourse d'excellence d'État", payant: "300 000 FCFA / an" },
    campusLocation: "Dangbo",
    isPopular: true
  },

  // FLLAC
  {
    id: 'uac-fllac-allemand',
    title: 'Études Germaniques (Allemand)',
    code: 'FLLAC-ALL',
    universityId: 'uac',
    facultyId: 'fllac',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Langue, linguistique, littérature et civilisation allemandes.",
    careerProspects: ["Enseignement", "Traduction / Interprétariat", "Tourisme et diplomatie"],
    allowedSeries: ['A1', 'A2', 'B'],
    rankingSubjects: [
      { subjectKey: 'anglais', name: 'Allemand (LV1)', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 10.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fllac-anglais',
    title: 'Études Anglophones',
    code: 'FLLAC-ANG',
    universityId: 'uac',
    facultyId: 'fllac',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Maîtrise avancée de la langue anglaise, linguistique, littérature et commerce international.",
    careerProspects: ["Interprétariat", "Tourisme", "Enseignement dans les collèges et lycées", "Maison d'édition"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'anglais', name: 'Anglais (LV1)', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fllac-espagnol',
    title: 'Études Hispaniques (Espagnol)',
    code: 'FLLAC-ESP',
    universityId: 'uac',
    facultyId: 'fllac',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Langue, littérature et civilisation hispaniques et latino-américaines.",
    careerProspects: ["Enseignant d'Espagnol", "Traducteur / Interprète", "Guide touristique"],
    allowedSeries: ['A1', 'A2', 'B'],
    rankingSubjects: [
      { subjectKey: 'anglais', name: 'Espagnol (LV1)', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 10.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fllac-lm',
    title: 'Lettres Modernes',
    code: 'FLLAC-LM',
    universityId: 'uac',
    facultyId: 'fllac',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Littérature africaine et francophone, stylistique, critique de texte et rédaction.",
    careerProspects: ["Enseignement du Français", "Rédacteur Web / Correcteur", "Journalisme et édition"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fllac-slc',
    title: 'Sciences du Langage et de la Communication',
    code: 'FLLAC-SLC',
    universityId: 'uac',
    facultyId: 'fllac',
    domain: 'lettres_humanites',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Linguistique générale et appliquée, didactique du français et des langues nationales béninoises.",
    careerProspects: ["Didacticien de langues", "Consultant en éducation bi/plurilingue", "Édition et médias"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G1', 'G3'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 4 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // INMAAC
  {
    id: 'uac-inmaac-admin',
    title: 'Administration Culturelle',
    code: 'INMAAC-AC',
    universityId: 'uac',
    facultyId: 'inmaac',
    domain: 'art_comm',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Management des entreprises culturelles, économie de la culture, régie de spectacles et médiation.",
    careerProspects: ["Production / assistance de production", "Diffusion et communication", "Manager d'artistes", "Programmateur culturel"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 4 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-inmaac-cinema',
    title: 'Cinéma et Audiovisuel',
    code: 'INMAAC-CAV',
    universityId: 'uac',
    facultyId: 'inmaac',
    domain: 'art_comm',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Scénarisation, réalisation cinématographique, cadrage, montage et production audiovisuelle.",
    careerProspects: ["Scénariste", "Storyboardeur", "Scénographe", "Régisseur / Monteur vidéo"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie / Maths', coefficient: 4 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // CIFRED
  {
    id: 'uac-cifred-ehsp',
    title: 'Environnement, Hygiène et Santé publique',
    code: 'CIFRED-EHSP',
    universityId: 'uac',
    facultyId: 'cifred',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Évaluation environnementale, hygiène publique, gestion des pollutions et santé environnementale.",
    careerProspects: ["Inspecteur d'action sanitaire", "Consultant en environnement", "Responsable hygiène en entreprise"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // IGATE / Cadre de Vie
  {
    id: 'uac-igate-cadre-vie',
    title: 'Gestion du Cadre de Vie',
    code: 'IGATE-GCV',
    universityId: 'uac',
    facultyId: 'igate',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Aménagement du territoire, reboisement, sauvegarde environnementale et sociale.",
    careerProspects: ["Spécialiste en aménagement", "Sauvegarde environnementale et sociale", "Restauration de l'environnement"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // INMeS
  {
    id: 'uac-inmes-infirmier',
    title: 'Sciences Infirmières',
    code: 'INMES-SI',
    universityId: 'uac',
    facultyId: 'inmes',
    domain: 'sante',
    duration: '3 ans (Licence d\'État)',
    degreeLevel: 'Licence',
    description: "Formation clinique exigeante pour devenir Infirmier Diplômé d'État (IDE). Accès sur concours direct.",
    careerProspects: ["Soins infirmiers dans les hôpitaux publics/privés", "Centres de santé", "ONG médicales"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 }
    ],
    minAverageToApply: 12.5,
    tuitionInfo: { boursier: "Prise en charge intégrale par l'État", payant: "Concours uniquement" },
    campusLocation: "Cotonou",
    isPopular: true
  },
  {
    id: 'uac-inmes-sage-femme',
    title: 'Sciences Obstétricales (Sage-Femme)',
    code: 'INMES-SO',
    universityId: 'uac',
    facultyId: 'inmes',
    domain: 'sante',
    duration: '3 ans (Licence d\'État)',
    degreeLevel: 'Licence',
    description: "Soins obstétricaux, santé maternelle et néonatale, accouchements et suivi de grossesse.",
    careerProspects: ["Sage-Femme Diplômée d'État dans les maternités et maternités d'hôpitaux"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 }
    ],
    minAverageToApply: 12.5,
    tuitionInfo: { boursier: "Concours d'État", payant: "Concours uniquement" },
    campusLocation: "Cotonou",
    isPopular: true
  },

  // INE
  {
    id: 'uac-ine-hydrologie',
    title: 'Hydrologie quantitative et Gestion intégrée des Ressources',
    code: 'INE-HQGIR',
    universityId: 'uac',
    facultyId: 'ine',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Modélisation des écoulements d'eau, contrôle de qualité des eaux et gestion intégrée des bassins versants.",
    careerProspects: ["Hydrologue", "Chimiste des eaux", "Contrôleur de qualité de l'eau"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-ine-hydraulique',
    title: 'Hydraulique et Assainissement',
    code: 'INE-HA',
    universityId: 'uac',
    facultyId: 'ine',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Réseaux d'adduction d'eau potable, stations d'épuration, assainissement urbain et génie sanitaire.",
    careerProspects: ["Contrôleur des travaux d'assainissement", "Génie sanitaire", "Sociétés d'eau (SONEB)"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // ENEAM
  {
    id: 'uac-eneam-ari',
    title: 'Administration des Réseaux Informatiques',
    code: 'ENEAM-ARI',
    universityId: 'uac',
    facultyId: 'eneam',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Installation, administration et maintenance des systèmes informatiques et réseaux d'entreprise.",
    careerProspects: ["Technicien en réseaux informatiques", "Maintenance informatique", "Administrateur réseau"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Exonération + Secours", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou (Gbégamey)",
    isPopular: true
  },
  {
    id: 'uac-eneam-aip',
    title: 'Analyse Informatique et Programmation',
    code: 'ENEAM-AIP',
    universityId: 'uac',
    facultyId: 'eneam',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Développement logiciel, analyse fonctionnelle, bases de données et applications web/mobiles.",
    careerProspects: ["Développeur d'applications Desktop, Web et Mobile", "Analyste-Programmeur"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou (Gbégamey)"
  },
  {
    id: 'uac-eneam-banque-finance',
    title: 'Banque et Finance de Marché',
    code: 'ENEAM-BFM',
    universityId: 'uac',
    facultyId: 'eneam',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Opérations bancaires, marché financier, gestion de portefeuille, crédits et négociation.",
    careerProspects: ["Chargé de clientèle banque", "Gestionnaire de patrimoine", "Analyste financier"],
    allowedSeries: ['C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Étude de cas', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou (Gbégamey)",
    isPopular: true
  },
  {
    id: 'uac-eneam-grh',
    title: 'Gestion des Ressources Humaines',
    code: 'ENEAM-GRH',
    universityId: 'uac',
    facultyId: 'eneam',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Recrutement, gestion des paies, droit du travail, gestion des carrières et climat social.",
    careerProspects: ["Gestionnaire des RH", "Assistant RH", "Chargé de recrutement"],
    allowedSeries: ['B', 'C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'eco', name: 'Économie / Maths / Étude de cas', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou (Gbégamey)"
  },
  {
    id: 'uac-eneam-logistique',
    title: 'Gestion de Logistique et Transports',
    code: 'ENEAM-GLT',
    universityId: 'uac',
    facultyId: 'eneam',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Gestion des flux de marchandises, transport maritime/terrestre, transit et douane au port de Cotonou.",
    careerProspects: ["Responsable logistique", "Transit et douanes", "Gestionnaire de flotte", "Approvisionnement"],
    allowedSeries: ['C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Étude de cas', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou (Gbégamey)",
    isPopular: true
  },

  // ENAM
  {
    id: 'uac-enam-admin-gen',
    title: 'Administration Générale',
    code: 'ENAM-AG',
    universityId: 'uac',
    facultyId: 'enam',
    domain: 'droit_politique',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Gestion des institutions publiques, droit administratif, fonction publique et collectivités territoriales.",
    careerProspects: ["Attaché des services administratifs", "Inspecteur du travail", "Attaché aux affaires étrangères"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G1', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français / Étude de cas', coefficient: 5 },
      { subjectKey: 'hg', name: 'Histoire-Géographie / Français', coefficient: 4 },
      { subjectKey: 'philo', name: 'Philosophie / Économie', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Cotonou",
    isPopular: true
  },
  {
    id: 'uac-enam-admin-finances',
    title: 'Administration des Finances',
    code: 'ENAM-AF',
    universityId: 'uac',
    facultyId: 'enam',
    domain: 'droit_politique',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Finances publiques, comptabilité publique, douanes, impôts et gestion des marchés publics.",
    careerProspects: ["Inspecteur des Impôts / Douanes", "Attaché des services financiers", "Gestionnaire des marchés publics"],
    allowedSeries: ['C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Étude de cas', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'eco', name: 'Économie / Histoire-Géo', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Cotonou",
    isPopular: true
  },

  // IFRI
  {
    id: 'uac-ifri-ia',
    title: 'Intelligence Artificielle (IA)',
    code: 'IFRI-IA',
    universityId: 'uac',
    facultyId: 'ifri',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Machine Learning, Deep Learning, traitement automatique des données, Big Data et algorithmes intelligents.",
    careerProspects: ["Développeur de solutions IA", "Data Analyst / Data Scientist", "Architecte de données massives"],
    allowedSeries: ['C', 'D', 'E'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 12.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "350 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi",
    isPopular: true
  },

  // EPAC
  {
    id: 'uac-epac-genie-civil',
    title: 'Génie Civil (EPAC)',
    code: 'EPAC-GC',
    universityId: 'uac',
    facultyId: 'epac',
    domain: 'sciences_tech',
    duration: '3 ans (Licence) / 5 ans (Ingénieur)',
    degreeLevel: 'Ingénieur',
    description: "Calcul de structures, ponts, chaussées, géotechnique et maîtrise d'ouvrage des BTP.",
    careerProspects: ["Chef de chantier BTP", "Ingénieur de calcul de structures", "Conducteur de travaux"],
    allowedSeries: ['C', 'D', 'E', 'F4'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français / Anglais', coefficient: 2 }
    ],
    minAverageToApply: 13.0,
    tuitionInfo: { boursier: "Prise en charge intégrale", payant: "400 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi",
    isPopular: true
  },
  {
    id: 'uac-epac-genie-electrique',
    title: 'Génie Électrique (EPAC)',
    code: 'EPAC-GE',
    universityId: 'uac',
    facultyId: 'epac',
    domain: 'sciences_tech',
    duration: '3 ans (Licence) / 5 ans (Ingénieur)',
    degreeLevel: 'Ingénieur',
    description: "Électrotechnique, réseaux haute tension, centrales électriques, commande industrielle.",
    careerProspects: ["Ingénieur réseau électrique", "Expert en énergie", "Responsable d'usine"],
    allowedSeries: ['C', 'D', 'E', 'F2', 'F3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 12.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "400 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // FADESP
  {
    id: 'uac-fadesp-droit-public',
    title: 'Droit Public',
    code: 'FADESP-DPUB',
    universityId: 'uac',
    facultyId: 'fadesp',
    domain: 'droit_politique',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Droit constitutionnel, droit administratif, libertés fondamentales, finances publiques.",
    careerProspects: ["Juriste de la fonction publique", "Consultant en droit public", "Magistrat (après concours)"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G2'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fadesp-science-po',
    title: 'Sciences Politiques',
    code: 'FADESP-SP',
    universityId: 'uac',
    facultyId: 'fadesp',
    domain: 'droit_politique',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Sociologie politique, relations internationales, analyse des politiques publiques et diplomatie.",
    careerProspects: ["Diplomate", "Spécialiste des relations internationales", "Évaluateur de politiques publiques"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G2'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 4 },
      { subjectKey: 'hg', name: 'Histoire-Géographie', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Bourse d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // FASEG
  {
    id: 'uac-faseg-tronc-commun',
    title: 'Sciences Économiques et de Gestion (Tronc commun)',
    code: 'FASEG-SEG',
    universityId: 'uac',
    facultyId: 'faseg',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Théorie micro/macroéconomique, gestion financière, comptabilité, statistique et mathématiques appliquées.",
    careerProspects: ["Économiste", "Comptable", "Gestionnaire de projet", "Agent de banque et assurance"],
    allowedSeries: ['B', 'C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Économie', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie / Étude de cas', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi",
    isPopular: true
  },

  // FAST
  {
    id: 'uac-fast-maths-info',
    title: 'Mathématiques, Informatique et Applications (MIA)',
    code: 'FAST-MIA',
    universityId: 'uac',
    facultyId: 'fast',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Analyse mathématique, algèbre, programmation, structures de données et statistiques.",
    careerProspects: ["Enseignant de Mathématiques", "Concepteur de modèles mathématiques", "Écoles d'ingénieurs"],
    allowedSeries: ['C'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 6 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },
  {
    id: 'uac-fast-physique-chimie',
    title: 'Physique-Chimie',
    code: 'FAST-PC',
    universityId: 'uac',
    facultyId: 'fast',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Physique fondamentale, optique, thermodynamique, chimie organique et minérale.",
    careerProspects: ["Enseignant de PCT", "Technicien de laboratoire de recherche", "Industrie chimique"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 6 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Allocation d'État", payant: "180 000 FCFA / an" },
    campusLocation: "Campus d'Abomey-Calavi"
  },

  // ==========================================
  // II. UNIVERSITÉ DE PARAKOU (UP)
  // ==========================================

  {
    id: 'up-fm-medecine',
    title: 'Médecine Humaine (Parakou)',
    code: 'UP-FM-MED',
    universityId: 'up',
    facultyId: 'fm_up',
    domain: 'sante',
    duration: '7 ans (Doctorat d\'État)',
    degreeLevel: 'Doctorat',
    description: "Formation complète de docteurs en médecine au CHUD du Borgou.",
    careerProspects: ["Médecin Généraliste", "Spécialisations médicales et chirurgicales"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 }
    ],
    minAverageToApply: 13.5,
    tuitionInfo: { boursier: "Prise en charge intégrale", payant: "450 000 FCFA / an" },
    campusLocation: "Parakou",
    isPopular: true
  },
  {
    id: 'up-fa-pv',
    title: 'Sciences et Techniques de Production Végétale',
    code: 'UP-FA-STPV',
    universityId: 'up',
    facultyId: 'fa_up',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Agronomie végétale, amélioration des plantes, protection des cultures et gestion des terres.",
    careerProspects: ["Entrepreneur Agricole", "Conseiller Agricole", "Enseignant des lycées agricoles"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "200 000 FCFA / an" },
    campusLocation: "Parakou"
  },
  {
    id: 'up-iut-info-gestion',
    title: 'Informatique de Gestion (IUT Parakou)',
    code: 'UP-IUT-IG',
    universityId: 'up',
    facultyId: 'iut_up',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Conception de systèmes d'information, programmation, bases de données et gestion réseau.",
    careerProspects: ["Analyste programmeur", "Administrateur de réseau", "Ingénieur logiciel"],
    allowedSeries: ['C', 'D', 'G2'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français / Économie', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Parakou"
  },

  // ==========================================
  // III. UNSTIM (LOKOSSA, ABOMEY, NATITINGOU, DASSA)
  // ==========================================

  {
    id: 'unstim-insti-gc',
    title: 'Génie Civil (INSTI Lokossa)',
    code: 'INSTI-GC',
    universityId: 'unstim',
    facultyId: 'insti_lokossa',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Techniques de construction, métré, béton armé, routes et contrôle de chantier.",
    careerProspects: ["Technicien BTP", "Contrôleur de chantier", "Assistant expert géomètre"],
    allowedSeries: ['C', 'D', 'E', 'F4'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais / Dessin Technique', coefficient: 2 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Prise en charge", payant: "250 000 FCFA / an" },
    campusLocation: "Lokossa",
    isPopular: true
  },
  {
    id: 'unstim-ensbba-biotech-med',
    title: 'Biotechnologie Médicale (ENSBBA Dassa)',
    code: 'ENSBBA-BM',
    universityId: 'unstim',
    facultyId: 'ensbba_dassa',
    domain: 'sante',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Laboratoires de diagnostic biomédical, analyses médicales, contrôle qualité et bioproduits.",
    careerProspects: ["Technicien supérieur de laboratoire", "Recherche biomédicale", "Laboratoire de contrôle"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "250 000 FCFA / an" },
    campusLocation: "Dassa-Zoumé"
  },
  {
    id: 'unstim-ens-nati-maths',
    title: 'Mathématiques & Informatique (Professeur Certifié)',
    code: 'ENS-NATI-MI',
    universityId: 'unstim',
    facultyId: 'ens_natitingou',
    domain: 'sciences_tech',
    duration: '3 ans (BAPES)',
    degreeLevel: 'Licence',
    description: "Formation de professeurs certifiés de Mathématiques pour les lycées et collèges.",
    careerProspects: ["Professeur Adjoint de Mathématiques dans la fonction publique"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 6 },
      { subjectKey: 'pct', name: 'Physique-Chimie', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 2 }
    ],
    minAverageToApply: 12.5,
    tuitionInfo: { boursier: "Élève-fonctionnaire boursier", payant: "Concours/Sélection" },
    campusLocation: "Natitingou"
  },

  // ==========================================
  // IV. UNIVERSITÉ NATIONALE D'AGRICULTURE (UNA)
  // ==========================================

  {
    id: 'una-eaq-aquaculture',
    title: 'Aquaculture et Gestion Halieutique',
    code: 'UNA-EAQ',
    universityId: 'una',
    facultyId: 'eaq_una',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Élevage de poissons, production d'aliments aquacoles, écloserie et gestion des ressources en eau.",
    careerProspects: ["Chargé d'entreprises aquacoles", "Technicien en production de poissons", "Aquariologue"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "200 000 FCFA / an" },
    campusLocation: "Idigny"
  },
  {
    id: 'una-ehaev-horticulture',
    title: 'Horticulture et Aménagement des Espaces Verts',
    code: 'UNA-EHAEV',
    universityId: 'una',
    facultyId: 'ehaev_una',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Cultures maraîchères, floriculture, aménagement paysager, serres et irrigation.",
    careerProspects: ["Gestionnaire d'entreprises horticoles", "Paysagiste", "Technicien d'espaces verts"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Bourse d'État", payant: "200 000 FCFA / an" },
    campusLocation: "Kétou"
  },
  {
    id: 'una-estctpa-ipa',
    title: 'Industrie des Produits Agro-Alimentaires & Nutrition',
    code: 'UNA-ESTCTPA-IPA',
    universityId: 'una',
    facultyId: 'estctpa_una',
    domain: 'agronomie',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Transformation agroalimentaire, conservation des aliments, contrôle qualité et nutrition.",
    careerProspects: ["Technicien supérieur agroalimentaire", "Contrôleur de qualité", "Chef de production"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Allocation d'État", payant: "200 000 FCFA / an" },
    campusLocation: "Sakété"
  },

  // ==========================================
  // V. IUEP (INSTITUT PROFESSIONNEL)
  // ==========================================
  {
    id: 'iuep-agri-metiers',
    title: "Métiers de l'Agriculture et Entrepreneuriat",
    code: 'IUEP-AGRI',
    universityId: 'iuep',
    facultyId: 'iuep_agri',
    domain: 'agronomie',
    duration: '3 ans (Licence Pro)',
    degreeLevel: 'Licence',
    description: "Formation de terrain à la conduite des exploitations agropastorales et mécanisées.",
    careerProspects: ["Agripreneur", "Gestionnaire de ferme", "Encadreur agricole"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 3 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 }
    ],
    minAverageToApply: 10.5,
    tuitionInfo: { boursier: "Prise en charge d'État", payant: "150 000 FCFA / an" },
    campusLocation: "Govié"
  },

  // ==========================================
  // VI. ÉCOLES INTER-ÉTATS
  // ==========================================
  {
    id: 'inter-eismv-veto',
    title: 'Médecine Vétérinaire (EISMV Dakar)',
    code: 'EISMV-VET',
    universityId: 'inter_etats',
    facultyId: 'eismv',
    domain: 'sante',
    duration: '6 ans (Doctorat Vétérinaire)',
    degreeLevel: 'Doctorat',
    description: "Doctorat d'État en Médecine Vétérinaire à l'École Inter-États de Dakar.",
    careerProspects: ["Docteur Vétérinaire", "Clinique vétérinaire", "Contrôle sanitaire d'État"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'svt', name: 'Sciences de la Vie et de la Terre', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 }
    ],
    minAverageToApply: 14.0,
    tuitionInfo: { boursier: "Bourse d'études internationales Bénin/Sénégal", payant: "Sur concours" },
    campusLocation: "Dakar (Sénégal)",
    isPopular: true
  },
  {
    id: 'inter-eamau-archi',
    title: 'Architecture et Urbanisme (EAMAU Lomé)',
    code: 'EAMAU-ARCHI',
    universityId: 'inter_etats',
    facultyId: 'eamau',
    domain: 'sciences_tech',
    duration: '5 ans (Diplôme d\'Architecte DEIAU)',
    degreeLevel: 'Ingénieur',
    description: "Formation internationale d'Architecte-Urbaniste certifiée par l'Ordre des Architectes.",
    careerProspects: ["Architecte diplômé", "Urbaniste", "Designer urbain"],
    allowedSeries: ['C', 'D'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie-Technologie', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français / Dessin', coefficient: 3 }
    ],
    minAverageToApply: 13.5,
    tuitionInfo: { boursier: "Bourse sous-régionale", payant: "Sur concours inter-états" },
    campusLocation: "Lomé (Togo)",
    isPopular: true
  },

  // ==========================================
  // VII. UADC (UNIVERSITÉ COOPÉRATIVE)
  // ==========================================
  {
    id: 'uadc-egc-microfinance',
    title: 'Micro Finance et Systèmes Financiers Décentralisés',
    code: 'UADC-MF',
    universityId: 'uadc',
    facultyId: 'uadc_egc',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Gestion des caisses d'épargne, analyse de crédit micro-financier et audit des SFD.",
    careerProspects: ["Agent des SFD", "Gestionnaire de caisse", "Analyste crédit"],
    allowedSeries: ['B', 'C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Économie', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Convention UADC", payant: "300 000 FCFA / an" },
    campusLocation: "Cotonou"
  },

  // ==========================================
  // VIII. SÈMÈ CITY
  // ==========================================
  {
    id: 'seme-epitech-info',
    title: "Licence en Métiers de l'Informatique (EPITECH Bénin)",
    code: 'EPITECH-LMI',
    universityId: 'seme_city',
    facultyId: 'seme_epitech',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Pédagogie par projets pratiques, développement web, logiciel, sécurité et entrepreneuriat numérique.",
    careerProspects: ["Lead Developer", "Software Engineer", "Directeur Technique Startup"],
    allowedSeries: ['C', 'D', 'E', 'F2'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse d'Excellence Sèmè City", payant: "900 000 FCFA / an" },
    campusLocation: "Cotonou (Sèmè City)",
    isPopular: true
  },
  {
    id: 'seme-ads-design',
    title: 'Licence en Design (Africa Design School)',
    code: 'ADS-DESIGN',
    universityId: 'seme_city',
    facultyId: 'seme_ads',
    domain: 'art_comm',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Design numérique UI/UX, design de produits et espaces, modélisation 3D.",
    careerProspects: ["UX/UI Designer", "Design Produit", "Directeur Artistique"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G1'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 4 },
      { subjectKey: 'maths', name: 'Mathématiques / Dessin', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Bourse Sèmè City", payant: "800 000 FCFA / an" },
    campusLocation: "Cotonou (Sèmè City)"
  },

  // ==========================================
  // IX & X. ÉTABLISSEMENTS PRIVÉS (EPES)
  // ==========================================
  {
    id: 'epes-ase-eco-stats',
    title: 'Licence Professionnelle en Économie et Statistique (ASE)',
    code: 'ASE-LP-ES',
    universityId: 'epes',
    facultyId: 'epes_ase',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Économétrie, modélisation statistique, data science et analyse des politiques publiques à l'African School of Economics.",
    careerProspects: ["Statisticien Économiste", "Data Analyst", "Consultant en Cabinet d'Études"],
    allowedSeries: ['C', 'D', 'B'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 6 },
      { subjectKey: 'francais', name: 'Français', coefficient: 3 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 12.0,
    tuitionInfo: { boursier: "Bourse partielle ASE", payant: "600 000 FCFA / an" },
    campusLocation: "Abomey-Calavi",
    isPopular: true
  },
  {
    id: 'epes-pigier-cca',
    title: 'Comptabilité, Contrôle et Audit (PIGIER Bénin)',
    code: 'PIGIER-CCA',
    universityId: 'epes',
    facultyId: 'epes_pigier',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Normes SYSCOHADA révisées, audit financier d'entreprise, contrôle budgétaire.",
    careerProspects: ["Auditeur Financier", "Chef Comptable", "Consultant en Gestion"],
    allowedSeries: ['B', 'C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques / Comptabilité', coefficient: 5 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'eco', name: 'Économie', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Aide privée", payant: "450 000 FCFA / an" },
    campusLocation: "Cotonou"
  },
  {
    id: 'epes-hecm-banque',
    title: 'Banque, Finance et Assurance (HECM)',
    code: 'HECM-BFA',
    universityId: 'epes',
    facultyId: 'epes_hecm',
    domain: 'economie_gestion',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Opérations de banque, gestion du risque de crédit et produits d'assurance.",
    careerProspects: ["Chargé de clientèle", "Sousripteur d'assurance", "Analyste financier"],
    allowedSeries: ['B', 'C', 'D', 'G2', 'G3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 4 },
      { subjectKey: 'francais', name: 'Français', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Réduction sur dossier", payant: "350 000 FCFA / an" },
    campusLocation: "Cotonou / Porto-Novo / Parakou"
  },
  {
    id: 'epes-esgis-reseaux',
    title: 'Informatique, Réseaux et Télécommunications (ESGIS)',
    code: 'ESGIS-IRT',
    universityId: 'epes',
    facultyId: 'epes_esgis',
    domain: 'sciences_tech',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Ingénierie des réseaux informatiques, sécurité réseau et télécommunications.",
    careerProspects: ["Administrateur Réseaux", "Technicien Télécoms", "Superviseur SI"],
    allowedSeries: ['C', 'D', 'E', 'F2', 'F3'],
    rankingSubjects: [
      { subjectKey: 'maths', name: 'Mathématiques', coefficient: 5 },
      { subjectKey: 'pct', name: 'Physique-Chimie', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.5,
    tuitionInfo: { boursier: "Tarif étudiant", payant: "400 000 FCFA / an" },
    campusLocation: "Cotonou"
  },
  {
    id: 'epes-lcs-droit',
    title: 'Droit des Affaires & Relations Internationales (Les Cours Sonou)',
    code: 'LCS-DARI',
    universityId: 'epes',
    facultyId: 'epes_cours_sonou',
    domain: 'droit_politique',
    duration: '3 ans (Licence)',
    degreeLevel: 'Licence',
    description: "Droit des contrats, droit des sociétés, droit international commercial.",
    careerProspects: ["Juriste d'entreprise", "Conseil juridique", "Assistant diplomatique"],
    allowedSeries: ['A1', 'A2', 'B', 'C', 'D', 'G1'],
    rankingSubjects: [
      { subjectKey: 'francais', name: 'Français', coefficient: 5 },
      { subjectKey: 'philo', name: 'Philosophie', coefficient: 4 },
      { subjectKey: 'anglais', name: 'Anglais', coefficient: 3 }
    ],
    minAverageToApply: 11.0,
    tuitionInfo: { boursier: "Aide d'études", payant: "350 000 FCFA / an" },
    campusLocation: "Cotonou / Calavi"
  }
];

export const SUBJECT_LABELS: Record<string, string> = {
  maths: 'Mathématiques',
  pct: 'Sciences Physiques (PCT)',
  svt: 'Sciences de la Vie et de la Terre (SVT)',
  francais: 'Français',
  anglais: 'Anglais (LV1)',
  lv1: 'Langue vivante 1 (Anglais)',
  lv2: 'Langue vivante 2 (Allemand / Espagnol)',
  philo: 'Philosophie',
  hg: 'Histoire-Géographie',
  eco: 'Économie',
  compta: 'Comptabilité / Étude de cas',
  dessin_tech: 'Dessin Technique (TP)',
  construction_mec: 'Construction Mécanique',
  tp_manipulation: 'Manipulation / Travaux Pratiques',
  etude_fab: 'Étude de Fabrication / Technologie',
  traitement_eau: 'Traitement de l\'eau (TP)',
  mobilisation_eau: 'Mobilisation des ressources en eau',
  projet_expl: 'Projet d\'exploitation',
  reseaux_hydr: 'Réseaux hydrauliques (TP)',
  assainissement: 'Assainissement',
  analyse_fab: 'Analyse de Fabrication',
  mecanique: 'Mécanique',
  automatique: 'Automatique',
  outillage: 'Étude d\'outillage',
  tp_f1: 'Travaux Pratiques (TP)',
  maquette_tp: 'Réalisation de Maquette (TP)',
  syst_tech: 'Étude de Système Technique',
  mesures_tp: 'Mesures et Essais de Labo (TP)',
  info_tp: 'Informatique (TP)',
  construction_tp: 'Construction (TP)',
  electrotech: 'Électrotechnique',
  rdm: 'Résistance des Matériaux (RDM)',
  beton_arme: 'Béton Armé',
  metre_prix: 'Métré et Étude de Prix',
  procede_const: 'Procédé de Construction',
  etude_cas: 'Étude de Cas',
  tech_sec: 'Techniques de Secrétariat (Pratique)',
  pv_rapport: 'Compte-Rendu PV + Rapport',
  droit_admin: 'Droit Administratif & Travail',
  maths_app: 'Mathématiques Appliquées',
  droit_finances: 'Droit (Finances Publiques)',
  spe_agri: 'Spécialité Agricole',
  tp_projet_agri: 'TP & Projets Agricoles',
  spe_tech: 'Technologie de Spécialité',
  eps: 'Éducation Physique & Sportive (EPS)'
};

export const SERIES_SUBJECTS: Record<string, string[]> = {
  A1: ['francais', 'philo', 'hg', 'lv1', 'lv2', 'maths', 'svt', 'eps'],
  A2: ['hg', 'francais', 'philo', 'lv1', 'lv2', 'maths', 'svt', 'eps'],
  B: ['eco', 'francais', 'hg', 'philo', 'lv1', 'maths', 'svt', 'eps'],
  C: ['maths', 'pct', 'francais', 'anglais', 'svt', 'hg', 'philo', 'eps'],
  D: ['svt', 'maths', 'pct', 'francais', 'anglais', 'hg', 'philo', 'eps'],
  E: ['maths', 'pct', 'construction_mec', 'tp_manipulation', 'etude_fab', 'francais', 'eps'],
  EA: ['traitement_eau', 'mobilisation_eau', 'projet_expl', 'reseaux_hydr', 'maths', 'francais', 'assainissement', 'pct', 'anglais', 'eps'],
  F1: ['construction_mec', 'analyse_fab', 'maths', 'tp_f1', 'francais', 'pct', 'mecanique', 'automatique', 'outillage', 'eps'],
  F2: ['maquette_tp', 'syst_tech', 'mesures_tp', 'maths', 'info_tp', 'francais', 'pct', 'construction_mec', 'eps'],
  F3: ['syst_tech', 'construction_tp', 'mesures_tp', 'maths', 'electrotech', 'francais', 'pct', 'eps'],
  F4: ['maths', 'rdm', 'projet_expl', 'dessin_tech', 'francais', 'pct', 'beton_arme', 'metre_prix', 'procede_const', 'eps'],
  G1: ['etude_cas', 'tech_sec', 'pv_rapport', 'francais', 'eco', 'anglais', 'droit_admin', 'eps'],
  G2: ['etude_cas', 'francais', 'eco', 'maths_app', 'anglais', 'droit_finances', 'eps'],
  G3: ['etude_cas', 'francais', 'eco', 'maths_app', 'anglais', 'droit_finances', 'eps'],
  DEAT: ['spe_agri', 'tp_projet_agri', 'francais', 'maths', 'eps'],
  DT: ['spe_tech', 'maths_app', 'francais', 'pct', 'anglais', 'eps']
};
