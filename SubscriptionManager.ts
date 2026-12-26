export interface SubTier {
  id: "free" | "pro" | "enterprise" | "sohil_sir";
  name: string;
  priceUSD: number;
  monthlyTokenQuota: number;
  perquisites: string[];
}

export class SubscriptionManager {
  private tiers: SubTier[] = [
    { id: "free", name: "Free Tier Sandbox", priceUSD: 0, monthlyTokenQuota: 50000, perquisites: ["Standard Chat", "Vector Index Basic"] },
    { id: "pro", name: "Pro Developer Core", priceUSD: 29, monthlyTokenQuota: 1000000, perquisites: ["Advanced 1K synthesis", "Real-time web search"] },
    { id: "enterprise", name: "SaaS Enterprise Enterprise", priceUSD: 299, monthlyTokenQuota: 10000000, perquisites: ["Unlimited Swarms", "Vault encryption"] },
    { id: "sohil_sir", name: "Sohil Sir Premium", priceUSD: 0, monthlyTokenQuota: Infinity, perquisites: ["Infinite scaling", "Acoustic Voice cloning"] }
  ];

  private activeTierId: "free" | "pro" | "enterprise" | "sohil_sir" = "sohil_sir";

  public getTiers(): SubTier[] {
    return this.tiers;
  }

  public getActiveTier(): SubTier {
    return this.tiers.find(t => t.id === this.activeTierId)!;
  }

  public upgradeTier(id: "free" | "pro" | "enterprise" | "sohil_sir") {
    this.activeTierId = id;
  }
}
