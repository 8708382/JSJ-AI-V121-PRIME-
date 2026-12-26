export interface PriorityTask {
  id: string;
  name: string;
  impact: number; // 1-10
  urgency: number; // 1-10
  score: number;
  category: "Do First" | "Schedule" | "Delegate" | "Eliminate";
}

export class PriorityMatrix {
  public calculateMatrix(tasks: { id: string; name: string; impact: number; urgency: number }[]): PriorityTask[] {
    return tasks.map(t => {
      const score = t.impact * 0.6 + t.urgency * 0.4;
      let category: "Do First" | "Schedule" | "Delegate" | "Eliminate" = "Do First";

      if (t.impact >= 5 && t.urgency >= 5) {
        category = "Do First";
      } else if (t.impact >= 5 && t.urgency < 5) {
        category = "Schedule";
      } else if (t.impact < 5 && t.urgency >= 5) {
        category = "Delegate";
      } else {
        category = "Eliminate";
      }

      return {
        ...t,
        score: Math.round(score * 10) / 10,
        category
      };
    });
  }
}
