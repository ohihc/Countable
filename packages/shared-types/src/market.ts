import { ConfidenceScore } from './common';

export interface MarketBenchmark {
  category: string;
  medianPrice: number;
  confidence: ConfidenceScore;
}
