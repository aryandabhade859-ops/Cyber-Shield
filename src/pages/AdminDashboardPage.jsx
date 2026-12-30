import React, { useEffect, useMemo, useState } from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip as ChartTooltip,
  Legend,
} from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Building2,
  ClipboardCheck,
  Activity,
  AlertTriangle,
  Search,
  FileDown,
  ShieldAlert,
  RotateCcw,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { getRiskMeta } from '../utils/scoringEngine';
import { ASSESSMENT_CATEGORIES } from '../data/questions';
import { downloadSecurityReportPDF } from '../utils/pdfGenerator';
import RiskBadge from '../components/RiskBadge';
import LoadingSpinner from '../components/LoadingSpinner';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, ChartTooltip, Legend);

export default function AdminDashboardPage() {
  const { fetchAdminData, isDemoMode, resetDemoData } = useAuth();
  const { lang, pick } = useLanguage();
  const { showToast } = useToast();

  const [data, setData] = useState({ organizations: [], assessments: [] });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetchAdminData();
        if (active) setData(res);
      } catch (err) {
        showToast(err.message || 'Unable to load admin metrics.', 'error');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [fetchAdminData, showToast]);

  const orgRows = useMemo(() => {
    const nonAdmins = data.organizations.filter((o) => o.role !== 'admin');
    return nonAdmins.map((org) => {
      const orgAssessments = data.assessments
        .filter((a) => a.orgId === org.id)
        .sort((a, b) => new Date(b.date) - new Date(a.date));
      const latest = orgAssessments[0] || null;
      return {
        ...org,
        assessmentCount: orgAssessments.length,
        latest,
        latestScore: latest ? latest.overallScore : null,
        riskMeta: latest ? getRiskMeta(latest.overallScore) : null,
      };
    });
  }, [data]);

  const stats = useMemo(() => {
    const assessed = orgRows.filter((r) => r.latestScore !== null);
    const avgScore =
      assessed.length > 0
        ? Math.round(assessed.reduce((sum, r) => sum + r.latestScore, 0) / assessed.length)
        : 0;
    const highRiskCount = assessed.filter((r) => r.latestScore < 60).length;

    const distribution = { good: 0, moderate: 0, high: 0, critical: 0 };
    assessed.forEach((r) => {
      distribution[r.riskMeta.key] += 1;
    });

    const categoryAverages = ASSESSMENT_CATEGORIES.map((cat) => {
      const vals = assessed
        .map((r) => r.latest?.categoryScores?.find((c) => c.id === cat.id)?.score)
        .filter((v) => typeof v === 'number');
      const avg = vals.length > 0 ? Math.round(vals.reduce((s, v) => s + v, 0) / vals.length) : 0;
      return { id: cat.id, label: pick(cat.shortLabel), avg, color: cat.color };
    });

    return {
      totalOrgs: orgRows.length,
      totalAssessments: data.assessments.length,
      avgScore,
      highRiskCount,
      distribution,
      categoryAverages,
    };
  }, [orgRows, data.assessments.length, pick]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orgRows.filter((r) => {
      if (riskFilter === 'at_risk' && (r.latestScore === null || r.latestScore >= 60)) return false;
      if (riskFilter === 'good' && (r.latestScore === null || r.latestScore < 80)) return false;
      if (riskFilter === 'moderate' && (r.latestScore === null || r.latestScore < 60 || r.latestScore >= 80)) return false;
      if (!q) return true;
      return `${r.name} ${r.type} ${r.email} ${r.contactPerson || ''} ${r.location || ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [orgRows, search, riskFilter]);

  if (loading) return <LoadingSpinner label="Loading admin analytics..." />;

  const doughnutData = {
    labels: ['Good (80–100)', 'Moderate (60–79)', 'High Risk (40–59)', 'Critical (0–39)'],
    datasets: [
      {
        data: [
          stats.distribution.good,
          stats.distribution.moderate,
          stats.distribution.high,
          stats.distribution.critical,
        ],
        backgroundColor: ['#10B981', '#F59E0B', '#F97316', '#EF4444'],
        borderWidth: 2,
        borderColor: '#FFFFFF',
      },
    ],
  };

  const categoryBarData = {
    labels: stats.categoryAverages.map((c) => c.label),
    datasets: [
      {
        label: lang === 'mr' ? 'सरासरी गुण (%)' : 'Average Score (%)',
        data: stats.categoryAverages.map((c) => c.avg),
        backgroundColor: '#2196F3CC',
        borderColor: '#2196F3',
        borderWidth: 2,
        borderRadius: 8,
        maxBarThickness: 48,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy text-cyanbrand px-3 py-1 text-xs font-bold">
            <ShieldAlert className="h-3.5 w-3.5" />
            RBAC Protected • Admin Console
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
            {lang === 'mr' ? 'प्रशासकीय सुरक्षा डॅशबोर्ड' : 'Administrator Analytics Dashboard'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'mr'
              ? 'सर्व नोंदणीकृत एनजीओ आणि स्थानिक व्यवसायांची एकत्रित आकडेवारी.'
              : 'Aggregate readiness overview across registered NGOs and small local businesses.'}
          </p>
        </div>

        {isDemoMode && (
          <button
            type="button"
            onClick={() => {
              resetDemoData();
              showToast('Demo dataset reset to defaults.', 'info');
            }}
            className="btn-secondary shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: lang === 'mr' ? 'नोंदणीकृत संस्था' : 'Total Organizations',
            value: stats.totalOrgs,
            icon: Building2,
            cls: 'bg-blue-50 text-electric',
          },
          {
            label: lang === 'mr' ? 'पूर्ण मूल्यांकने' : 'Completed Assessments',
            value: stats.totalAssessments,
            icon: ClipboardCheck,
            cls: 'bg-cyan-50 text-cyanbrand-dark',
          },
          {
            label: lang === 'mr' ? 'सरासरी सुरक्षा गुण' : 'Average Security Score',
            value: `${stats.avgScore}%`,
            icon: Activity,
            cls: 'bg-emerald-50 text-emerald-600',
          },
          {
            label: lang === 'mr' ? 'उच्च-धोका संस्था' : 'High / Critical Risk Orgs',
            value: stats.highRiskCount,
            icon: AlertTriangle,
            cls: 'bg-red-50 text-red-600',
          },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="card-surface p-5">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.cls} mb-3`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-navy">{kpi.value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{kpi.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 card-surface p-6">
          <h3 className="text-base font-bold text-navy mb-1">
            {lang === 'mr' ? 'धोका पातळी वितरण' : 'Risk Level Distribution'}
          </h3>
          <p className="text-xs text-slate-500 mb-4">Latest score per registered organization</p>
          <div className="h-64 flex items-center justify-center">
            <Doughnut
              data={doughnutData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                cutout: '64%',
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } } },
              }}
            />
          </div>
        </div>

        <div className="lg:col-span-7 card-surface p-6">
          <h3 className="text-base font-bold text-navy mb-1">
            {lang === 'mr' ? 'श्रेणीनिहाय सरासरी गुण' : 'Category-Wise Average Scores'}
          </h3>
          <p className="text-xs text-slate-500 mb-4">Identifies the most common security gaps across the community</p>
          <div className="h-64">
            <Bar
              data={categoryBarData}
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

      {/* Organizations Table */}
      <div className="card-surface p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
          <h3 className="text-base font-bold text-navy">
            {lang === 'mr' ? 'नोंदणीकृत संस्थांची यादी' : 'Registered Organizations'} ({filteredRows.length})
          </h3>
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search organization..."
                className="input-field pl-9 !py-1.5 w-52 text-xs"
              />
            </div>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="input-field !py-1.5 w-auto text-xs font-semibold"
            >
              <option value="all">All Risk Levels</option>
              <option value="at_risk">High &amp; Critical (&lt;60)</option>
              <option value="moderate">Moderate (60–79)</option>
              <option value="good">Good (80–100)</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                <th className="pb-3 pr-3">Organization</th>
                <th className="pb-3 px-3">Type</th>
                <th className="pb-3 px-3">Contact</th>
                <th className="pb-3 px-3">Assessments</th>
                <th className="pb-3 px-3">Latest Score</th>
                <th className="pb-3 px-3">Risk Level</th>
                <th className="pb-3 pl-3 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRows.map((row) => (
                <tr key={row.id} className="hover:bg-surface/60 transition-colors">
                  <td className="py-3 pr-3">
                    <p className="font-bold text-navy">{row.name}</p>
                    <p className="text-[11px] text-slate-500">{row.email}</p>
                  </td>
                  <td className="py-3 px-3">
                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {row.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-600">
                    {row.contactPerson || '—'}
                    <span className="block text-[10px] text-slate-400">{row.employees} staff</span>
                  </td>
                  <td className="py-3 px-3 font-semibold text-navy">{row.assessmentCount}</td>
                  <td className="py-3 px-3 font-extrabold text-navy">
                    {row.latestScore !== null ? `${row.latestScore}%` : '—'}
                  </td>
                  <td className="py-3 px-3">
                    {row.latestScore !== null ? (
                      <RiskBadge score={row.latestScore} size="xs" />
                    ) : (
                      <span className="text-xs text-slate-400">Not assessed</span>
                    )}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    {row.latest ? (
                      <button
                        type="button"
                        onClick={() =>
                          downloadSecurityReportPDF({
                            organization: row,
                            assessment: row.latest,
                            isDemoMode,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-electric hover:bg-electric/10"
                      >
                        <FileDown className="h-3.5 w-3.5" />
                        PDF
                      </button>
                    ) : (
                      <span className="text-xs text-slate-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-sm text-slate-500">
                    No organizations match your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
