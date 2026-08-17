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

export interface IDataProvider {
  getSessions(): Promise<TelemetrySession[]> | TelemetrySession[];
  getSessionById(sessionId: string): Promise<TelemetrySession | null> | TelemetrySession | undefined;
}