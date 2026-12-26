import { SkillNode } from "../typesv40";

export class SkillEngine {
  private skills: SkillNode[] = [
    { id: "sk_reasoning", name: "Multi-Step Logic Reasoning", level: 9, exp: 80, maxExp: 100, lastUsed: "Just now" },
    { id: "sk_memory", name: "Vector Memory Association", level: 8, exp: 90, maxExp: 100, lastUsed: "2 mins ago" },
    { id: "sk_creative", name: "High-Fidelity Studio Synthesis", level: 7, exp: 45, maxExp: 100, lastUsed: "10 mins ago" },
    { id: "sk_security", name: "Policy Audit Sandbox Protection", level: 9, exp: 12, maxExp: 100, lastUsed: "Just now" },
    { id: "sk_voice", name: "Acoustic Speech & Emotion Parser", level: 6, exp: 60, maxExp: 100, lastUsed: "1 hr ago" }
  ];

  public getSkills(): SkillNode[] {
    return this.skills;
  }

  public registerUsage(id: string, intensity: number) {
    const item = this.skills.find(s => s.id === id);
    if (!item) return;

    item.exp += intensity;
    item.lastUsed = "Just now";

    if (item.exp >= item.maxExp) {
      item.level += 1;
      item.exp = item.exp % item.maxExp;
      item.maxExp = Math.round(item.maxExp * 1.25);
    }
  }
}
