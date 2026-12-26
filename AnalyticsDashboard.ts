export interface BusinessStatMetrics {
  totalRevenue: number;
  totalLeadsCount: number;
  messageSuccessRatio: number;
  activeAutomations: number;
}

export class AnalyticsDashboard {
  getMetrics(): BusinessStatMetrics {
    return {
      totalRevenue: 66125,
      totalLeadsCount: 147,
      messageSuccessRatio: 99.8,
      activeAutomations: 12
    };
  }
}
