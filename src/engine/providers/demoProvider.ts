export interface DemoTelemetrySession {
  sessionId: string;
  playerId: string;
  username: string;
  status: 'normal' | 'suspicious' | 'high_anomaly' | 'flagged';
  clickIntervals: number[];
  reachDistances: number[];
  rotationDeltas: number[];
  reactionTimes: number[];
  onGroundTicks: boolean[];
  timestamp: string;
}

export class DemoProvider {
  private mockSessions: DemoTelemetrySession[] = [
    {
      sessionId: 'sess-001',
      playerId: 'p-1',
      username: 'Steve_Legit',
      status: 'normal',
      clickIntervals: [95, 110, 85, 120, 105, 90, 100],
      reachDistances: [2.8, 2.9, 2.85, 2.9],
      rotationDeltas: [15.2, 22.0, 18.5, 12.1],
      reactionTimes: [190, 210, 185],
      onGroundTicks: [true, true, true, false, true],
      timestamp: '2026-08-17T14:30:00Z'
    },
    {
      sessionId: 'sess-002',
      playerId: 'p-2',
      username: 'AimbotNexus',
      status: 'flagged',
      clickIntervals: [50, 50, 50, 50, 50, 50],
      reachDistances: [3.45, 3.5, 3.42],
      rotationDeltas: [85.2, 90.0, 78.4],
      reactionTimes: [65, 70, 60],
      onGroundTicks: [true, true, false, true],
      timestamp: '2026-08-17T14:35:00Z'
    },
    {
      sessionId: 'sess-003',
      playerId: 'p-3',
      username: 'Alex_Pro',
      status: 'suspicious',
      clickIntervals: [88, 92, 85, 90, 87],
      reachDistances: [2.95, 2.9, 2.88],
      rotationDeltas: [38.5, 42.1, 35.0],
      reactionTimes: [140, 150, 145],
      onGroundTicks: [true, true, true, true],
      timestamp: '2026-08-17T14:40:00Z'
    }
  ];

  public getSessions(): DemoTelemetrySession[] {
    return this.mockSessions;
  }

  public getSessionById(sessionId: string): DemoTelemetrySession | undefined {
    return this.mockSessions.find(s => s.sessionId === sessionId);
  }
}