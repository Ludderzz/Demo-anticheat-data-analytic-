import { DemoTelemetrySession } from '../providers/demoProvider';

export interface RiskSignal {
  name: string;
  weight: number;
  confidence: number;
  description: string;
  observedValue: string | number;
  threshold: string | number;
}

export interface EvaluationResult {
  overallScore: number;
  status: 'normal' | 'suspicious' | 'high_anomaly' | 'flagged';
  breakdown: Record<string, string>;
  signals: RiskSignal[];
}

export class ScoringEngine {
  public evaluateSession(session: DemoTelemetrySession): EvaluationResult {
    const signals: RiskSignal[] = [];
    let score = 0;

    // Check click intervals for automation (AutoClicker check)
    const isClickConstant = session.clickIntervals.length > 2 && 
      session.clickIntervals.every(val => val === session.clickIntervals[0]);
    
    if (isClickConstant) {
      score += 45;
      signals.push({
        name: 'Constant Click Interval (AutoClicker)',
        weight: 45,
        confidence: 98,
        description: 'Detected uniform millisecond delays between consecutive clicks, indicating external automation.',
        observedValue: `${session.clickIntervals[0]}ms uniform`,
        threshold: '> 15ms variance'
      });
    }

    // Check reach distances
    const maxReach = Math.max(...(session.reachDistances.length ? session.reachDistances : [0]));
    if (maxReach > 3.0) {
      score += 35;
      signals.push({
        name: 'Extended Reach Distance',
        weight: 35,
        confidence: 92,
        description: 'Player interaction packet recorded reach distance exceeding standard server limits.',
        observedValue: `${maxReach} blocks`,
        threshold: '3.0 blocks'
      });
    }

    // Check rotation deltas (Killaura / Angle check)
    const maxRotation = Math.max(...(session.rotationDeltas.length ? session.rotationDeltas : [0]));
    if (maxRotation > 70) {
      score += 30;
      signals.push({
        name: 'Instant Angle Snap (Killaura)',
        weight: 30,
        confidence: 89,
        description: 'View angle delta per tick exceeds physiological human rotation limits.',
        observedValue: `${maxRotation}°/tick`,
        threshold: '60°/tick'
      });
    }

    const overallScore = Math.min(score, 100);
    let status: 'normal' | 'suspicious' | 'high_anomaly' | 'flagged' = 'normal';
    if (overallScore >= 75) status = 'flagged';
    else if (overallScore >= 50) status = 'high_anomaly';
    else if (overallScore >= 25) status = 'suspicious';

    return {
      overallScore,
      status,
      breakdown: {
        combat: overallScore > 40 ? 'Detected' : 'Normal',
        movement: maxReach > 3.0 ? 'Suspicious' : 'Normal',
        packet: 'Normal',
        heuristics: signals.length > 0 ? 'Active Signals' : 'Clean',
        mlModel: overallScore > 50 ? 'High anomaly' : 'Normal'
      },
      signals
    };
  }
}