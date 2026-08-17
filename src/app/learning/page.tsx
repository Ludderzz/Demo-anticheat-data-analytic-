'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Circle, Trophy, ArrowRight, Sparkles, Terminal, BarChart2, Shield, Cpu } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface RoadmapTopicItem {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  completed: boolean;
}

interface RoadmapLevel {
  level: number;
  title: string;
  description: string;
  topics: RoadmapTopicItem[];
}

const INITIAL_ROADMAP: RoadmapLevel[] = [
  {
    level: 1,
    title: 'Foundations',
    description: 'Master core programming logic, data structures, and basic descriptive statistics.',
    topics: [
      { id: 'py-basics', title: 'Python syntax & data structures', difficulty: 'Beginner', completed: true },
      { id: 'stats-desc', title: 'Mean, median, mode, and range', difficulty: 'Beginner', completed: true },
      { id: 'git-flow', title: 'Version control & workspace setup', difficulty: 'Beginner', completed: false }
    ]
  },
  {
    level: 2,
    title: 'Data Analysis & Cleaning',
    description: 'Transform raw telemetry into clean datasets using pandas and SQL queries.',
    topics: [
      { id: 'pandas-intro', title: 'DataFrames, filtering, and aggregation with pandas', difficulty: 'Intermediate', completed: false },
      { id: 'sql-telemetry', title: 'Writing efficient SQL queries for attack events', difficulty: 'Intermediate', completed: false },
      { id: 'data-cleaning', title: 'Handling missing timestamps and jitter outliers', difficulty: 'Intermediate', completed: false }
    ]
  },
  {
    level: 3,
    title: 'Minecraft Behavior',
    description: 'Understand vanilla movement physics, combat intervals, and network packet mechanics.',
    topics: [
      { id: 'mc-movement', title: 'Velocity, gravity, friction, and air movement ticks', difficulty: 'Intermediate', completed: false },
      { id: 'mc-combat', title: 'CPS consistency, hit timing, and reach boundaries', difficulty: 'Intermediate', completed: false },
      { id: 'mc-network', title: 'Ping, jitter, desynchronisation, and packet order', difficulty: 'Advanced', completed: false }
    ]
  },
  {
    level: 4,
    title: 'Detection Methodologies',
    description: 'Build heuristic detection rules, feature engineering pipelines, and risk scoring layers.',
    topics: [
      { id: 'feature-eng', title: 'Turning raw timestamps into variance and deviation metrics', difficulty: 'Advanced', completed: false },
      { id: 'z-score-rules', title: 'Thresholding vs Z-score anomaly detection', difficulty: 'Advanced', completed: false },
      { id: 'risk-scoring', title: 'Transparent multi-signal confidence scoring', difficulty: 'Advanced', completed: false }
    ]
  },
  {
    level: 5,
    title: 'Machine Learning',
    description: 'Apply supervised and unsupervised algorithms to isolate automated behavior.',
    topics: [
      { id: 'ml-fundamentals', title: 'Datasets, features, labels, and overfitting prevention', difficulty: 'Advanced', completed: false },
      { id: 'isolation-forest', title: 'Using Isolation Forests for outlier identification', difficulty: 'Expert', completed: false },
      { id: 'model-eval', title: 'Precision, recall, F1 score, and false-positive reduction', difficulty: 'Expert', completed: false }
    ]
  },
  {
    level: 6,
    title: 'Production & Architecture',
    description: 'Deploy secure, scalable anti-cheat pipelines with Supabase, RLS, and audit logging.',
    topics: [
      { id: 'provider-pattern', title: 'Implementing the Data Provider / Adapter pattern', difficulty: 'Expert', completed: false },
      { id: 'security-rls', title: 'Row Level Security and server-side secret management', difficulty: 'Expert', completed: false },
      { id: 'audit-logging', title: 'Production observability and analyst compliance', difficulty: 'Expert', completed: false }
    ]
  }
];

export default function LearningPage() {
  const [roadmap, setRoadmap] = useState<RoadmapLevel[]>(INITIAL_ROADMAP);

  // Load progress from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('anticheat_roadmap_progress');
    if (saved) {
      try {
        setRoadmap(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved progress', e);
      }
    }
  }, []);

  const toggleTopic = (levelIndex: number, topicId: string) => {
    const updated = roadmap.map((lvl, lIdx) => {
      if (lIdx !== levelIndex) return lvl;
      return {
        ...lvl,
        topics: lvl.topics.map(t => t.id === topicId ? { ...t, completed: !t.completed } : t)
      };
    });
    setRoadmap(updated);
    localStorage.setItem('anticheat_roadmap_progress', JSON.stringify(updated));
  };

  // Calculate overall progress percentage
  const totalTopics = roadmap.reduce((acc, lvl) => acc + lvl.topics.length, 0);
  const completedTopics = roadmap.reduce((acc, lvl) => acc + lvl.topics.filter(t => t.completed).length, 0);
  const progressPercentage = Math.round((completedTopics / totalTopics) * 100);

  const getDifficultyVariant = (diff: string) => {
    switch (diff) {
      case 'Beginner': return 'beginner';
      case 'Intermediate': return 'intermediate';
      case 'Advanced': return 'advanced';
      case 'Expert': return 'expert';
      default: return 'neutral';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 py-10">
      {/* Header & Overall Progress */}
      <Card className="border-accentCyan/20">
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex">
                <Badge variant="neutral">
                  <BookOpen className="w-3.5 h-3.5" /> Interactive Learning Curriculum
                </Badge>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white font-mono">
                Anti-Cheat Developer Roadmap
              </h1>
              <p className="text-gray-400 text-sm max-w-2xl">
                Master data analysis, statistics, Minecraft movement mechanics, and machine learning step-by-step. Mark topics as completed to track your progress.
              </p>
            </div>
            <div className="bg-darkBg border border-cardBorder p-4 rounded-xl text-center min-w-[200px]">
              <span className="text-xs font-mono text-gray-400 flex items-center justify-center gap-1.5 mb-1">
                <Trophy className="w-3.5 h-3.5 text-warningYellow" /> Overall Progress
              </span>
              <div className="text-3xl font-extrabold text-accentCyan font-mono">
                {progressPercentage}%
              </div>
              <div className="w-full bg-cardBorder h-2 rounded-full mt-2 overflow-hidden">
                <div 
                  className="bg-accentCyan h-full transition-all duration-500" 
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Quick Access Reference Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { title: 'Statistics Guide', icon: BarChart2, color: 'text-accentCyan', desc: 'Mean, StdDev, Z-scores' },
          { title: 'Python Snippets', icon: Terminal, color: 'text-accentBlue', desc: 'pandas & NumPy cheat sheets' },
          { title: 'Detection DB', icon: Shield, color: 'text-warningYellow', desc: 'Signatures & false positives' },
          { title: 'ML Playground', icon: Cpu, color: 'text-safeGreen', desc: 'Experiment with fake data' },
        ].map((card, i) => {
          const Icon = card.icon;
          return (
            <Card key={i} className="hover:border-accentCyan/40 transition-all cursor-pointer p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Icon className={`w-4 h-4 ${card.color}`} />
                <h3 className="font-bold text-white text-sm font-mono">{card.title}</h3>
              </div>
              <p className="text-xs text-gray-400">{card.desc}</p>
            </Card>
          );
        })}
      </div>

      {/* Roadmap Levels */}
      <div className="space-y-6">
        {roadmap.map((level, levelIdx) => (
          <Card key={level.level} className="border-cardBorder">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-cardBorder">
                <div>
                  <span className="text-xs font-mono text-accentCyan">LEVEL 0{level.level}</span>
                  <h2 className="text-xl font-bold text-white font-mono">{level.title}</h2>
                  <p className="text-xs text-gray-400 mt-0.5">{level.description}</p>
                </div>
                <span className="text-xs font-mono text-gray-500">
                  {level.topics.filter(t => t.completed).length} / {level.topics.length} completed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {level.topics.map((topic) => (
                  <div
                    key={topic.id}
                    onClick={() => toggleTopic(levelIdx, topic.id)}
                    className={`p-3.5 rounded-lg border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                      topic.completed
                        ? 'bg-safeGreen/5 border-safeGreen/30 text-white'
                        : 'bg-darkBg border-cardBorder text-gray-300 hover:border-accentCyan/40'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono font-medium leading-relaxed">
                        {topic.title}
                      </div>
                      <Badge variant={getDifficultyVariant(topic.difficulty)}>
                        {topic.difficulty}
                      </Badge>
                    </div>
                    <div className="shrink-0 mt-0.5">
                      {topic.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-safeGreen" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}