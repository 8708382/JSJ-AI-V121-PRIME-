export interface NewsArticle {
  title: string;
  source: string;
  time: string;
  url: string;
  category: "Tech" | "Business" | "AI Science";
}

export class NewsCollector {
  private feeds: NewsArticle[] = [
    { title: "JSJ AI Milestone 40 goes live with 99% Autonomous Task Executors", source: "Global Intelligence Network", time: "1 hour ago", url: "https://jsj.ai/news/v40", category: "Tech" },
    { title: "Enterprise compliance standards mandate isolated Vault storage vectors", source: "SaaS Security Daily", time: "3 hours ago", url: "https://securitydaily.org/vault-laws", category: "Business" },
    { title: "Live transcription and acoustic emotion detectors score 98% accuracy", source: "Cognitive Science Lab", time: "1 day ago", url: "https://cogsci.org/emotion-tts", category: "AI Science" }
  ];

  public collectLatestFeeds(): NewsArticle[] {
    return this.feeds;
  }
}
