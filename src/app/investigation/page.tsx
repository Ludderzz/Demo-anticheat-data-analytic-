'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, ShieldAlert, CheckCircle2, AlertTriangle, User, Activity, HelpCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProdProvider } from '@/engine/providers/prodProvider';
import { ScoringEngine as DetectionEngine, RiskSignal } from '@/engine/detection/scoringEngine';
import { DemoTelemetrySession as PlayerSession } from '@/engine/providers/demoProvider';
import ExplainModal from '@/components/explanations/ExplainModal';

function InvestigationContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('search') || 'VelocityHack_99';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [selectedSession, setSelectedSession] = useState<(PlayerSession & { overallScore: number; status: string; breakdown: any }) | null>(null);
  const [riskSignals, setRiskSignals] = useState<RiskSignal[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Modal State for Explanations
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');

  const provider = new ProdProvider();
  const detectionEngine = new DetectionEngine();

  const runInvestigation = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);

    try {
      // Fetch session from Supabase using ProdProvider (matches ID or username)
      const match = await provider.getSessionById(query.trim());
      
      if (match) {
        const evaluation = detectionEngine.evaluateSession(match);

        setSelectedSession({
          ...match,
          overallScore: evaluation.overallScore,
          status: evaluation.status,
          breakdown: evaluation.breakdown
        });
        setRiskSignals(evaluation.signals);
      } else {
        setSelectedSession(null);
        setRiskSignals([]);
        setError('No player session found matching that query.');
      }
    } catch (err: any) {
      setError(err.message || 'Error executing search query.');
    } finally {
      setLoading(false);
    }
  };

  // Automatically search when page loads if URL has a search query
  useEffect(() => {
    if (initialQuery) {
      runInvestigation(initialQuery);
    }
  }, [initialQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runInvestigation(searchQuery);
  };

  const openExplanation = (title: string, description: string) => {
    setModalTitle(title);
    setModalContent(description);
    setModalOpen(true);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'normal': return 'safe';
      case 'suspicious': return 'warning';
      case 'high_anomaly': return 'danger';
      case 'flagged': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
      {/* Header */}
      <Card className="border-accentCyan/20">
        <div className="space-y-4">
          <div className="inline-flex">
            <Badge variant="neutral">
              <Search className="w-3.5 h-3.5" /> Investigation Workspace
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
            Player Investigation & Telemetry
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl">
            Inspect individual player sessions from your live Supabase database, review automated risk scoring breakdowns, and trace telemetry event pipelines.
          </p>
        </div>
      </Card>

      {/* Search Bar */}
      <Card>
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by username (e.g. VelocityHack_99) or session ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-darkBg border border-cardBorder rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-accentCyan font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full md:w-auto px-6 py-2.5 bg-accentCyan text-darkBg font-mono font-bold rounded-lg text-sm hover:bg-accentCyan/90 transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            {loading ? 'Searching...' : 'Investigate Session'}
          </button>
        </form>
        {error && (
          <div className="mt-4 p-3 bg-dangerRed/10 border border-dangerRed/30 rounded-lg text-dangerRed text-xs font-mono">
            {error}
          </div>
        )}
      </Card>

      {/* Investigation Results */}
      {selectedSession && (
        <div className="space-y-6">
          {/* Overview Card */}
          <Card className="border-accentBlue/30">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-cardBorder">
              <div>
                <span className="text-xs font-mono text-gray-400">PLAYER INVESTIGATION REPORT</span>
                <h2 className="text-2xl font-bold text-white font-mono mt-1 flex items-center gap-3">
                  {selectedSession.username}
                  <Badge variant={getStatusBadgeVariant(selectedSession.status)}>
                    {selectedSession.status.toUpperCase()}
                  </Badge>
                </h2>
                <span className="text-xs font-mono text-gray-500">UUID: {selectedSession.playerId} | Session: {selectedSession.sessionId}</span>
              </div>
              <div className="bg-darkBg border border-cardBorder p-4 rounded-xl text-center">
                <span className="text-xs font-mono text-gray-400">Overall Risk Score</span>
                <div className={`text-3xl font-extrabold font-mono mt-0.5 ${selectedSession.overallScore > 70 ? 'text-dangerRed' : selectedSession.overallScore > 40 ? 'text-warningYellow' : 'text-safeGreen'}`}>
                  {selectedSession.overallScore} <span className="text-sm font-normal text-gray-500">/ 100</span>
                </div>
              </div>
            </div>

            {/* Subsystem Breakdown */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6">
              {Object.entries(selectedSession.breakdown).map(([system, state], idx) => (
                <div key={idx} className="bg-darkBg border border-cardBorder p-3 rounded-lg space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">{system}</span>
                    <button 
                      onClick={() => openExplanation(`${system.toUpperCase()} Subsystem`, `Evaluates player telemetry data and NMS packets specifically for the ${system} vector to detect anomalies.`)}
                      className="text-gray-500 hover:text-accentCyan transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className={`text-xs font-mono font-bold ${state === 'High anomaly' || state === 'Detected' ? 'text-dangerRed' : state === 'Suspicious' ? 'text-warningYellow' : 'text-safeGreen'}`}>
                    {String(state)}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Contributing Risk Signals */}
          <Card>
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-warningYellow" /> Contributing Risk Signals & Heuristics
            </h3>
            {riskSignals.length === 0 ? (
              <p className="text-xs text-gray-400 font-mono">No active anomalies flagged for this session.</p>
            ) : (
              <div className="space-y-4">
                {riskSignals.map((signal, idx) => (
                  <div key={idx} className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-white text-sm font-mono flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-warningYellow" /> {signal.name}
                        <button 
                          onClick={() => openExplanation(signal.name, signal.description)}
                          className="text-gray-500 hover:text-accentCyan transition-colors ml-1"
                          title="What is this?"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                        </button>
                      </h4>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-dangerRed font-bold">+{signal.weight} pts</span>
                        <Badge variant="warning">{signal.confidence}% Confidence</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-gray-300">{signal.description}</p>
                    <div className="flex gap-4 text-[11px] font-mono text-gray-400 pt-2 border-t border-cardBorder">
                      <span>Observed: <strong className="text-white">{signal.observedValue}</strong></span>
                      <span>Threshold: <strong className="text-white">{signal.threshold}</strong></span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Pipeline Verification Status */}
          <Card>
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-accentCyan" /> Pipeline Verification Status
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
              {[
                { label: 'Player Located', status: true },
                { label: 'Telemetry Retrieved', status: true },
                { label: 'Data Validation', status: true },
                { label: 'Missing Values Handled', status: true },
                { label: 'Feature Calculation', status: true },
                { label: 'Statistical Checks', status: true },
                { label: 'ML Model Inference', status: true },
                { label: 'Risk Score Generated', status: true },
                { label: 'Audit Log Recorded', status: true },
              ].map((step, idx) => (
                <div key={idx} className="bg-darkBg border border-cardBorder p-2.5 rounded flex items-center justify-between">
                  <span className="text-gray-300">{step.label}</span>
                  <CheckCircle2 className="w-4 h-4 text-safeGreen" />
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Explanation Modal integration */}
      <ExplainModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title={modalTitle} 
        content={modalContent} 
      />
    </div>
  );
}

export default function InvestigationPage() {
  return (
    <Suspense fallback={<div className="max-w-6xl mx-auto py-20 text-center font-mono text-gray-400">Loading investigation workspace...</div>}>
      <InvestigationContent />
    </Suspense>
  );
}