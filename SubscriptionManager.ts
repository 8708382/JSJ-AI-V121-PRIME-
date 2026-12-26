import { safeSetLocalStorage } from "../services/safeStorage";

export interface SubscriptionTier {
  id: "free" | "pro" | "enterprise" | "sohil_sir";
  name: string;
  priceUSD: number;
  monthlyTokenQuota: number;
  maxParallelAgents: number;
  customModelsSupported: boolean;
  priorityLiveQueue: boolean;
}

export class SubscriptionManager {
  private activeTierId: SubscriptionTier["id"] = "free";
  private usedTokens = 0;

  private tiers: Record<SubscriptionTier["id"], SubscriptionTier> = {
    free: {
      id: "free",
      name: "Standard Free Trial",
      priceUSD: 0,
      monthlyTokenQuota: 50000,
      maxParallelAgents: 1,
      customModelsSupported: false,
      priorityLiveQueue: false
    },
    pro: {
      id: "pro",
      name: "Developer Pro Core",
      priceUSD: 29,
      monthlyTokenQuota: 500000,
      maxParallelAgents: 3,
      customModelsSupported: true,
      priorityLiveQueue: false
    },
    enterprise: {
      id: "enterprise",
      name: "Enterprise Scaled Cluster",
      priceUSD: 199,
      monthlyTokenQuota: 10000000,
      maxParallelAgents: 10,
      customModelsSupported: true,
      priorityLiveQueue: true
    },
    sohil_sir: {
      id: "sohil_sir",
      name: "Sohil Sir Premium VIP",
      priceUSD: 0,
      monthlyTokenQuota: Infinity,
      maxParallelAgents: 16,
      customModelsSupported: true,
      priorityLiveQueue: true
    }
  };

  constructor() {
    this.loadState();
  }

  private loadState() {
    const savedTier = localStorage.getItem("jsj_v39_sub_tier");
    if (savedTier) {
      this.activeTierId = savedTier as SubscriptionTier["id"];
    }
    const savedTokens = localStorage.getItem("jsj_v39_used_tokens");
    if (savedTokens) {
      this.usedTokens = parseInt(savedTokens, 10);
    }
  }

  private saveState() {
    safeSetLocalStorage("jsj_v39_sub_tier", this.activeTierId);
    safeSetLocalStorage("jsj_v39_used_tokens", this.usedTokens.toString());
  }

  public getActiveTier(): SubscriptionTier {
    return this.tiers[this.activeTierId];
  }

  public getTiers(): SubscriptionTier[] {
    return Object.values(this.tiers);
  }

  public upgradeTier(tierId: SubscriptionTier["id"]) {
    if (this.tiers[tierId]) {
      this.activeTierId = tierId;
      this.saveState();
    }
  }

  public trackUsage(tokens: number): boolean {
    const tier = this.getActiveTier();
    if (this.usedTokens + tokens > tier.monthlyTokenQuota) {
      return false; // Quota exceeded
    }
    this.usedTokens += tokens;
    this.saveState();
    return true;
  }

  public getUsedTokens(): number { return this.usedTokens; }
  
  public resetUsage() {
    this.usedTokens = 0;
    this.saveState();
  }
}
