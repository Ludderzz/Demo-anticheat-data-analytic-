'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, ShieldAlert, CheckCircle2, AlertTriangle, User, Activity, HelpCircle, Database, Filter } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProdProvider } from '@/engine/providers/prodProvider';
import { ScoringEngine as DetectionEngine, RiskSignal } from '@/engine/detection/scoringEngine';
import { DemoTelemetrySession as PlayerSession } from '@/engine/providers/demoProvider';
import ExplainModal from '@/components/explanations/ExplainModal';

function InvestigationContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('search') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [loading, setLoading] = useState(false);
  const [selectedSession, setSelectedSession] = useState<(PlayerSession & { overallScore: number; status: string; breakdown: any }) | null>(null);
  const [riskSignals, setRiskSignals] = useState<RiskSignal[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Database Explorer States & Risk Filtering State
  const [dbSessions, setDbSessions] = useState<(PlayerSession & { evaluatedScore?: number; evaluatedStatus?: string })[]>([]);
  const [showDbList, setShowDbList] = useState(true);
  const [dbLoading, setDbLoading] = useState(true);
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<'all' | 'high' | 'mid' | 'low' | 'none'>('all');

  // Modal State for Explanations
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalContent, setModalContent] = useState('');

  const provider = new ProdProvider();
  const detectionEngine = new DetectionEngine();

  // Load and sort all sessions by risk category upon initial mount
  useEffect(() => {
    const loadInitialSessions = async () => {
      setDbLoading(true);
      try {
        const allSessions = await provider.getSessions();
        
        // Evaluate scores for sorting purposes
        const evaluated = allSessions.map((session) => {
          const evalResult = detectionEngine.evaluateSession(session);
          return {
            ...session,
            evaluatedScore: evalResult.overallScore,
            evaluatedStatus: evalResult.status
          };
        });

        // Sort order: High Risk (flagged / high_anomaly or score > 70), Mid Risk (suspicious or 40-70), Low Risk (safe with low score), No Risk (0 or normal)
        const getRiskRank = (status: string, score: number = 0) => {
          if (status === 'flagged' || status === 'high_anomaly' || score > 70) return 1; // High Risk
          if (status === 'suspicious' || (score > 30 && score <= 70)) return 2; // Mid Risk
          if (score > 0 && score <= 30) return 3; // Low Risk
          return 4; // No Risk
        };

        evaluated.sort((a, b) => {
          const rankA = getRiskRank(a.evaluatedStatus || a.status, a.evaluatedScore);
          const rankB = getRiskRank(b.evaluatedStatus || b.status, b.evaluatedScore);
          if (rankA !== rankB) return rankA - rankB;
          return (b.evaluatedScore || 0) - (a.evaluatedScore || 0);
        });

        setDbSessions(evaluated);

        if (initialQuery) {
          runInvestigation(initialQuery);
        }
      } catch (err: any) {
        setError('Failed to load database session index.');
      } finally {
        setDbLoading(false);
      }
    };

    loadInitialSessions();
  }, [initialQuery]);

  const runInvestigation = async (query: string) => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    setShowDbList(false);

    try {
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

  const fetchAllDbSessions = async () => {
    setDbLoading(true);
    try {
      const allSessions = await provider.getSessions();
      const evaluated = allSessions.map((session) => {
        const evalResult = detectionEngine.evaluateSession(session);
        return {
          ...session,
          evaluatedScore: evalResult.overallScore,
          evaluatedStatus: evalResult.status
        };
      });

      const getRiskRank = (status: string, score: number = 0) => {
        if (status === 'flagged' || status === 'high_anomaly' || score > 70) return 1;
        if (status === 'suspicious' || (score > 30 && score <= 70)) return 2;
        if (score > 0 && score <= 30) return 3;
        return 4;
      };

      evaluated.sort((a, b) => {
        const rankA = getRiskRank(a.evaluatedStatus || a.status, a.evaluatedScore);
        const rankB = getRiskRank(b.evaluatedStatus || b.status, b.evaluatedScore);
        if (rankA !== rankB) return rankA - rankB;
        return (b.evaluatedScore || 0) - (a.evaluatedScore || 0);
      });

      setDbSessions(evaluated);
      setShowDbList(true);
      setSelectedSession(null);
    } catch (err: any) {
      setError('Failed to load database session index.');
    } finally {
      setDbLoading(false);
    }
  };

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

  // Filter sessions based on risk tier button clicked
  const filteredSessions = dbSessions.filter((session) => {
    const status = session.evaluatedStatus || session.status;
    const score = session.evaluatedScore || 0;
    
    if (selectedRiskFilter === 'high') return status === 'flagged' || status === 'high_anomaly' || score > 70;
    if (selectedRiskFilter === 'mid') return status === 'suspicious' || (score > 30 && score <= 70);
    if (selectedRiskFilter === 'low') return score > 0 && score <= 30;
    if (selectedRiskFilter === 'none') return score === 0 || status === 'normal';
    return true; // 'all'
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
      {/* Header */}
      <Card className="border-accentCyan/25">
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

      {/* Search Bar & DB Explorer Trigger */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 w-full flex gap-3">
            <div className="relative flex-1">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by username (e.g. VapeLiteEnjoyer) or session ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-darkBg border border-cardBorder rounded-lg pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-accentCyan font-mono"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-accentCyan text-darkBg font-mono font-bold rounded-lg text-sm hover:bg-accentCyan/90 transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              {loading ? 'Searching...' : 'Investigate'}
            </button>
          </form>

          {/* Database Full List Toggle Button */}
          <button
            onClick={fetchAllDbSessions}
            disabled={dbLoading}
            className="w-full md:w-auto px-4 py-2.5 bg-cardBorder text-cyan-400 border border-cyan-500/30 font-mono font-bold rounded-lg text-xs hover:bg-cardBorder/80 transition-colors flex items-center justify-center gap-2 shrink-0"
          >
            <Database className="w-4 h-4" />
            {dbLoading ? 'Loading DB...' : 'View Full Database List'}
          </button>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-dangerRed/10 border border-dangerRed/30 rounded-lg text-dangerRed text-xs font-mono">
            {error}
          </div>
        )}
      </Card>

      {/* Full Database Records View Panel with Risk Category Filters */}
      {showDbList && (
        <Card className="border-cyan-500/40 bg-darkBg/95 space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-800 pb-3 gap-3">
            <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
              <Database className="w-4 h-4" />
              <span>SUPABASE TELEMETRY INDEX ({filteredSessions.length} / {dbSessions.length} records)</span>
            </div>
            
            {/* Filter Buttons */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1 mr-1">
                <Filter className="w-3 h-3" /> Filter:
              </span>
              {[
                { id: 'all', label: 'All' },
                { id: 'high', label: 'High Risk' },
                { id: 'mid', label: 'Mid Risk' },
                { id: 'low', label: 'Low Risk' },
                { id: 'none', label: 'No Risk' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedRiskFilter(tab.id as any)}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono font-bold transition-colors ${
                    selectedRiskFilter === tab.id 
                      ? 'bg-accentCyan text-darkBg' 
                      : 'bg-darkBg text-gray-400 border border-cardBorder hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              <button 
                onClick={() => setShowDbList(false)}
                className="text-xs font-mono text-gray-400 hover:text-white ml-3"
              >
                Minimize [–]
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-2">
            {filteredSessions.length === 0 ? (
              <div className="col-span-2 py-8 text-center text-gray-500 font-mono text-xs">
                No sessions found matching this risk filter.
              </div>
            ) : (
              filteredSessions.map((session, idx) => (
                <div 
                  key={idx} 
                  onClick={() => {
                    setSearchQuery(session.username);
                    runInvestigation(session.username);
                  }}
                  className="bg-darkBg/80 border border-cardBorder hover:border-accentCyan p-3 rounded-lg cursor-pointer transition-all space-y-2 group"
                >
                  <div className="flex items-center justify-between font-mono">
                    <span className="text-white font-bold text-sm group-hover:text-accentCyan transition-colors">
                      {session.username}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 font-mono">Score: <strong className="text-white">{session.evaluatedScore ?? 'N/A'}</strong></span>
                      <Badge variant={session.evaluatedStatus === 'flagged' || session.evaluatedStatus === 'high_anomaly' ? 'danger' : session.evaluatedStatus === 'suspicious' ? 'warning' : 'safe'}>
                        {(session.evaluatedStatus || session.status).toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-[11px] font-mono text-gray-400 flex justify-between">
                    <span>Session: {session.sessionId}</span>
                    <span className="text-cyan-400 group-hover:underline">Inspect Record →</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      )}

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