export interface ScheduledTask {
  id: string;
  name: string;
  cron: string;
  lastRun: string;
  nextRun: string;
  status: "active" | "paused";
}

export class TaskScheduler {
  private tasks: ScheduledTask[] = [
    { id: "sched_index", name: "Semantic Vector Storage Re-Compilation", cron: "0 0 * * *", lastRun: "12 hours ago", nextRun: "In 12 hours", status: "active" },
    { id: "sched_saas", name: "SaaS Recurring Invoicing Alignment", cron: "0 6 1 * *", lastRun: "12 days ago", nextRun: "In 18 days", status: "active" },
    { id: "sched_threat_scan", name: "Acoustic Threat Detection Scan", cron: "*/5 * * * *", lastRun: "2 mins ago", nextRun: "In 3 mins", status: "active" }
  ];

  public getTasks(): ScheduledTask[] {
    return this.tasks;
  }

  public toggleTask(id: string) {
    const t = this.tasks.find(x => x.id === id);
    if (t) {
      t.status = t.status === "active" ? "paused" : "active";
    }
  }
}
