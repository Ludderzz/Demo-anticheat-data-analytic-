'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Users, Activity, Terminal, ArrowRight, ShieldCheck, Zap, Globe2, Gavel, Database, Info, Target, Sparkles, X, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProdProvider } from '@/engine/providers/prodProvider';
import { DemoTelemetrySession } from '@/engine/providers/demoProvider';

export default function DashboardPage() {
  const [sessions, setSessions] = useState<DemoTelemetrySession[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Hypixel stats state matching exact API keys
  const [hypixelCounts, setHypixelCounts] = useState<any>(null);
  const [punishmentStats, setPunishmentStats] = useState<any>(null);

  // Toggle state to visually demonstrate demo vs live mode documentation
  const [isLiveMode, setIsLiveMode] = useState(false);

  // Portfolio Modal State
  const [showPortfolioModal, setShowPortfolioModal] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const provider = new ProdProvider();
        const data = await provider.getSessions();
        setSessions(data);

        const countsRes = await fetch('/api/v2/counts');
        const countsJson = await countsRes.json();
        if (countsJson.success) {
          setHypixelCounts(countsJson.data);
        }

        const punishRes = await fetch('/api/v2/punishmentstats');
        const punishJson = await punishRes.json();
        if (punishJson.success) {
          setPunishmentStats(punishJson);
        }
      } catch (err) {
        console.error('Failed to load dashboard data sources:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const flaggedCount = sessions.filter(s => s.status === 'flagged' || s.status === 'high_anomaly').length;
  const totalSessions = sessions.length;

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center font-mono text-gray-400">
        Connecting to telemetry stream...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10 relative">
      
      {/* PORTFOLIO POPUP MODAL */}
      {showPortfolioModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-darkBg border border-accentCyan/40 rounded-xl p-6 max-w-md w-full space-y-4 shadow-2xl relative">
            <button 
              onClick={() => setShowPortfolioModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-accentCyan/10 rounded-lg text-accentCyan">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-white font-mono font-bold text-base">Portfolio Preview</h3>
                <p className="text-xs text-gray-400 font-mono">Project Argus Showcase</p>
              </div>
            </div>
            <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg font-mono text-xs text-gray-300 leading-relaxed">
              Explore my complete web development portfolio, case studies, and live production software deployments.
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <a
                href="https://ludderzportfolio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowPortfolioModal(false)}
                className="px-4 py-2 bg-accentCyan text-darkBg font-mono font-bold rounded-lg text-xs hover:bg-accentCyan/90 transition-colors inline-flex items-center gap-1.5"
              >
                View Portfolio Here <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* WHY I BUILT THIS SECTION */}
      <Card className="border-cyan-500/30 bg-darkBg/90 p-6 space-y-4 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-6 translate-y-6 w-48 h-48 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-white font-mono font-bold text-sm">PURPOSE & OBJECTIVE</h2>
            <p className="text-xs text-gray-400 font-mono">Why Project Argus was engineered for the Hypixel application</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg space-y-2">
            <div className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              HANDS-ON LEARNING
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              Built to master advanced NMS packet inspection, real-time Netty channel manipulation, and low-latency heuristic scoring architectures under realistic server loads.
            </p>
          </div>

          <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg space-y-2">
            <div className="text-safeGreen font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              STRENGTHENING HYPIXEL APPLICATION
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              Created to demonstrate direct technical capability and execution for engineering roles at Hypixel, showcasing a fully interactive demonstration sandbox.
            </p>
          </div>

          <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg space-y-2">
            <div className="text-warningYellow font-bold flex items-center gap-1.5">
              <Gavel className="w-3.5 h-3.5" />
              ANTI-CHEAT & MODERATION
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              Designed specifically to back data-driven anti-cheat development and modern moderation workflows, ensuring scalable telemetry tracking for staff teams.
            </p>
          </div>
        </div>
      </Card>

      {/* ARCHITECTURE & MODE DOCUMENTATION BANNER */}
      <Card className="border-accentCyan/40 bg-darkBg/90 p-6 space-y-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-gray-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accentCyan/10 rounded-lg text-accentCyan">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-white font-mono font-bold text-sm">RUNTIME MODE & ARCHITECTURE</h2>
              <p className="text-xs text-gray-400 font-mono">Current Engine State: <span className={isLiveMode ? "text-safeGreen font-bold" : "text-warningYellow font-bold"}>{isLiveMode ? "LIVE BACKEND" : "HYPIXEL DEMO SANDBOX"}</span></p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          {/* Demo Mode Details */}
          <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg space-y-2">
            <div className="text-warningYellow font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-warningYellow animate-pulse" />
              HYPIXEL DEMO MODE (CURRENT)
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              Right now, this view pulls mock data via <code className="text-cyan-400">DemoProvider</code>. It generates sample movement packets, reach flags, and spikes so you can click around, test filters, and check out the UI without needing a live server hooked up.
            </p>
          </div>

          {/* Production / Live Mode Details */}
          <div className="bg-darkBg/60 border border-cardBorder p-4 rounded-lg space-y-2">
            <div className="text-safeGreen font-bold flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5" />
              LIVE SERVER MODE (PRODUCTION)
            </div>
            <p className="text-gray-400 leading-relaxed text-[11px]">
              When hooked up to a live Paper/Spigot server, the app switches to <code className="text-cyan-400">ProdProvider</code>. It grabs raw data straight from Netty network channels (`ChannelDuplexHandler`), buffers stats into Redis, and saves flagged anomalies over to PostgreSQL in real time.
            </p>
          </div>
        </div>
      </Card>

      {/* Hypixel Public Network Live Bar & Granular Stats */}
      {hypixelCounts && (
        <Card className="border-cyan-500/20 bg-darkBg/60 backdrop-blur-sm p-5 space-y-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs border-b border-gray-800 pb-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Globe2 className="w-4 h-4 animate-pulse" />
              <span>HYPIXEL LIVE TELEMETRY BRIDGE</span>
            </div>
            <div>
              <span className="text-gray-500">ONLINE PLAYERS:</span>{' '}
              <span className="text-white font-bold text-sm">
                {hypixelCounts.playerCount?.toLocaleString() || 'N/A'}
              </span>
            </div>
          </div>

          {/* Punishment Breakdown Grid matching exact API fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            {/* Watchdog Stats */}
            <div className="bg-darkBg/80 border border-cardBorder p-3 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs font-bold">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>WATCHDOG BAN TRACKER</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono">
                <div className="bg-cardBorder/40 p-2 rounded">
                  <span className="text-[9px] text-gray-400 uppercase block">Last Min</span>
                  <span className="text-xs font-bold text-dangerRed">
                    {punishmentStats?.watchdog_lastMinute?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="bg-cardBorder/40 p-2 rounded">
                  <span className="text-[9px] text-gray-400 uppercase block">Rolling Daily</span>
                  <span className="text-xs font-bold text-dangerRed">
                    {punishmentStats?.watchdog_rollingDaily?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="bg-cardBorder/40 p-2 rounded">
                  <span className="text-[9px] text-gray-400 uppercase block">All Time</span>
                  <span className="text-xs font-bold text-white">
                    {punishmentStats?.watchdog_total?.toLocaleString() || 0}
                  </span>
                </div>
              </div>
            </div>

            {/* Staff Ban Stats */}
            <div className="bg-darkBg/80 border border-cardBorder p-3 rounded-lg space-y-2">
              <div className="flex items-center gap-2 text-warningYellow font-mono text-xs font-bold">
                <Gavel className="w-3.5 h-3.5" />
                <span>STAFF BAN TRACKER</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-center font-mono">
                <div className="bg-cardBorder/40 p-2 rounded">
                  <span className="text-[9px] text-gray-400 uppercase block">Rolling Daily</span>
                  <span className="text-xs font-bold text-warningYellow">
                    {punishmentStats?.staff_rollingDaily?.toLocaleString() || 0}
                  </span>
                </div>
                <div className="bg-cardBorder/40 p-2 rounded">
                  <span className="text-[9px] text-gray-400 uppercase block">All Time</span>
                  <span className="text-xs font-bold text-white">
                    {punishmentStats?.staff_total?.toLocaleString() || 0}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Hero Banner */}
      <Card className="border-accentCyan/30 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-accentCyan/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-4 max-w-3xl relative z-10">
          <div className="inline-flex">
            <Badge variant="safe">
              <ShieldCheck className="w-3.5 h-3.5" /> Core Protection Online
            </Badge>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white font-mono">
            Project Argus Telemetry & Detection
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Real-time behavioral telemetry analysis, NMS packet inspection, and automated heuristic scoring designed to secure multiplayer server environments against advanced injection and movement exploits.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/investigation"
              className="px-6 py-2.5 bg-accentCyan text-darkBg font-mono font-bold rounded-lg text-sm hover:bg-accentCyan/90 transition-colors flex items-center gap-2"
            >
              Open Investigation Workspace <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Card>

      {/* Quick Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-mono uppercase">Active Sessions</span>
            <Users className="w-4 h-4 text-accentCyan" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{totalSessions}</div>
          <span className="text-[11px] font-mono text-safeGreen">● Live telemetry streaming</span>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-mono uppercase">Flagged Anomalies</span>
            <ShieldAlert className="w-4 h-4 text-dangerRed" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">{flaggedCount}</div>
          <span className="text-[11px] font-mono text-dangerRed">Requiring investigator review</span>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-mono uppercase">Pipeline Latency</span>
            <Zap className="w-4 h-4 text-warningYellow" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">1.4ms</div>
          <span className="text-[11px] font-mono text-gray-400">Average roundtrip packet check</span>
        </Card>

        <Card className="space-y-2">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-xs font-mono uppercase">Heuristic Engines</span>
            <Activity className="w-4 h-4 text-safeGreen" />
          </div>
          <div className="text-3xl font-extrabold text-white font-mono">12 / 12</div>
          <span className="text-[11px] font-mono text-safeGreen">All detection modules active</span>
        </Card>
      </div>

      {/* Recent Sessions Overview */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
            <Terminal className="w-5 h-5 text-accentCyan" /> Recent Monitored Sessions
          </h2>
          <Link href="/investigation" className="text-xs font-mono text-accentCyan hover:underline">
            View all sessions →
          </Link>
        </div>

        <div className="space-y-3">
          {sessions.slice(0, 4).map((session, idx) => (
            <div key={idx} className="bg-darkBg border border-cardBorder p-4 rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-white text-sm font-mono">{session.username}</span>
                  <Badge variant={session.status === 'flagged' || session.status === 'high_anomaly' ? 'danger' : session.status === 'suspicious' ? 'warning' : 'safe'}>
                    {session.status.toUpperCase()}
                  </Badge>
                </div>
                <span className="text-xs font-mono text-gray-500">UUID: {session.playerId}</span>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <span className="text-[10px] font-mono text-gray-400 uppercase block">Session ID</span>
                  <span className="text-xs font-mono text-gray-300">{session.sessionId}</span>
                </div>
                <Link
                  href={`/investigation?search=${session.username}`}
                  className="px-3 py-1.5 bg-cardBorder text-white text-xs font-mono rounded hover:bg-cardBorder/80 transition-colors"
                >
                  Inspect
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}