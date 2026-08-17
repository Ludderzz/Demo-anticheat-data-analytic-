export interface GlossaryTerm {
  id: string;
  term: string;
  simpleDefinition: string;
  whyItMatters: string;
  minecraftExample: string;
  beginnerExplanation: string;
  technicalExplanation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
}

export const GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  cps: {
    id: 'cps',
    term: 'Clicks Per Second (CPS)',
    simpleDefinition: 'The number of times a player clicks their mouse button in a single second.',
    whyItMatters: 'Helps distinguish between normal human clicking, fast hardware clicking techniques, and automated software auto-clickers.',
    minecraftExample: 'A normal player might average 7–9 CPS with normal clicking, whereas an automated auto-clicker often locks onto an exact mathematical ceiling of 14.0 or 20.0 CPS with zero variance.',
    beginnerExplanation: 'How fast you are clicking your mouse every second.',
    technicalExplanation: 'Discrete mouse-down event frequency aggregated over rolling 1000ms sliding windows.',
    difficulty: 'Beginner'
  },
  reach: {
    id: 'reach',
    term: 'Attack Reach',
    simpleDefinition: 'The distance in blocks between the attacker and the target entity when a hit is registered.',
    whyItMatters: 'Vanilla Minecraft enforces a strict maximum combat reach limit of 3.0 blocks. Hits registered beyond this indicate unauthorized modification.',
    minecraftExample: 'If a player strikes an opponent consistently from 3.4 blocks away while moving backward, their reach calculation triggers an anomaly flag.',
    beginnerExplanation: 'How far away you can hit another player.',
    technicalExplanation: 'Euclidean distance calculation between attacker eye position and target bounding box intersection coordinates.',
    difficulty: 'Advanced'
  },
  rotationDelta: {
    id: 'rotationDelta',
    term: 'Rotation Delta',
    simpleDefinition: 'The rate of change in camera view angles (Yaw and Pitch) between game ticks.',
    whyItMatters: 'Identifies unnatural mouse movement snaps, aimbots, and spinbots that alter camera orientation instantaneously.',
    minecraftExample: 'When a player switches targets instantly without intermediate mouse panning frames, their rotation delta spikes far beyond human muscular limits.',
    beginnerExplanation: 'How fast your camera view snaps or turns around.',
    technicalExplanation: 'Absolute angular difference in degrees per 50ms client tick: DeltaYaw = |Yaw_t - Yaw_t-1|.',
    difficulty: 'Expert'
  },
  rls: {
    id: 'rls',
    term: 'Row Level Security (RLS)',
    simpleDefinition: 'A database security feature that restricts which rows users can see or modify based on their permissions.',
    whyItMatters: 'Ensures that sensitive player telemetry and analyst audit logs in Supabase can only be accessed by authorized staff members.',
    minecraftExample: 'A regular player connecting to the backend API cannot query other players confidential telemetry data because RLS policies block unauthorized access.',
    beginnerExplanation: 'A security guard at the database door making sure people only see data they are allowed to.',
    technicalExplanation: 'PostgreSQL policy expressions evaluated at query execution time to inject implicit WHERE clauses based on authenticated JWT claims.',
    difficulty: 'Advanced'
  },
  isolationForest: {
    id: 'isolationForest',
    term: 'Isolation Forest',
    simpleDefinition: 'An unsupervised machine learning algorithm designed to isolate anomalies rather than profiling normal data points.',
    whyItMatters: 'Extremely effective for detecting rare, novel cheat behaviours in high-dimensional telemetry without requiring pre-labeled training data.',
    minecraftExample: 'Out of thousands of legitimate players moving smoothly, an anomaly like a flight exploit or glide cheat gets isolated quickly in fewer decision tree splits.',
    beginnerExplanation: 'An algorithm that spots weird outliers by seeing how easy they are to separate from the normal crowd.',
    technicalExplanation: 'Ensemble of isolation trees where anomalies are isolated closer to the root of the tree due to shorter path lengths.',
    difficulty: 'Expert'
  }
};