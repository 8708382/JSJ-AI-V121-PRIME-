import { SaaSMetrics } from "../typesv40";

export class RevenueTracker {
  private metrics: SaaSMetrics = {
    subscribers: 284,
    monthlyRevenueUSD: 8520,
    activeTrials: 145,
    referralSignups: 54,
    usageTokensRemaining: 2450000
  };

  public getMetrics(): SaaSMetrics {
    return this.metrics;
  }

  public recordTransaction(price: number) {
    this.metrics.subscribers += 1;
    this.metrics.monthlyRevenueUSD += price;
  }
}
