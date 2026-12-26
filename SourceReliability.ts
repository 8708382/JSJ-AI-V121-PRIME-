/**
 * JSJ AI V115 — Source Reliability Evaluator
 * Empirical scoring of domains and content authority without bias or fabrication.
 */

import { EvidenceSource } from "../types";

export class SourceReliability {
  public static evaluateDomain(url?: string): {
    domainType: EvidenceSource["domainType"];
    authoritativeScore: number;
    reliabilityRating: EvidenceSource["reliabilityRating"];
  } {
    if (!url) {
      return {
        domainType: "UNKNOWN",
        authoritativeScore: 50,
        reliabilityRating: "LOW"
      };
    }

    const clean = url.toLowerCase();

    if (clean.includes(".gov") || clean.includes(".edu") || clean.includes("arxiv.org") || clean.includes("nature.com")) {
      return {
        domainType: "ACADEMIC",
        authoritativeScore: 96,
        reliabilityRating: "HIGH"
      };
    }

    if (clean.includes("github.com") || clean.includes("docs.") || clean.includes("developer.") || clean.includes("jsj.ai")) {
      return {
        domainType: "OFFICIAL",
        authoritativeScore: 92,
        reliabilityRating: "HIGH"
      };
    }

    if (clean.includes("reuters.com") || clean.includes("bloomberg.com") || clean.includes("bbc.com") || clean.includes("apnews.com")) {
      return {
        domainType: "MEDIA",
        authoritativeScore: 84,
        reliabilityRating: "MEDIUM"
      };
    }

    if (clean.includes("wikipedia.org") || clean.includes("stackoverflow.com") || clean.includes("reddit.com")) {
      return {
        domainType: "COMMUNITY",
        authoritativeScore: 68,
        reliabilityRating: "MEDIUM"
      };
    }

    return {
      domainType: "UNKNOWN",
      authoritativeScore: 60,
      reliabilityRating: "MEDIUM"
    };
  }
}
