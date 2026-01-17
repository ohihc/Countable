import type { ConfidenceScore } from './common';

export interface MarketBenchmark {
  category: string;
  medianPrice: number;
  confidence: ConfidenceScore;
}
