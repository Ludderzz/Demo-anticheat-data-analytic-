export interface TelemetryVector {
  id: string;
  username: string;
  features: {
    cps: number;
    reach: number;
    rotationDelta: number;
    reactionMs: number;
    airTicks: number;
  };
}

export interface MLIsolationResult {
  playerId: string;
  username: string;
  anomalyScore: number;
  isOutlier: boolean;
  isolationPathLength: number;
  reason: string;
}

export class MLSimulatorModel {
  // Simulates an Isolation Forest model evaluation across player feature vectors
  public evaluateDataset(dataset: TelemetryVector[]): MLIsolationResult[] {
    if (!dataset || dataset.length === 0) return [];

    const avgCps = dataset.reduce((acc, p) => acc + p.features.cps, 0) / dataset.length;
    const avgReach = dataset.reduce((acc, p) => acc + p.features.reach, 0) / dataset.length;
    const avgRotation = dataset.reduce((acc, p) => acc + p.features.rotationDelta, 0) / dataset.length;

    return dataset.map(player => {
      const f = player.features;
      
      const cpsDeviation = Math.abs(f.cps - avgCps);
      const reachDeviation = Math.max(0, f.reach - 3.0);
      const rotationDeviation = Math.abs(f.rotationDelta - avgRotation);

      let rawScore = (cpsDeviation * 4) + (reachDeviation * 80) + (rotationDeviation * 0.5);
      if (f.reactionMs < 90) rawScore += 35;

      const anomalyScore = Math.min(Math.round(rawScore), 100);
      const isOutlier = anomalyScore >= 50;

      let reason = 'Normal feature distribution';
      if (f.reach > 3.05) reason = 'Outlier: Reach distance exceeds vanilla bounds';
      else if (f.cps > 13) reason = 'Outlier: Click rate anomaly detected';
      else if (f.rotationDelta > 60) reason = 'Outlier: Unnatural view angle delta';

      return {
        playerId: player.id,
        username: player.username,
        anomalyScore,
        isOutlier,
        isolationPathLength: Number((10 - (anomalyScore / 10)).toFixed(1)),
        reason
      };
    });
  }
}