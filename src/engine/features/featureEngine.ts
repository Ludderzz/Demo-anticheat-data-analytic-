export interface RawTelemetryPoint {
  timestamp: number;
  posX: number;
  posY: number;
  posZ: number;
  yaw: number;
  pitch: number;
  isAttacking: boolean;
  onGround: boolean;
}

export interface ProcessedFeatures {
  averageCps: number;
  clickIntervalStdDev: number;
  maxReachDistance: number;
  maxRotationDelta: number;
  airTickCount: number;
}

export class FeatureEngine {
  // Transforms raw telemetry points into engineered features for heuristic and ML models
  public extractFeatures(points: RawTelemetryPoint[]): ProcessedFeatures {
    if (!points || points.length === 0) {
      return {
        averageCps: 0,
        clickIntervalStdDev: 0,
        maxReachDistance: 0,
        maxRotationDelta: 0,
        airTickCount: 0
      };
    }

    // 1. Extract attack timestamps and calculate click intervals
    const attackTimes: number[] = [];
    for (let i = 0; i < points.length; i++) {
      if (points[i].isAttacking) {
        attackTimes.push(points[i].timestamp);
      }
    }

    const intervals: number[] = [];
    for (let i = 1; i < attackTimes.length; i++) {
      intervals.push(attackTimes[i] - attackTimes[i - 1]);
    }

    let averageCps = 0;
    let clickIntervalStdDev = 0;

    if (intervals.length > 0) {
      const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      averageCps = avgInterval > 0 ? Number((1000 / avgInterval).toFixed(1)) : 0;
      
      const variance = intervals.reduce((acc, val) => acc + Math.pow(val - avgInterval, 2), 0) / intervals.length;
      clickIntervalStdDev = Number(Math.sqrt(variance).toFixed(2));
    }

    // 2. Calculate rotation deltas between consecutive points
    let maxRotationDelta = 0;
    for (let i = 1; i < points.length; i++) {
      const yawDelta = Math.abs(points[i].yaw - points[i - 1].yaw);
      const pitchDelta = Math.abs(points[i].pitch - points[i - 1].pitch);
      const totalDelta = Math.sqrt(yawDelta * yawDelta + pitchDelta * pitchDelta);
      if (totalDelta > maxRotationDelta) {
        maxRotationDelta = Number(totalDelta.toFixed(1));
      }
    }

    // 3. Count consecutive air ticks
    let airTickCount = 0;
    for (const point of points) {
      if (!point.onGround) {
        airTickCount++;
      }
    }

    return {
      averageCps,
      clickIntervalStdDev,
      maxReachDistance: 3.0, // Baseline vanilla assumption unless target bounding box is cross-referenced
      maxRotationDelta,
      airTickCount
    };
  }
}