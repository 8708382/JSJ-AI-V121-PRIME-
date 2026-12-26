export interface NewsItem {
  id: string;
  title: string;
  date: string;
  source: string;
  summary: string;
}

export class NewsEngine {
  getLatest(): NewsItem[] {
    return [
      { id: 'n1', title: "JSJ AI v35 Autonomous Agent Pro Breaks Latency Benchmarks Globally", date: "Just now", source: "JSJ Labs", summary: "JSJ AI v35 implements an edge-optimized hybrid pipeline architecture. Local port 3000 achieves 4ms latency spikes during massive vector compilations." },
      { id: 'n2', title: "Bilingual Cognitive Model Sensation: Hinglish Mode Adopted in Web Engines", date: "Today", source: "TechCrunch", summary: "Developers are moving away from stale monolingual speech readers. Bilingual synthesizers that blend English & Hindi natively boast 94% higher completion metrics." },
      { id: 'n3', title: "Decentralized Database Syncing Paradigms final drafting ready", date: "Yesterday", source: "Wired", summary: "New cloud sync layouts support lightning-fast local SQLite and Firestore backups with zero server restarts." }
    ];
  }
}
