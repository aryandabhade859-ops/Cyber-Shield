import { jsPDF } from 'jspdf';
import { calculateAssessmentScore, getRiskMeta } from './scoringEngine';
import { generateRecommendations, PRIORITY_META } from './recommendationEngine';

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.substring(0, 2), 16),
    parseInt(clean.substring(2, 4), 16),
    parseInt(clean.substring(4, 6), 16),
  ];
}

/**
 * Generates a crisp, boardroom-ready PDF Cybersecurity Report using jsPDF.
 * Includes:
 * - Organization metadata & assessment date
 * - Overall security score & risk level
 * - Category-wise scores with vector progress bars
 * - Identified security weaknesses
 * - Personalized recommendations by priority
 * - Printable Cybersecurity Improvement Checklist
 * - Clear non-guarantee disclaimer & privacy notice
 */
export function downloadSecurityReportPDF({ organization, assessment, isDemoMode = true }) {
  if (!assessment) return;

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  const result = calculateAssessmentScore(assessment.answers || {});
  const recommendations = generateRecommendations(assessment.answers || {});
  const completedSet = new Set(assessment.completedChecklist || []);
  const riskRgb = hexToRgb(result.riskMeta.color);

  const navy = [16, 29, 53];
  const electric = [33, 150, 243];
  const cyan = [56, 189, 248];
  const slate = [71, 85, 105];
  const lightBg = [243, 246, 250];
  const borderCol = [226, 232, 240];

  const orgName = organization?.name || assessment.orgName || 'Organization';
  const orgType = organization?.type || assessment.orgType || 'NGO / Small Business';
  const contactPerson = organization?.contactPerson || '—';
  const employees = organization?.employees || '—';
  const formattedDate = new Date(assessment.date || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  let y = 0;

  const ensureSpace = (neededHeight) => {
    if (y + neededHeight > pageHeight - 20) {
      doc.addPage();
      y = 18;
      // Subtle top accent line on continuation pages
      doc.setFillColor(...navy);
      doc.rect(0, 0, pageWidth, 6, 'F');
      doc.setFillColor(...electric);
      doc.rect(0, 6, pageWidth, 1.2, 'F');
    }
  };

  // ---------------- HEADER BANNER ----------------
  doc.setFillColor(...navy);
  doc.rect(0, 0, pageWidth, 42, 'F');

  doc.setFillColor(...electric);
  doc.rect(0, 42, pageWidth, 2, 'F');

  // Vector Shield Icon
  doc.setDrawColor(...cyan);
  doc.setLineWidth(1.1);
  doc.line(23, 11, 15.5, 14.5);
  doc.line(15.5, 14.5, 15.5, 22);
  doc.line(15.5, 22, 23, 29);
  doc.line(23, 29, 30.5, 22);
  doc.line(30.5, 22, 30.5, 14.5);
  doc.line(30.5, 14.5, 23, 11);
  // Check mark inside shield
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.95);
  doc.line(19.5, 20.5, 22.2, 23.2);
  doc.line(22.2, 23.2, 27, 17.5);

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('CYBERSHIELD', 35, 20);

  doc.setTextColor(...cyan);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('Smart Cybersecurity Protection for NGOs & Local Businesses', 35, 26);

  doc.setTextColor(203, 213, 225);
  doc.setFontSize(8.5);
  doc.text('CYBERSECURITY SELF-ASSESSMENT REPORT', 35, 33);

  // Right badge
  if (isDemoMode) {
    doc.setFillColor(29, 51, 91);
    doc.roundedRect(pageWidth - 49, 13, 34, 8, 2, 2, 'F');
    doc.setTextColor(...cyan);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('DEMO MODE DATA', pageWidth - 32, 18.2, { align: 'center' });
  }
  doc.setTextColor(226, 232, 240);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Date: ${formattedDate}`, pageWidth - margin, 33, { align: 'right' });

  y = 52;

  // ---------------- ORG SUMMARY CARD ----------------
  doc.setFillColor(...lightBg);
  doc.setDrawColor(...borderCol);
  doc.roundedRect(margin, y, contentWidth, 26, 3, 3, 'FD');

  doc.setTextColor(...slate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('ORGANIZATION', margin + 5, y + 7);
  doc.text('TYPE', margin + 78, y + 7);
  doc.text('CONTACT PERSON', margin + 118, y + 7);
  doc.text('TEAM SIZE', margin + 158, y + 7);

  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(doc.splitTextToSize(orgName, 68)[0], margin + 5, y + 14.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(String(orgType), margin + 78, y + 14.5);
  doc.text(doc.splitTextToSize(String(contactPerson), 36)[0], margin + 118, y + 14.5);
  doc.text(`${employees} staff`, margin + 158, y + 14.5);

  doc.setTextColor(...slate);
  doc.setFontSize(7.5);
  doc.text(
    `Report ID: ${assessment.id || 'CS-LOCAL'}   |   SDG Alignment: SDG 9 & SDG 16   |   Questions Answered: ${result.answeredCount}/${result.totalQuestions}`,
    margin + 5,
    y + 21.5
  );

  y += 33;

  // ---------------- OVERALL SCORE HERO BOX ----------------
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(...borderCol);
  doc.roundedRect(margin, y, contentWidth, 34, 3, 3, 'FD');

  // Score colored left bar
  doc.setFillColor(...riskRgb);
  doc.roundedRect(margin, y, 4, 34, 1.5, 1.5, 'F');

  // Score number box
  doc.setFillColor(...lightBg);
  doc.roundedRect(margin + 10, y + 6, 36, 22, 3, 3, 'F');
  doc.setTextColor(...riskRgb);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.text(`${result.overallScore}`, margin + 25, y + 20.5, { align: 'center' });
  doc.setTextColor(...slate);
  doc.setFontSize(10);
  doc.text('/100', margin + 39, y + 20.5, { align: 'center' });

  doc.setTextColor(...slate);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('OVERALL SECURITY SCORE', margin + 54, y + 11);

  // Risk Pill
  doc.setFillColor(...riskRgb);
  doc.roundedRect(margin + 54, y + 14, 42, 7.5, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text(result.riskLevel.toUpperCase(), margin + 75, y + 19.2, { align: 'center' });

  doc.setTextColor(...slate);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const descLines = doc.splitTextToSize(result.riskMeta.description.en, contentWidth - 60);
  doc.text(descLines, margin + 54, y + 27);

  y += 42;

  // ---------------- CATEGORY-WISE SCORES ----------------
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('1. Category-Wise Security Scores', margin, y);
  doc.setDrawColor(...electric);
  doc.setLineWidth(0.6);
  doc.line(margin, y + 2, margin + 62, y + 2);
  y += 9;

  result.categoryScores.forEach((cat) => {
    const catRisk = getRiskMeta(cat.score);
    const barRgb = hexToRgb(catRisk.color);

    doc.setTextColor(...navy);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.text(cat.label.en, margin, y + 4);

    doc.setTextColor(...slate);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(`${cat.score}%  (${catRisk.label.en})`, pageWidth - margin, y + 4, { align: 'right' });

    // Background track
    doc.setFillColor(226, 232, 240);
    doc.roundedRect(margin, y + 6, contentWidth, 4.2, 1.5, 1.5, 'F');
    // Filled progress
    const fillW = Math.max(2, (cat.score / 100) * contentWidth);
    doc.setFillColor(...barRgb);
    doc.roundedRect(margin, y + 6, fillW, 4.2, 1.5, 1.5, 'F');

    y += 14;
  });

  y += 4;

  // ---------------- IDENTIFIED WEAKNESSES ----------------
  ensureSpace(26);
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`2. Identified Security Weaknesses (${result.weaknesses.length})`, margin, y);
  doc.setDrawColor(...electric);
  doc.line(margin, y + 2, margin + 74, y + 2);
  y += 8;

  if (result.weaknesses.length === 0) {
    doc.setFillColor(236, 253, 245);
    doc.roundedRect(margin, y, contentWidth, 12, 2, 2, 'F');
    doc.setTextColor(6, 95, 70);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(
      'Excellent! No major gaps were reported. Keep reviewing practices quarterly.',
      margin + 4,
      y + 7.5
    );
    y += 18;
  } else {
    result.weaknesses.forEach((w, idx) => {
      ensureSpace(11);
      doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 252 : 255);
      doc.setDrawColor(...borderCol);
      doc.roundedRect(margin, y, contentWidth, 9.5, 1.5, 1.5, 'FD');

      const sevColor =
        w.severity === 'critical' ? [239, 68, 68] : w.severity === 'high' ? [249, 115, 22] : [245, 158, 11];
      doc.setFillColor(...sevColor);
      doc.circle(margin + 4, y + 4.8, 1.5, 'F');

      doc.setTextColor(...navy);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const qLine = doc.splitTextToSize(w.question.en, contentWidth - 48)[0];
      doc.text(qLine, margin + 8, y + 6);

      const ansLabel =
        w.answer === 'not_sure' ? 'Not Sure' : w.answer === 'yes' ? 'Yes (Risk)' : 'No';
      doc.setTextColor(...sevColor);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(`${ansLabel}  (-${w.lostPoints} pts)`, pageWidth - margin - 3, y + 6, { align: 'right' });

      y += 11;
    });
  }

  y += 6;

  // ---------------- PERSONALIZED RECOMMENDATIONS ----------------
  ensureSpace(26);
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`3. Personalized Action Recommendations (${recommendations.length})`, margin, y);
  doc.setDrawColor(...electric);
  doc.line(margin, y + 2, margin + 96, y + 2);
  y += 9;

  if (recommendations.length === 0) {
    doc.setTextColor(...slate);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('All assessed controls are currently strong. Re-assess every 3–6 months.', margin, y + 4);
    y += 12;
  } else {
    recommendations.forEach((rec) => {
      const summaryLines = doc.splitTextToSize(rec.summary.en, contentWidth - 10);
      const cardH = 14 + summaryLines.length * 4 + rec.steps.en.length * 3.8;
      ensureSpace(cardH + 4);

      const pColor =
        rec.priority === 'critical'
          ? [239, 68, 68]
          : rec.priority === 'high'
            ? [249, 115, 22]
            : rec.priority === 'medium'
              ? [245, 158, 11]
              : [14, 165, 233];

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(...borderCol);
      doc.roundedRect(margin, y, contentWidth, cardH, 2, 2, 'FD');
      doc.setFillColor(...pColor);
      doc.rect(margin, y, 2.5, cardH, 'F');

      // Priority tag
      doc.setFillColor(...pColor);
      doc.roundedRect(margin + 6, y + 3.5, 28, 5, 1, 1, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.text(PRIORITY_META[rec.priority].label.en.toUpperCase(), margin + 20, y + 7, { align: 'center' });

      // Title
      doc.setTextColor(...navy);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.text(rec.title.en, margin + 37, y + 7.2);

      // Impact tag
      doc.setTextColor(...electric);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.text(`+${rec.impactPoints} pts | ${rec.cost.en}`, pageWidth - margin - 4, y + 7.2, { align: 'right' });

      // Summary
      doc.setTextColor(...slate);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(summaryLines, margin + 6, y + 12.5);

      let sy = y + 13 + summaryLines.length * 4;
      rec.steps.en.forEach((step) => {
        const stepLine = doc.splitTextToSize(`• ${step}`, contentWidth - 14)[0];
        doc.setTextColor(51, 65, 85);
        doc.setFontSize(7.6);
        doc.text(stepLine, margin + 8, sy);
        sy += 3.8;
      });

      y += cardH + 3.5;
    });
  }

  // ---------------- IMPROVEMENT CHECKLIST ----------------
  y += 4;
  ensureSpace(28);
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('4. Cybersecurity Improvement Checklist', margin, y);
  doc.setDrawColor(...electric);
  doc.line(margin, y + 2, margin + 80, y + 2);
  y += 8;

  const checklistItems =
    recommendations.length > 0
      ? recommendations.slice(0, 10).map((r) => ({
          id: r.id,
          text: `${r.title.en} (${PRIORITY_META[r.priority].shortLabel.en})`,
          done: completedSet.has(r.id),
        }))
      : [
          { id: 'c1', text: 'Schedule next quarterly cybersecurity self-assessment', done: false },
          { id: 'c2', text: 'Review active user accounts and disable departed members', done: false },
          { id: 'c3', text: 'Test restoring one backup file to confirm integrity', done: false },
          { id: 'c4', text: 'Run a 30-minute phishing awareness refresher session', done: false },
        ];

  checklistItems.forEach((item) => {
    ensureSpace(8);
    doc.setDrawColor(...(item.done ? [16, 185, 129] : [148, 163, 184]));
    doc.setFillColor(...(item.done ? [16, 185, 129] : [255, 255, 255]));
    doc.roundedRect(margin + 1, y, 4, 4, 0.8, 0.8, 'FD');

    if (item.done) {
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.6);
      doc.line(margin + 1.8, y + 2.1, margin + 2.7, y + 3);
      doc.line(margin + 2.7, y + 3, margin + 4.3, y + 1);
    }

    doc.setTextColor(...(item.done ? [100, 116, 139] : navy));
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(doc.splitTextToSize(item.text, contentWidth - 10)[0], margin + 8, y + 3.2);
    y += 7;
  });

  // ---------------- DISCLAIMER BOX ----------------
  y += 4;
  ensureSpace(22);
  doc.setFillColor(...lightBg);
  doc.setDrawColor(...borderCol);
  doc.roundedRect(margin, y, contentWidth, 18, 2, 2, 'FD');
  doc.setTextColor(...navy);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('IMPORTANT DISCLAIMER & PRIVACY NOTICE', margin + 4, y + 5.5);
  doc.setTextColor(...slate);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  const discText = doc.splitTextToSize(
    'This CyberShield report is an educational self-assessment based strictly on user-provided answers. It does not perform external system scanning and does not guarantee complete protection against cyberattacks. CyberShield never collects or stores actual passwords.',
    contentWidth - 8
  );
  doc.text(discText, margin + 4, y + 10);

  // ---------------- FOOTER & PAGE NUMBERS ----------------
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...borderCol);
    doc.setLineWidth(0.3);
    doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

    doc.setTextColor(...slate);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(
      'Generated by CyberShield | Supporting UN SDG 9 & SDG 16 | India Cyber Helpline: 1930',
      margin,
      pageHeight - 7
    );
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 7, { align: 'right' });
  }

  const safeSlug = orgName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const dateTag = new Date(assessment.date || Date.now()).toISOString().slice(0, 10);
  doc.save(`CyberShield-Report-${safeSlug || 'org'}-${dateTag}.pdf`);
}
