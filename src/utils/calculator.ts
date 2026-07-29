import { Filiere, UserGrades, CalculationResult, BacSeries } from '../types';
import { SUBJECT_LABELS } from '../data/beninData';

/**
 * Calculates the ranking score for a specific filière based on user's grades.
 * MESRS Benin Formula:
 * Moyenne de classement = SUM(Note_matiere_i * Coeff_i) / SUM(Coeff_i)
 */
export function calculateFiliereScore(filiere: Filiere, series: BacSeries, grades: Partial<UserGrades>): CalculationResult {
  const isSeriesAllowed = filiere.allowedSeries.includes(series);
  
  let totalWeightedScore = 0;
  let totalCoefficients = 0;
  const missingSubjects: string[] = [];
  const notesBreakdown: { subjectName: string; note: number; coeff: number }[] = [];

  for (const subjectRequirement of filiere.rankingSubjects) {
    const key = subjectRequirement.subjectKey;
    const coeff = subjectRequirement.coefficient;
    const userNote = grades[key as keyof UserGrades];

    if (userNote !== undefined && !isNaN(userNote)) {
      totalWeightedScore += userNote * coeff;
      totalCoefficients += coeff;
      notesBreakdown.push({
        subjectName: subjectRequirement.name || SUBJECT_LABELS[key] || key,
        note: Number(userNote),
        coeff
      });
    } else {
      missingSubjects.push(subjectRequirement.name || SUBJECT_LABELS[key] || key);
    }
  }

  const averageScore = totalCoefficients > 0 
    ? Number((totalWeightedScore / totalCoefficients).toFixed(2)) 
    : 0;

  const minRequired = filiere.minAverageToApply || 10.0;
  const hasAllRequiredNotes = missingSubjects.length === 0;
  const isEligible = isSeriesAllowed && hasAllRequiredNotes && averageScore >= minRequired;

  return {
    filiere,
    averageScore,
    isSeriesAllowed,
    isEligible,
    missingSubjects,
    notesBreakdown
  };
}

/**
 * Evaluates user's eligibility across ALL filières in the database.
 */
export function evaluateAllFilieres(
  filieres: Filiere[],
  series: BacSeries,
  grades: Partial<UserGrades>
): CalculationResult[] {
  return filieres
    .map(f => calculateFiliereScore(f, series, grades))
    .sort((a, b) => {
      // Sort by eligibility first, then by average score descending
      if (a.isEligible && !b.isEligible) return -1;
      if (!a.isEligible && b.isEligible) return 1;
      return b.averageScore - a.averageScore;
    });
}
