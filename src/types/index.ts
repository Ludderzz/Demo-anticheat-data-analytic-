export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export interface ConceptExplanation {
  id: string;
  term: string;
  simpleDefinition: string;
  whyItMatters: string;
  minecraftExample: string;
  beginnerExplanation: string;
  technicalExplanation: string;
  difficulty: DifficultyLevel;
}

export interface RoadmapTopicItem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  completed: boolean;
}

export interface RoadmapLevel {
  level: number;
  title: string;
  description: string;
  topics: RoadmapTopicItem[];
}

export interface TelemetrySession {
  sessionId: string;
  playerId: string;
  username: string;
  clickIntervals: number[];
  reachDistances: number[];
  rotationDeltas: number[];
  reactionTimes: number[];
  onGroundTicks: boolean[];
  timestamp: string;
}

export interface RiskSignal {
  id: string;
  name: string;
  weight: number;
  confidence: number;
  description: string;
  observedValue: string | number;
  threshold: string | number;
}

export interface ScoringResult {
  overallScore: number;
  status: 'normal' | 'suspicious' | 'high_anomaly' | 'flagged';
  breakdown: {
    combat: string;
    movement: string;
    automation: string;
    network: string;
    mlModel: string;
  };
}

export interface IDataProvider {
  getSessions(): Promise<TelemetrySession[]> | TelemetrySession[];
  getSessionById(sessionId: string): Promise<TelemetrySession | null> | TelemetrySession | undefined;
}