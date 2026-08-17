import React from 'react';
import { Shield, Database, Cpu, Layers, Lock, Server, CheckCircle2, Terminal } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ArchitecturePage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 py-10">
      {/* Header Banner */}
      <Card className="border-accentCyan/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accentCyan/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="inline-flex">
            <Badge variant="neutral">
              <Shield className="w-3 h-3" /> System Architecture
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
            AntiCheat Lab Architecture
          </h1>
          <p className="text-gray-400 max-w-3xl text-sm leading-relaxed">
            AntiCheat Lab is built on a strict <strong>Provider/Adapter pattern</strong>. The UI, analysis pipelines, and ML engines are decoupled from storage, allowing seamless switching between synthetic demo data and live production databases.
          </p>
        </div>
      </Card>

      {/* Pipeline Flow Diagram */}
      <Card>
        <h2 className="text-xl font-bold text-white font-mono flex items-center gap-2 mb-6">
          <Layers className="w-5 h-5 text-accentCyan" /> End-to-End Analysis Pipeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { title: 'Data Ingestion', sub: 'Provider Layer', color: 'text-accentCyan' },
            { title: 'Feature Eng.', sub: 'Cleaning & Metrics', color: 'text-accentBlue' },
            { title: 'Heuristic/ML', sub: 'Scoring Engine', color: 'text-warningYellow' },
            { title: 'Investigation', sub: 'Analyst Dashboard', color: 'text-safeGreen' },
          ].map((item, i) => (
            <div key={i} className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-2">
              <span className={`text-[10px] font-mono ${item.color}`}>0{i + 1}. {item.title.toUpperCase()}</span>
              <h3 className="font-semibold text-white text-sm">{item.sub}</h3>
            </div>
          ))}
        </div>
      </Card>

      {/* Provider Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-accentCyan/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              <Terminal className="w-5 h-5 text-accentCyan" /> Demo Provider
            </h3>
            <Badge variant="beginner">Active in Demo</Badge>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Runs 100% client-side. No infrastructure required.
          </p>
          <ul className="space-y-2 text-xs text-gray-300">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-safeGreen" /> Synthetic player generator</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-safeGreen" /> Interactive ML sandbox</li>
          </ul>
        </Card>

        <Card className="border-accentBlue/30">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
              <Database className="w-5 h-5 text-accentBlue" /> Production Provider
            </h3>
            <Badge variant="advanced">Enterprise Ready</Badge>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Secure, authenticated connection to PostgreSQL/Supabase.
          </p>
          <ul className="space-y-2 text-xs text-gray-300">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-safeGreen" /> RLS & Audit logging</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-safeGreen" /> Server-side secrets</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}