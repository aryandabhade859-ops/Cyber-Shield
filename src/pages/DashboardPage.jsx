import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler,
  Tooltip as ChartTooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Radar } from 'react-chartjs-2';
import {
  KeyRound,
  Laptop,
  ShieldCheck,
  Database,
  Users,
  FileDown,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Calendar,
  ClipboardCheck,
  Info,
  Lightbulb,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { calculateAssessmentScore, getCategoryScoreById, getRiskMeta } from '../utils/scoringEngine';
import { generateRecommendations, getRecommendationCounts } from '../utils/recommendationEngine';
import { downloadSecurityReportPDF } from '../utils/pdfGenerator';
import ScoreGauge from '../components/ScoreGauge';
import RiskBadge from '../components/RiskBadge';
import LoadingSpinner from '../components/LoadingSpinner';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Filler,
  ChartTooltip,
  Legend
);

const CATEGORY_CARDS = [
  { id: 'password', icon: KeyRound, en: 'Password Security', mr: 'पासवर्ड सुरक्षा' },
  { id: 'software', icon: Laptop, en: 'Software Security', mr: 'सॉफ्टवेअर सुरक्षा' },
  { id: 'account', icon: ShieldCheck, en: 'Account Security', mr: 'खाते सुरक्षा' },
  { id: 'data', icon: Database, en: 'Data Protection', mr: 'डेटा संरक्षण' },
  { id: 'awareness', icon: Users, en: 'Employee Awareness', mr: 'कर्मचारी जागरूकता' },
];

export default function DashboardPage() {
  const { user, fetchOrgAssessments, isDemoMode } = useAuth();
  const { lang, pick, t } = useLanguage();
  const { showToast } = useToast();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [chartMode, setChartMode] = useState('bar'); // 'bar' | 'radar'

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const list = await fetchOrgAssessments(user?.id);
        if (active) {
          setHistory(list);
          setSelectedId(list[0]?.id || null);
        }
      } catch (err) {
        showToast(err.message || 'Failed to load dashboard data.', 'error');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [user?.id, fetchOrgAssessments, showToast]);

  const activeAssessment = useMemo(() => {
    if (!history.length) return null;
    return history.find((a) => a.id === selectedId) || history[0];
  }, [history, selectedId]);

  const previousAssessment = useMemo(() => {
    if (history.length < 2) return null;
    const idx = history.findIndex((a) => a.id === activeAssessment?.id);
    return idx >= 0 && idx + 1 < history.length ? history[idx + 1] : null;
  }, [history, activeAssessment]);

  const scored = useMemo(() => {
    if (!activeAssessment) return null;
    return calculateAssessmentScore(activeAssessment.answers || {});
  }, [activeAssessment]);

  const recommendations = useMemo(() => {
    if (!activeAssessment) return [];
    return generateRecommendations(activeAssessment.answers || {});
  }, [activeAssessment]);

  const recCounts = useMemo(() => getRecommendationCounts(recommendations), [recommendations]);

  const scoreDelta =
    activeAssessment && previousAssessment
      ? activeAssessment.overallScore - previousAssessment.overallScore
      : null;

  // Empty state if newly registered org has no assessments yet
  if (loading) {
    return <LoadingSpinner label={t('common.loading')} />;
  }

  if (!activeAssessment || !scored) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center animate-fade-in">
        <div className="card-surface p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-electric/10 text-electric mb-4">
            <ClipboardCheck className="h-8 w-8" />
          </div>
          <h1 className="text-2xl font-extrabold text-navy">
            {lang === 'mr'
              ? 'तुमचे पहिले मूल्यांकन सुरू करा'
              : 'Welcome to Your Security Dashboard'}
          </h1>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            {lang === 'mr'
              ? 'अजून कोणतेही मूल्यांकन पूर्ण झालेले नाही. फक्त १५ प्रश्नांची उत्तरे देऊन तुमचा स्कोअर आणि PDF अहवाल मिळवा.'
              : 'No assessments recorded yet for your organization. Complete the 5-minute questionnaire to unlock analytics, recommendations, and PDF reports.'}
          </p>
          <Link to="/assessment" className="btn-primary mt-6 !px-6 !py-3">
            {t('common.startAssessment')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  // Chart data
  const catLabels = scored.categoryScores.map((c) => pick(c.shortLabel));
  const catValues = scored.categoryScores.map((c) => c.score);
  const catColors = scored.categoryScores.map((c) => c.riskMeta.color);

  const barData = {
    labels: catLabels,
    datasets: [
      {
        label: lang === 'mr' ? 'सुरक्षा स्कोअर (%)' : 'Security Score (%)',
        data: catValues,
        backgroundColor: catColors.map((c) => `${c}CC`),
        borderColor: catColors,
        borderWidth: 2,
        borderRadius: 10,
        maxBarThickness: 54,
      },
    ],
  };

  const radarData = {
    labels: catLabels,
    datasets: [
      {
        label: activeAssessment.orgName || 'Current',
        data: catValues,
        backgroundColor: 'rgba(33, 150, 243, 0.2)',
        borderColor: '#2196F3',
        borderWidth: 2.5,
        pointBackgroundColor: '#38BDF8',
        pointBorderColor: '#101D35',
        pointRadius: 4,
      },
      ...(previousAssessment
        ? [
            {
              label: lang === 'mr' ? 'मागील मूल्यांकन' : 'Previous',
              data: scored.categoryScores.map((c) =>
                getCategoryScoreById(previousAssessment, c.id)
              ),
              backgroundColor: 'rgba(148, 163, 184, 0.12)',
              borderColor: '#94A3B8',
              borderDash: [5, 4],
              borderWidth: 1.8,
              pointRadius: 3,
            },
          ]
        : []),
    ],
  };

  const chronological = [...history].reverse();
  const trendData = {
    labels: chronological.map((a) =>
      new Date(a.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    ),
    datasets: [
      {
        label: lang === 'mr' ? 'एकूण स्कोअर' : 'Overall Score',
        data: chronological.map((a) => a.overallScore),
        fill: true,
        backgroundColor: 'rgba(56, 189, 248, 0.16)',
        borderColor: '#2196F3',
        borderWidth: 3,
        tension: 0.35,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#2196F3',
        pointBorderWidth: 2.5,
        pointRadius: 5,
      },
    ],
  };

  const handleDownloadPdf = () => {
    downloadSecurityReportPDF({
      organization: user,
      assessment: activeAssessment,
      isDemoMode,
    });
    showToast(
      lang === 'mr' ? 'PDF अहवाल डाउनलोड होत आहे...' : 'PDF report downloaded successfully!',
      'success'
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-electric">
            {user?.type} • {lang === 'mr' ? 'सुरक्षा विश्लेषण डॅशबोर्ड' : 'Security Analytics Dashboard'}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            {user?.name}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {lang === 'mr' ? 'शेवटचे मूल्यांकन:' : 'Assessment Date:'}{' '}
            {new Date(activeAssessment.date).toLocaleDateString('en-IN', {
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={handleDownloadPdf} className="btn-secondary border-electric/35 text-electric hover:bg-electric/5">
            <FileDown className="h-4 w-4" />
            {t('common.downloadPdf')}
          </button>
          <Link to="/assessment" className="btn-primary">
            <ClipboardCheck className="h-4 w-4" />
            {t('common.retake')}
          </Link>
        </div>
      </div>

      {/* Overall Score Hero Card */}
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 text-white shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-3 flex justify-center">
            <ScoreGauge score={scored.overallScore} size={172} strokeWidth={14} dark />
          </div>

          <div className="lg:col-span-6 space-y-3 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <RiskBadge score={scored.overallScore} size="lg" />
              {scoreDelta !== null && (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                    scoreDelta >= 0
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-red-500/20 text-red-300 border border-red-400/30'
                  }`}
                >
                  {scoreDelta >= 0 ? (
                    <TrendingUp className="h-3.5 w-3.5" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5" />
                  )}
                  {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} pts vs previous
                </span>
              )}
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold">
              {lang === 'mr' ? 'एकूण सायबर सुरक्षा स्थिती' : 'Overall Cybersecurity Posture'}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              {pick(scored.riskMeta.description)}
            </p>
            <p className="text-[11px] text-slate-400 flex items-center justify-center lg:justify-start gap-1.5">
              <Info className="h-3.5 w-3.5 shrink-0" />
              {lang === 'mr'
                ? 'हे गुण सामान्य धोके कमी करण्यास मदत करतात, पण हल्ल्यांपासून १००% संरक्षणाची हमी देत नाहीत.'
                : 'Self-assessment score guides risk reduction and does not guarantee complete immunity from attacks.'}
            </p>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3">
            <div className="rounded-2xl bg-white/10 border border-white/10 p-3.5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                {lang === 'mr' ? 'प्रलंबित शिफारसी' : 'Action Items'}
              </p>
              <p className="mt-1 text-2xl font-extrabold text-white">{recCounts.total}</p>
              <p className="text-[11px] text-cyanbrand">
                {recCounts.critical} critical • {recCounts.high} high
              </p>
            </div>
            <Link
              to="/recommendations"
              className="rounded-2xl bg-electric/90 hover:bg-electric p-3.5 transition-colors flex items-center justify-between group"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                  {lang === 'mr' ? 'संभाव्य वाढ' : 'Potential Gain'}
                </p>
                <p className="mt-0.5 text-xl font-extrabold text-white">
                  +{recCounts.potentialGain} pts
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-white group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5 Category Score KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {CATEGORY_CARDS.map((card) => {
          const Icon = card.icon;
          const val = getCategoryScoreById(activeAssessment, card.id);
          const meta = getRiskMeta(val);
          return (
            <div key={card.id} className="card-surface-hover p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-surface text-electric">
                  <Icon className="h-4.5 w-4.5" />
                </div>
                <span
                  className="text-xl font-extrabold tracking-tight"
                  style={{ color: meta.color }}
                >
                  {val}%
                </span>
              </div>
              <p className="text-xs font-bold text-navy truncate">
                {lang === 'mr' ? card.mr : card.en}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${val}%`, backgroundColor: meta.color }}
                />
              </div>
              <p className="mt-1.5 text-[11px] font-medium" style={{ color: meta.color }}>
                {pick(meta.label)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Bar / Radar Chart */}
        <div className="lg:col-span-7 card-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-navy">
                {lang === 'mr' ? 'श्रेणीनिहाय सुरक्षा विश्लेषण' : 'Category-Wise Security Analysis'}
              </h3>
              <p className="text-xs text-slate-500">
                {lang === 'mr' ? 'सर्व ५ प्रमुख सुरक्षा क्षेत्रांची तुलना' : 'Scores across all 5 evaluated security domains'}
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-surface p-1">
              <button
                type="button"
                onClick={() => setChartMode('bar')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  chartMode === 'bar' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
                }`}
              >
                Bar
              </button>
              <button
                type="button"
                onClick={() => setChartMode('radar')}
                className={`rounded-md px-2.5 py-1 text-xs font-bold transition-all ${
                  chartMode === 'radar' ? 'bg-white text-navy shadow-sm' : 'text-slate-500'
                }`}
              >
                Radar
              </button>
            </div>
          </div>

          <div className="h-72">
            {chartMode === 'bar' ? (
              <Bar
                data={barData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: { beginAtZero: true, max: 100, grid: { color: '#E2E8F0' } },
                    x: { grid: { display: false } },
                  },
                  plugins: { legend: { display: false } },
                }}
              />
            ) : (
              <Radar
                data={radarData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    r: { beginAtZero: true, max: 100, ticks: { stepSize: 25 } },
                  },
                }}
              />
            )}
          </div>
        </div>

        {/* Improvement Trend Line Chart */}
        <div className="lg:col-span-5 card-surface p-6">
          <h3 className="text-base font-bold text-navy">
            {lang === 'mr' ? 'सुधारणा प्रगती' : 'Improvement Progress'}
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            {lang === 'mr'
              ? 'वेळेनुसार एकूण सुरक्षा स्कोअरमधील बदल'
              : 'Overall security score trajectory across assessments'}
          </p>
          <div className="h-72">
            <Line
              data={trendData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: { beginAtZero: true, max: 100, grid: { color: '#E2E8F0' } },
                  x: { grid: { display: false } },
                },
                plugins: { legend: { display: false } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Weaknesses + Recent History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Priority Actions Preview */}
        <div className="lg:col-span-6 card-surface p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <h3 className="text-base font-bold text-navy">
                {lang === 'mr' ? 'प्रमुख सुरक्षा शिफारसी' : 'Top Priority Recommendations'}
              </h3>
            </div>
            <Link
              to="/recommendations"
              className="text-xs font-bold text-electric hover:underline inline-flex items-center gap-1"
            >
              {lang === 'mr' ? 'सर्व पहा' : 'View All'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {recommendations.length === 0 ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700">
              {lang === 'mr'
                ? 'उत्तम! सध्या कोणतीही मोठी कमतरता आढळली नाही.'
                : 'Great work! No critical gaps found in this assessment.'}
            </div>
          ) : (
            <div className="space-y-3">
              {recommendations.slice(0, 4).map((rec) => (
                <div
                  key={rec.id}
                  className={`rounded-xl border border-slate-200 border-l-4 p-3.5 bg-surface/40 ${rec.priorityMeta.borderClass}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase ${rec.priorityMeta.badgeClass}`}
                    >
                      {pick(rec.priorityMeta.shortLabel)}
                    </span>
                    <span className="text-[11px] font-bold text-electric">
                      +{rec.impactPoints} pts
                    </span>
                  </div>
                  <p className="text-sm font-bold text-navy">{pick(rec.title)}</p>
                  <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{pick(rec.summary)}</p>
                </div>
              ))}
              <Link to="/recommendations" className="btn-secondary w-full mt-2">
                <Lightbulb className="h-4 w-4 text-electric" />
                {t('common.viewRecommendations')}
              </Link>
            </div>
          )}
        </div>

        {/* Assessment History */}
        <div className="lg:col-span-6 card-surface p-6">
          <h3 className="text-base font-bold text-navy mb-4">
            {lang === 'mr' ? 'अलीकडील मूल्यांकन इतिहास' : 'Recent Assessment History'}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="pb-2.5 pr-3">{t('common.date')}</th>
                  <th className="pb-2.5 px-3">{t('common.score')}</th>
                  <th className="pb-2.5 px-3">{t('common.riskLevel')}</th>
                  <th className="pb-2.5 pl-3 text-right">{t('common.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((item) => {
                  const isSelected = item.id === activeAssessment.id;
                  return (
                    <tr
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-electric/5' : 'hover:bg-surface'
                      }`}
                    >
                      <td className="py-3 pr-3 text-xs font-semibold text-navy whitespace-nowrap">
                        {new Date(item.date).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                        {isSelected && (
                          <span className="ml-1.5 rounded bg-electric/15 px-1.5 py-0.5 text-[10px] font-bold text-electric">
                            Active
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 font-extrabold text-navy">{item.overallScore}%</td>
                      <td className="py-3 px-3">
                        <RiskBadge score={item.overallScore} size="xs" />
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            downloadSecurityReportPDF({
                              organization: user,
                              assessment: item,
                              isDemoMode,
                            });
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-electric hover:bg-electric/10"
                          title="Download PDF"
                        >
                          <FileDown className="h-3.5 w-3.5" />
                          PDF
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
