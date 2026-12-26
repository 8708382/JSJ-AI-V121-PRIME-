export interface AffiliateLink {
  id: string;
  code: string;
  clicks: number;
  conversions: number;
  ratePercent: number;
}

export class AffiliateSystem {
  private links: AffiliateLink[] = [
    { id: "aff_top_dev", code: "SOHIL_VIP_NEXUS", clicks: 1420, conversions: 54, ratePercent: 3.8 }
  ];

  public getLinks(): AffiliateLink[] {
    return this.links;
  }

  public createLink(code: string): AffiliateLink {
    const newLink: AffiliateLink = {
      id: `aff_${Date.now()}`,
      code: code.toUpperCase().replace(/\s+/g, '_'),
      clicks: 0,
      conversions: 0,
      ratePercent: 0
    };
    this.links.push(newLink);
    return newLink;
  }
}
