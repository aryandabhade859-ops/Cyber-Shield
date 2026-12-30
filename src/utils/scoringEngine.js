import { ASSESSMENT_CATEGORIES, ASSESSMENT_QUESTIONS } from '../data/questions';

/**
 * Risk Level definitions strictly matching CyberShield requirements:
 * 80–100: Good Security
 * 60–79 : Moderate Risk
 * 40–59 : High Risk
 * 0–39  : Critical Risk
 */
export function getRiskMeta(score) {
  const numeric = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));

  if (numeric >= 80) {
    return {
      key: 'good',
      label: { en: 'Good Security', mr: 'चांगली सुरक्षा' },
      shortLabel: { en: 'Good', mr: 'चांगली' },
      color: '#10B981',
      bgClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      barClass: 'bg-emerald-500',
      description: {
        en: 'Strong foundational hygiene is in place. Maintain regular reviews and training.',
        mr: 'मूलभूत सायबर सुरक्षा मजबूत आहे. नियमित तपासणी आणि प्रशिक्षण सुरू ठेवा.',
      },
    };
  }
  if (numeric >= 60) {
    return {
      key: 'moderate',
      label: { en: 'Moderate Risk', mr: 'मध्यम धोका' },
      shortLabel: { en: 'Moderate', mr: 'मध्यम' },
      color: '#F59E0B',
      bgClass: 'bg-amber-50 text-amber-700 border-amber-200',
      barClass: 'bg-amber-500',
      description: {
        en: 'Good start, but several key gaps remain that attackers commonly exploit.',
        mr: 'चांगली सुरुवात आहे, परंतु काही महत्त्वाच्या त्रुटी अजूनही शिल्लक आहेत.',
      },
    };
  }
  if (numeric >= 40) {
    return {
      key: 'high',
      label: { en: 'High Risk', mr: 'उच्च धोका' },
      shortLabel: { en: 'High Risk', mr: 'उच्च धोका' },
      color: '#F97316',
      bgClass: 'bg-orange-50 text-orange-700 border-orange-200',
      barClass: 'bg-orange-500',
      description: {
        en: 'Important safeguards are missing. Prioritize high-impact fixes soon.',
        mr: 'महत्त्वाचे सुरक्षा उपाय गहाळ आहेत. तातडीने प्राधान्य देऊन सुधारणा करा.',
      },
    };
  }
  return {
    key: 'critical',
    label: { en: 'Critical Risk', mr: 'गंभीर धोका' },
    shortLabel: { en: 'Critical', mr: 'गंभीर' },
    color: '#EF4444',
    bgClass: 'bg-red-50 text-red-700 border-red-200',
    barClass: 'bg-red-500',
    description: {
      en: 'Urgent action recommended. Core protections against breaches are currently absent.',
      mr: 'तातडीची कार्यवाही आवश्यक आहे. डेटा चोरीपासून बचावाचे मूलभूत उपाय सध्या उपलब्ध नाहीत.',
    },
  };
}

/**
 * Computes normalized multiplier (0..1) for a single answer.
 * Answers: 'yes' | 'no' | 'not_sure'
 */
export function getAnswerFactor(question, answer) {
  if (!answer) return 0;
  if (question.inverted) {
    // e.g., "Are passwords reused?" -> 'no' is safest
    if (answer === 'no') return 1;
    if (answer === 'not_sure') return 0.35;
    return 0;
  }
  // Standard question -> 'yes' is safest
  if (answer === 'yes') return 1;
  if (answer === 'not_sure') return 0.4;
  return 0;
}

/**
 * Main Security Score Engine.
 * Calculates:
 *  - overallScore (0..100)
 *  - riskLevel ('Good Security' | 'Moderate Risk' | 'High Risk' | 'Critical Risk')
 *  - riskMeta (bilingual + styling metadata)
 *  - categoryScores (array with score, maxWeight, earnedWeight, riskMeta)
 *  - weaknesses (list of suboptimal answers sorted by weight impact)
 *  - strengths (list of optimal answers)
 *  - disclaimer (explicitly states assessment does not guarantee attack immunity)
 */
export function calculateAssessmentScore(answers = {}) {
  let totalEarned = 0;
  let totalWeight = 0;
  let answeredCount = 0;

  const categoryMap = {};
  ASSESSMENT_CATEGORIES.forEach((cat) => {
    categoryMap[cat.id] = {
      ...cat,
      earnedWeight: 0,
      maxWeight: 0,
      answered: 0,
      totalQuestions: 0,
    };
  });

  const weaknesses = [];
  const strengths = [];

  ASSESSMENT_QUESTIONS.forEach((q) => {
    const answer = answers[q.id];
    const factor = getAnswerFactor(q, answer);
    const earned = q.weight * factor;

    totalWeight += q.weight;
    totalEarned += earned;

    const cat = categoryMap[q.categoryId];
    cat.maxWeight += q.weight;
    cat.earnedWeight += earned;
    cat.totalQuestions += 1;

    if (answer) {
      answeredCount += 1;
      cat.answered += 1;
    }

    const lostPoints = Math.round((q.weight - earned) * 10) / 10;

    if (factor === 1) {
      strengths.push({
        questionId: q.id,
        categoryId: q.categoryId,
        question: q.question,
        answer,
        weight: q.weight,
      });
    } else {
      weaknesses.push({
        questionId: q.id,
        categoryId: q.categoryId,
        question: q.question,
        answer: answer || 'unanswered',
        inverted: q.inverted,
        weight: q.weight,
        lostPoints,
        severity:
          factor === 0
            ? q.priorityIfWeak === 'critical'
              ? 'critical'
              : 'high'
            : q.priorityIfWeak === 'critical'
              ? 'high'
              : 'medium',
      });
    }
  });

  const overallScore = totalWeight > 0 ? Math.round((totalEarned / totalWeight) * 100) : 0;
  const riskMeta = getRiskMeta(overallScore);

  const categoryScores = ASSESSMENT_CATEGORIES.map((cat) => {
    const data = categoryMap[cat.id];
    const score = data.maxWeight > 0 ? Math.round((data.earnedWeight / data.maxWeight) * 100) : 0;
    return {
      id: cat.id,
      key: cat.key,
      icon: cat.icon,
      color: cat.color,
      label: cat.label,
      shortLabel: cat.shortLabel,
      score,
      earnedWeight: Math.round(data.earnedWeight * 10) / 10,
      maxWeight: data.maxWeight,
      riskMeta: getRiskMeta(score),
    };
  });

  // Sort weaknesses by highest points lost first
  weaknesses.sort((a, b) => b.lostPoints - a.lostPoints);

  return {
    overallScore,
    riskLevel: riskMeta.label.en,
    riskKey: riskMeta.key,
    riskMeta,
    categoryScores,
    weaknesses,
    strengths,
    answeredCount,
    totalQuestions: ASSESSMENT_QUESTIONS.length,
    disclaimer: {
      en: 'This self-assessment provides educational guidance based on your reported practices. A high score lowers common risks, but does not guarantee complete protection against cyberattacks.',
      mr: 'हे स्वयं-मूल्यांकन तुम्ही दिलेल्या माहितीवर आधारित शैक्षणिक मार्गदर्शन देते. जास्त गुण सामान्य धोके कमी करतात, परंतु सायबर हल्ल्यांपासून १००% संरक्षणाची हमी देत नाहीत.',
    },
  };
}

/**
 * Helper to look up a single category score safely from a stored assessment.
 */
export function getCategoryScoreById(assessment, categoryId) {
  if (!assessment?.categoryScores) return 0;
  const found = assessment.categoryScores.find((c) => c.id === categoryId);
  return found ? found.score : 0;
}
