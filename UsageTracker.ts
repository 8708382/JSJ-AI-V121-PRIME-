export interface DailyUsageNode {
  day: string;
  tokensK: number;
  apiCalls: number;
}

export class UsageTracker {
  private history: DailyUsageNode[] = [
    { day: "Mon", tokensK: 120, apiCalls: 450 },
    { day: "Tue", tokensK: 145, apiCalls: 512 },
    { day: "Wed", tokensK: 98, apiCalls: 380 },
    { day: "Thu", tokensK: 160, apiCalls: 620 },
    { day: "Fri", tokensK: 220, apiCalls: 852 },
    { day: "Sat", tokensK: 140, apiCalls: 490 },
    { day: "Sun", tokensK: 245, apiCalls: 914 }
  ];

  public getHistory(): DailyUsageNode[] {
    return this.history;
  }
}
