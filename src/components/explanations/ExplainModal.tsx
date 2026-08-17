'use client';

import React from 'react';
import { HelpCircle, X, Shield, BookOpen } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface ExplainModalProps {
  isOpen: boolean;
  onClose: () => void;
  term?: string;
  simpleDefinition?: string;
  whyItMatters?: string;
  minecraftExample?: string;
  beginnerExplanation?: string;
  technicalExplanation?: string;
  title?: string;
  content?: string;
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export default function ExplainModal({
  isOpen,
  onClose,
  term,
  simpleDefinition,
  whyItMatters,
  minecraftExample,
  beginnerExplanation,
  technicalExplanation,
  title,
  content,
  difficulty = 'Beginner'
}: ExplainModalProps) {
  if (!isOpen) return null;

  // Fallback to title/content if specific concept props weren't provided
  const displayTerm = term || title || 'Concept Breakdown';
  const displaySimple = simpleDefinition || content || 'Detailed telemetry information and signal breakdown.';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-darkBg/80 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card className="border-accentCyan/40 space-y-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-cardBorder">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-accentCyan">CONCEPT BREAKDOWN</span>
                <Badge variant={getDifficultyVariant(difficulty)}>{difficulty}</Badge>
              </div>
              <h3 className="text-2xl font-bold text-white font-mono">{displayTerm}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-cardBorder transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content Sections */}
          <div className="space-y-4 text-sm">
            {/* Simple Definition / General Content */}
            <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
              <span className="text-xs font-mono text-accentCyan flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" /> What is it?
              </span>
              <p className="text-gray-200 leading-relaxed">{displaySimple}</p>
            </div>

            {/* Why it Matters (if provided) */}
            {whyItMatters && (
              <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
                <span className="text-xs font-mono text-warningYellow flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Why does it matter for anti-cheat?
                </span>
                <p className="text-gray-300 leading-relaxed">{whyItMatters}</p>
              </div>
            )}

            {/* Minecraft Example (if provided) */}
            {minecraftExample && (
              <div className="bg-darkBg border border-cardBorder p-4 rounded-lg space-y-1">
                <span className="text-xs font-mono text-safeGreen flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" /> Minecraft Example
                </span>
                <p className="text-gray-300 leading-relaxed">{minecraftExample}</p>
              </div>
            )}

            {/* Beginner vs Technical Explanation (if provided) */}
            {(beginnerExplanation || technicalExplanation) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {beginnerExplanation && (
                  <div className="bg-darkBg/50 border border-cardBorder p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] font-mono text-gray-400 uppercase">Beginner Explanation</span>
                    <p className="text-xs text-gray-300 leading-normal">{beginnerExplanation}</p>
                  </div>
                )}
                {technicalExplanation && (
                  <div className="bg-darkBg/50 border border-cardBorder p-3.5 rounded-lg space-y-1">
                    <span className="text-[10px] font-mono text-accentBlue uppercase">Technical Explanation</span>
                    <p className="text-xs font-mono text-gray-300 leading-normal">{technicalExplanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-cardBorder flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-accentCyan text-darkBg font-mono font-bold rounded-lg text-xs hover:bg-accentCyan/90 transition-colors"
            >
              Got It
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}