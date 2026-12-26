export interface ReferralNode {
  id: string;
  referredName: string;
  status: "joined" | "active" | "subscribed";
  commissionUSD: number;
}

export class ReferralEngine {
  private referrals: ReferralNode[] = [
    { id: "ref_1", referredName: "Aditya (Senior Architect)", status: "subscribed", commissionUSD: 45.0 },
    { id: "ref_2", referredName: "Gaurav (Security Auditor)", status: "active", commissionUSD: 10.0 }
  ];

  public getReferrals(): ReferralNode[] {
    return this.referrals;
  }

  public trackReferral(referredName: string, status: "joined" | "active" | "subscribed" = "joined"): ReferralNode {
    const newNode: ReferralNode = {
      id: `ref_${Date.now()}`,
      referredName,
      status,
      commissionUSD: status === "subscribed" ? 25.0 : status === "active" ? 5.0 : 0
    };
    this.referrals.unshift(newNode);
    return newNode;
  }
}
