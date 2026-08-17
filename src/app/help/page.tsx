'use client';

import React from 'react';
import { HelpCircle, ShieldAlert, Cpu, Activity, BookOpen, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function HelpPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-10">
      {/* Header */}
      <Card className="border-accentCyan/30">
        <div className="space-y-4">
          <div className="inline-flex">
            <Badge variant="neutral">
              <HelpCircle className="w-3.5 h-3.5" /> Documentation & Glossary
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
            Argus Engine Reference Guide
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Understand how Project Argus intercepts packets, analyzes behavioral telemetry, and calculates risk scores to flag automated exploits in real time.
          </p>
        </div>
      </Card>

      {/* Risk Score Tiers */}
      <Card>
        <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-4">
          <ShieldAlert className="w-5 h-5 text-warningYellow" /> Risk Score Tiers & Statuses
        </h2>
        <div className="space-y-4 text-sm text-gray-300">
          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-white">NORMAL (0 – 24 pts)</span>
              <Badge variant="safe">SAFE</Badge>
            </div>
            <p className="text-xs text-gray-400">Player telemetry matches organic human input variance. No active exploit signatures detected.</p>
          </div>

          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-white">SUSPICIOUS (25 – 49 pts)</span>
              <Badge variant="warning">WARNING</Badge>
            </div>
            <p className="text-xs text-gray-400">Slight anomalies observed in click rates or movement deltas. Recommended for passive logging.</p>
          </div>

          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-mono font-bold text-white">HIGH ANOMALY / FLAGGED (50+ pts)</span>
              <Badge variant="danger">DANGER</Badge>
            </div>
            <p className="text-xs text-gray-400">Multiple heuristic thresholds violated (e.g., constant click intervals, extended reach, or instant angle snaps). Requires manual review.</p>
          </div>
        </div>
      </Card>

      {/* Core Detection Heuristics */}
      <Card>
        <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-4">
          <Cpu className="w-5 h-5 text-accentCyan" /> Core Detection Modules
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
            <h3 className="font-bold text-white text-sm">AutoClicker / CPS Check</h3>
            <p className="text-gray-400 leading-relaxed font-sans">
              Analyzes millisecond intervals between consecutive clicks. Detects non-human consistency (uniform delays) characteristic of external macro tools.
            </p>
          </div>

          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
            <h3 className="font-bold text-white text-sm">Reach Distance Check</h3>
            <p className="text-gray-400 leading-relaxed font-sans">
              Measures server-side player interaction distance against standard vanilla limits (3.0 blocks). Flags extended attack ranges.
            </p>
          </div>

          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
            <h3 className="font-bold text-white text-sm">Killaura / Angle Snap Check</h3>
            <p className="text-gray-400 leading-relaxed font-sans">
              Monitors view rotation deltas per tick. Detects unnatural instantaneous angle changes that bypass physiological human turning constraints.
            </p>
          </div>

          <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
            <h3 className="font-bold text-white text-sm">Telemetry Pipeline</h3>
            <p className="text-gray-400 leading-relaxed font-sans">
              Ingests raw NMS packets, validates schema structures, handles missing telemetry values, and runs statistical model inference in under 2ms.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}