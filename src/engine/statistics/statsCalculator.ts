export class StatsCalculator {
  // Computes the arithmetic mean of an array of numbers
  public static mean(values: number[]): number {
    if (!values || values.length === 0) return 0;
    const sum = values.reduce((acc, val) => acc + val, 0);
    return Number((sum / values.length).toFixed(2));
  }

  // Computes the median value of an array of numbers
  public static median(values: number[]): number {
    if (!values || values.length === 0) return 0;
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    
    if (sorted.length % 2 === 0) {
      return Number(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2));
    }
    return Number(sorted[mid].toFixed(2));
  }

  // Computes sample variance and standard deviation of click or movement intervals
  public static standardDeviation(values: number[]): number {
    if (!values || values.length <= 1) return 0;
    const avg = this.mean(values);
    const squareDiffs = values.map(val => Math.pow(val - avg, 2));
    const avgSquareDiff = squareDiffs.reduce((acc, val) => acc + val, 0) / (values.length - 1);
    return Number(Math.sqrt(avgSquareDiff).toFixed(2));
  }

  // Computes a summary statistics object for a given metrics array
  public static summarize(values: number[]) {
    return {
      count: values.length,
      mean: this.mean(values),
      median: this.median(values),
      stdDev: this.standardDeviation(values),
      min: values.length > 0 ? Math.min(...values) : 0,
      max: values.length > 0 ? Math.max(...values) : 0
    };
  }
}