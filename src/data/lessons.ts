export interface LessonSection {
  heading: string;
  content: string;
  codeSnippet?: string;
}

export interface Lesson {
  id: string;
  level: number;
  title: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  quizPrompt: string;
}

export const LESSONS_DATA: Record<string, Lesson> = {
  'py-basics': {
    id: 'py-basics',
    level: 1,
    title: 'Python Syntax & Data Structures for Telemetry',
    summary: 'Learn how to ingest, structure, and manipulate raw player telemetry data using Python dictionaries, lists, and basic loops.',
    objectives: [
      'Understand Python core data structures (lists, dicts)',
      'Parse raw JSON telemetry logs efficiently',
      'Iterate through player sessions to extract metrics'
    ],
    sections: [
      {
        heading: 'Introduction to Telemetry Dictionaries',
        content: 'When collecting anti-cheat logs from game servers, data usually arrives as structured JSON or dictionaries. Knowing how to access nested keys safely is essential for analysis.',
        codeSnippet: `session_log = {
    "player_uuid": "a1b2-c3d4-e5f6",
    "username": "Steve_Legit",
    "combat_metrics": {
        "cps": 9.2,
        "hits_landed": 45,
        "misses": 12
    }
}

# Safely extract CPS
cps = session_log.get("combat_metrics", {}).get("cps", 0.0)
print(f"Player CPS: {cps}")`
      },
      {
        heading: 'Filtering Lists of Player Events',
        content: 'Analyzing high-frequency attack events requires filtering lists based on specific thresholds, such as isolating clicks exceeding normal human speeds.'
      }
    ],
    quizPrompt: 'What built-in dictionary method allows you to safely retrieve a key without throwing a KeyError if the key is missing?'
  },
  'stats-desc': {
    id: 'stats-desc',
    level: 1,
    title: 'Descriptive Statistics: Mean, Median, and Variance',
    summary: 'Master statistical foundations used to identify abnormal player behavior, including calculating mean click intervals and variance.',
    objectives: [
      'Calculate arithmetic mean and median for event intervals',
      'Understand standard deviation and variance in click consistency',
      'Identify outliers using interquartile range (IQR)'
    ],
    sections: [
      {
        heading: 'Why Variance Matters in Click Detection',
        content: 'Human click intervals naturally fluctuate due to muscle fatigue and tactile feedback. Auto-clickers produce click intervals with a standard deviation near 0ms.',
        codeSnippet: `import statistics

# Click intervals in milliseconds
human_intervals = [95, 110, 85, 120, 105, 90]
macro_intervals = [50, 50, 50, 50, 50, 50]

print("Human StdDev:", statistics.stdev(human_intervals))
print("Macro StdDev:", statistics.stdev(macro_intervals)) # Close to 0`
      }
    ],
    quizPrompt: 'What does a standard deviation of 0.0ms across 1,000 recorded click intervals strongly indicate?'
  },
  'pandas-intro': {
    id: 'pandas-intro',
    level: 2,
    title: 'DataFrames & Telemetry Aggregation with pandas',
    summary: 'Leverage the pandas library to clean, group, and aggregate large datasets of player movement and combat logs.',
    objectives: [
      'Load CSV and JSON telemetry logs into pandas DataFrames',
      'Group data by player UUID to calculate session averages',
      'Handle missing values and anomalous NaN timestamps'
    ],
    sections: [
      {
        heading: 'Grouping and Aggregating Combat Metrics',
        content: 'pandas allows you to quickly group attack events by player session and compute summary statistics like mean reach and max CPS.',
        codeSnippet: `import pandas as pd

df = pd.read_csv('telemetry_logs.csv')

# Group by session and find average reach
summary = df.groupby('session_id').agg({
    'reach_distance': 'mean',
    'cps': 'max',
    'rotation_delta': 'std'
}).reset_index()

print(summary.head())`
      }
    ],
    quizPrompt: 'Which pandas function is used to combine rows that share the same value in a specific column?'
  },
  'mc-movement': {
    id: 'mc-movement',
    level: 3,
    title: 'Minecraft Movement Physics & Air Ticks',
    summary: 'Understand vanilla Minecraft velocity calculations, gravity acceleration, friction, and how flight cheats disrupt tick sequences.',
    objectives: [
      'Calculate expected Y-velocity changes under vanilla gravity',
      'Detect mid-air floating and unauthorized glide anomalies',
      'Account for server lag and rubberbanding rubber-check packets'
    ],
    sections: [
      {
        heading: 'Gravity and Velocity Ticks',
        content: 'In vanilla Minecraft, every player tick in the air reduces Y-velocity by 0.08 and applies a drag multiplier of 0.98. Flight cheats bypass this math.',
        codeSnippet: `def simulate_gravity(current_y_vel, on_ground):
    if on_ground:
        return 0.0
    # Vanilla gravity tick update
    next_vel = (current_y_vel - 0.08) * 0.98
    return next_vel`
      }
    ],
    quizPrompt: 'What is the standard vertical acceleration (gravity penalty) applied to a player per tick in vanilla Minecraft air?'
  }
};