'use client';

import React, { useState } from 'react';
import { Cpu, Sliders, AlertTriangle, CheckCircle2, RefreshCw, BarChart3, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface SyntheticPlayerRecord {
  id: string;
  username: string;
  cps: number;
  reach: number;
  rotationDelta: number;
  reactionMs: number;
  profile: 'Legitimate' | 'Suspicious' | 'Bot / Macro';
}

const INITIAL_DATASET: SyntheticPlayerRecord[] = [
  { id: '1', username: 'Steve_Legit', cps: 8.2, reach: 2.9, rotationDelta: 22.0, reactionMs: 190, profile: 'Legitimate' },
  { id: '2', username: 'Alex_Pro', cps: 11.4, reach: 3.0, rotationDelta: 38.5, reactionMs: 140, profile: 'Legitimate' },
  { id: '3', username: 'AimbotNexus', cps: 14.8, reach: 3.18, rotationDelta: 85.2, reactionMs: 65, profile: 'Bot / Macro' },
  { id: '4', username: 'BlockHit99', cps: 9.1, reach: 2.85, rotationDelta: 18.2, reactionMs: 210, profile: 'Legitimate' },
  { id: '5', username: 'MacroMaster', cps: 15.0, reach: 3.12, rotationDelta: 42.0, reactionMs: 80, profile: 'Bot / Macro' },
  { id: '6', username: 'LaggyPvPer', cps: 7.5, reach: 3.35, rotationDelta: 25.0, reactionMs: 280, profile: 'Suspicious' },
];

export default function PlaygroundPage() {
  const [selectedFeature, setSelectedFeature] = useState<'cps' | 'reach' | 'rotationDelta' | 'reactionMs'>('cps');
  const [algorithm, setAlgorithm] = useState<'Isolation Forest' | 'Z-Score Threshold' | 'Logistic Regression'>('Isolation Forest');
  const [threshold, setThreshold] = useState<number>(12.0);
  const [dataset, setDataset] = useState<SyntheticPlayerRecord[]>(INITIAL_DATASET);

  // Regenerate dataset with slight randomization
  const handleRegenerate = () => {
    const randomized = INITIAL_DATASET.map(p => ({
      ...p,
      cps: Number((p.cps + (Math.random() * 1.2 - 0.6)).toFixed(1)),
      reach: Number((p.reach + (Math.random() * 0.1 - 0.05)).toFixed(2)),
    }));
    setDataset(randomized);
  };

  // Calculate anomaly scores based on selected feature and threshold
  const evaluatedResults = dataset.map(player => {
    let score = 0;
    let reason = '';

    if (selectedFeature === 'cps') {
      score = player.cps > threshold ? Math.min(Math.round((player.cps / 15) * 100), 98) : Math.round((player.cps / 20) * 30);
      reason = player.cps > threshold ? `CPS (${player.cps}) exceeds threshold (${threshold})` : 'CPS within normal human limits';
    } else if (selectedFeature === 'reach') {
      score = player.reach > 3.0 ? Math.min(Math.round(((player.reach - 2.8) / 0.5) * 100), 95) : 15;
      reason = player.reach > 3.0 ? `Reach distance (${player.reach} blocks) exceeds vanilla limit (3.0)` : 'Reach distance is within standard bounds';
    } else if (selectedFeature === 'rotationDelta') {
      score = player.rotationDelta > 50 ? 92 : 20;
      reason = player.rotationDelta > 50 ? `High angular rotation delta (${player.rotationDelta}°/tick)` : 'Smooth camera rotation detected';
    } else {
      score = player.reactionMs < 90 ? 88 : 15;
      reason = player.reactionMs < 90 ? `Superhuman reaction time (${player.reactionMs}ms)` : 'Normal human reaction time';
    }

    return { ...player, score, reason };
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
      {/* Header */}
      <Card className="border-accentCyan/20">
        <div className="space-y-4">
          <div className="inline-flex">
            <Badge variant="neutral">
              <Cpu className="w-3.5 h-3.5" /> Machine Learning & Feature Playground
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
            Interactive ML Sandbox
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl">
            Experiment with synthetic player datasets, adjust anomaly detection thresholds, and test machine learning algorithms in real-time.
          </p>
        </div>
      </Card>

      {/* Control Panel */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature Selector */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">Target Feature</label>
            <select
              value={selectedFeature}
              onChange={(e) => setSelectedFeature(e.target.value as any)}
              className="w-full bg-darkBg border border-cardBorder rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-accentCyan"
            >
              <option value="cps">Clicks Per Second (CPS)</option>
              <option value="reach">Attack Reach (Blocks)</option>
              <option value="rotationDelta">Rotation Delta (°/tick)</option>
              <option value="reactionMs">Reaction Time (ms)</option>
            </select>
          </div>

          {/* Algorithm Selector */}
          <div className="space-y-2">
            <label className="text-xs font-mono text-gray-400">Detection Algorithm</label>
            <select
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as any)}
              className="w-full bg-darkBg border border-cardBorder rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-accentCyan"
            >
              <option value="Isolation Forest">Isolation Forest (Unsupervised)</option>
              <option value="Z-Score Threshold">Z-Score Thresholding</option>
              <option value="Logistic Regression">Logistic Regression (Supervised)</option>
            </select>
          </div>

          {/* Threshold Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-400">Sensitivity Threshold</span>
              <span className="text-accentCyan font-bold">{threshold}</span>
            </div>
            <input
              type="range"
              min="5"
              max="15"
              step="0.5"
              value={threshold}
              onChange={(e) => setThreshold(parseFloat(e.target.value))}
              className="w-full accent-accentCyan cursor-pointer"
            />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-cardBorder flex justify-between items-center">
          <span className="text-xs font-mono text-gray-400">Active Model: <strong className="text-white">{algorithm}</strong></span>
          <button
            onClick={handleRegenerate}
            className="px-4 py-2 bg-darkBg border border-cardBorder text-accentCyan hover:border-accentCyan/50 rounded-lg text-xs font-mono flex items-center gap-2 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Regenerate Synthetic Dataset
          </button>
        </div>
      </Card>

      {/* Dataset & Results Table */}
      <Card>
        <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-4">
          <BarChart3 className="w-5 h-5 text-accentCyan" /> Live Anomaly Evaluation
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-cardBorder text-xs font-mono text-gray-400">
                <th className="py-3 px-4">Player</th>
                <th className="py-3 px-4">CPS</th>
                <th className="py-3 px-4">Reach</th>
                <th className="py-3 px-4">Rotation Delta</th>
                <th className="py-3 px-4">Reaction</th>
                <th className="py-3 px-4">Model Anomaly Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cardBorder text-sm font-mono">
              {evaluatedResults.map((player) => (
                <tr key={player.id} className="hover:bg-darkBg/50 transition-colors">
                  <td className="py-3 px-4 font-bold text-white flex items-center gap-2">
                    {player.username}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${player.profile === 'Bot / Macro' ? 'bg-dangerRed/10 text-dangerRed' : 'bg-safeGreen/10 text-safeGreen'}`}>
                      {player.profile}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{player.cps}</td>
                  <td className="py-3 px-4 text-gray-300">{player.reach}</td>
                  <td className="py-3 px-4 text-gray-300">{player.rotationDelta}°</td>
                  <td className="py-3 px-4 text-gray-300">{player.reactionMs}ms</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-cardBorder h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all duration-300 ${player.score > 70 ? 'bg-dangerRed' : player.score > 40 ? 'bg-warningYellow' : 'bg-safeGreen'}`}
                          style={{ width: `${player.score}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold ${player.score > 70 ? 'text-dangerRed' : player.score > 40 ? 'text-warningYellow' : 'text-safeGreen'}`}>
                        {player.score}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}