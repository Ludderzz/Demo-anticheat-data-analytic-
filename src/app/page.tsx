'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShieldAlert, Users, Activity, Terminal, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProdProvider } from '@/engine/providers/prodProvider';
import { DemoTelemetrySession } from '@/engine/providers/demoProvider';

export default function DashboardPage() {
  const [sessions, setSessions] = useState<DemoTelemetrySession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSessions() {
      try {
        const provider = new ProdProvider();
        const data = await provider.getSessions();
        setSessions(data);
      } catch (err) {
        console.error('Failed to load production telemetry sessions:', err);
      } finally {
        setLoading(false);
      }
    }
    loadSessions();
  }, []);

  const flaggedCount = sessions.filter(s => s.status === 'flagged' || s.status === 'high_anomaly').length;
  const totalSessions = sessions.length;

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto py-20 text-center font-mono text-gray-400">
        Establishing secure stream to telemetry database...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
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