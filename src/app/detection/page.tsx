'use client';

import React, { useState } from 'react';
import { ShieldAlert, Search, Filter, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface DetectionPattern {
  id: string;
  name: string;
  category: 'Combat' | 'Movement' | 'Automation' | 'Network';
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  confidence: number;
  dataRequired: string[];
  description: string;
  signals: string[];
  falsePositives: string[];
}

const DETECTION_PATTERNS: DetectionPattern[] = [
  {
    id: 'autoclicker',
    name: 'AutoClicker / Macro',
    category: 'Automation',
    difficulty: 'Intermediate',
    confidence: 92,
    dataRequired: ['Attack Timestamps', 'CPS', 'Click Intervals (ms)'],
    description: 'Detects automated clicking devices or software macros that produce unnatural click consistency or superhuman CPS rates.',
    signals: [
      'Standard deviation of click intervals near 0ms',
      'Constant CPS exceeding human physical limits (>14 CPS sustained)',
      'Lack of natural micro-fatigue slowdowns during long combat sessions'
    ],
    falsePositives: [
      'Butterfly clicking or drag-clicking hardware techniques',
      'High-performance gaming mice with debounce time adjustments',
      'Macro profiles legally permitted on specific input devices'
    ]
  },
  {
    id: 'reach',
    name: 'Extended Reach',
    category: 'Combat',
    difficulty: 'Advanced',
    confidence: 85,
    dataRequired: ['Player Position', 'Target Position', 'Attack Event', 'Ping'],
    description: 'Identifies combat hits registered at distances beyond the vanilla Minecraft attack reach limit (3.0 blocks).',
    signals: [
      'Repeated successful hits landed at 3.1 to 3.5 blocks distance',
      'Inconsistent correlation between target bounding box and hit packet timing',
      'Anomalous distance spikes during high-speed movement'
    ],
    falsePositives: [
      'High server latency / ping desynchronisation (player appears further than they are)',
      'Player hitboxes affected by server-side interpolation and lag compensation',
      'Diagonal movement velocity compounding distance calculations'
    ]
  },
  {
    id: 'killaura',
    name: 'KillAura / Aim Assist',
    category: 'Combat',
    difficulty: 'Expert',
    confidence: 78,
    dataRequired: ['View Angles (Yaw/Pitch)', 'Rotation Deltas', 'Target Entities', 'Attack Timestamps'],
    description: 'Detects automated multi-target attacks and instantaneous view angle snaps that bypass normal human mouse movement limitations.',
    signals: [
      'Instantaneous view angle changes (rotation snaps) between targets',
      'Attacking entities directly behind the player without visual line-of-sight tracking',
      'Perfect 360-degree hit distribution with constant angular velocity'
    ],
    falsePositives: [
      'High DPI mouse settings combined with fast manual sensitivity panning',
      'Spectator mode or replay bugged packet delivery',
      'Legitimate high-sensitivity lookarounds during panic or sudden ambushes'
    ]
  },
  {
    id: 'flight',
    name: 'Flight / Hover / Glide',
    category: 'Movement',
    difficulty: 'Intermediate',
    confidence: 95,
    dataRequired: ['Y-Velocity', 'OnGround Status', 'Gravity Ticks', 'Position Deltas'],
    description: 'Identifies unauthorized vertical movement suspension, custom gravity manipulation, or gliding without elytra/potions.',
    signals: [
      'Y-velocity remaining constant or positive over multiple consecutive air ticks',
      'Absence of natural downward acceleration due to gravity',
      'Hovering in mid-air without vertical bobbing or jump fatigue'
    ],
    falsePositives: [
      'Server-side lag spikes causing packet batch delivery and rubberbanding',
      'Legitimate Elytra flight or wind charge momentum mechanics',
      'Climbing scaffolding, ladders, or interacting with bubble columns'
    ]
  }
];

export default function DetectionPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Combat', 'Movement', 'Automation', 'Network'];

  const filteredPatterns = DETECTION_PATTERNS.filter(pattern => {
    const matchesSearch = pattern.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pattern.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || pattern.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDifficultyBadgeVariant = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'beginner';
      case 'Intermediate': return 'intermediate';
      case 'Advanced': return 'advanced';
      case 'Expert': return 'expert';
      default: return 'neutral';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
      {/* Header */}
      <Card className="border-accentCyan/20">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex">
              <Badge variant="neutral">
                <ShieldAlert className="w-3.5 h-3.5" /> Cheat Pattern Database
              </Badge>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
              Detection Methodologies
            </h1>
            <p className="text-gray-400 text-sm max-w-2xl">
              Explore how anti-cheat systems isolate combat automation, movement anomalies, and packet manipulation while accounting for false positives and network latency.
            </p>
          </div>
        </div>
      </Card>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search detection signatures..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-cardBg border border-cardBorder rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-accentCyan font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-gray-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'bg-accentCyan text-darkBg font-bold'
                  : 'bg-cardBg border border-cardBorder text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Detection Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPatterns.map((pattern) => (
          <Card key={pattern.id} className="flex flex-col justify-between space-y-6 hover:border-accentCyan/40 transition-all">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-accentCyan uppercase tracking-wider">{pattern.category}</span>
                  <h3 className="text-xl font-bold text-white font-mono mt-1">{pattern.name}</h3>
                </div>
                <Badge variant={getDifficultyBadgeVariant(pattern.difficulty)}>
                  {pattern.difficulty}
                </Badge>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                {pattern.description}
              </p>

              {/* Required Data */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-gray-400">Data Required:</span>
                <div className="flex flex-wrap gap-1.5">
                  {pattern.dataRequired.map((data, idx) => (
                    <span key={idx} className="bg-darkBg border border-cardBorder px-2 py-0.5 rounded text-[11px] font-mono text-gray-300">
                      {data}
                    </span>
                  ))}
                </div>
              </div>

              {/* Signals */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-warningYellow flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Detectable Signals:
                </span>
                <ul className="space-y-1 text-xs text-gray-300">
                  {pattern.signals.map((signal, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-accentCyan mt-0.5">•</span> {signal}
                    </li>
                  ))}
                </ul>
              </div>

              {/* False Positives */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-dangerRed flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Common False Positives:
                </span>
                <ul className="space-y-1 text-xs text-gray-400">
                  {pattern.falsePositives.map((fp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-500 mt-0.5">•</span> {fp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-cardBorder flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">Base Confidence Model</span>
              <span className="text-safeGreen font-bold">{pattern.confidence}% Accuracy Rating</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}