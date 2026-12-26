import { UserMemory, ChatSession } from "../types";
import { safeSetLocalStorage, safeGetLocalStorage, safeRemoveLocalStorage } from "../services/safeStorage";

export class MemoryEngine {
  private static STORAGE_KEY = "jsj_memories";

  static getMemories(): UserMemory[] {
    try {
      return safeGetLocalStorage<UserMemory[]>(MemoryEngine.STORAGE_KEY, []);
    } catch (e) {
      console.error("MemoryEngine: Error loading memories", e);
      return [];
    }
  }

  static saveMemories(memories: UserMemory[]): void {
    try {
      // Bounded and safe
      safeSetLocalStorage(MemoryEngine.STORAGE_KEY, memories.slice(0, 50));
    } catch (e) {
      console.error("MemoryEngine: Error saving memories", e);
    }
  }

  static addMemory(fact: string, category: string = "General"): UserMemory {
    const memories = this.getMemories();
    const newMemory: UserMemory = {
      id: `mem_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      fact,
      category,
      createdAt: new Date().toISOString()
    };
    
    // De-duplicate memories to save token bandwidth
    const isDup = memories.some(
      m => m.fact.toLowerCase().trim() === fact.toLowerCase().trim()
    );
    
    if (!isDup) {
      const updated = [...memories, newMemory];
      this.saveMemories(updated);
      return newMemory;
    }
    return memories.find(m => m.fact.toLowerCase().trim() === fact.toLowerCase().trim())!;
  }

  static deleteMemory(id: string): void {
    const memories = this.getMemories();
    const filtered = memories.filter(m => m.id !== id);
    this.saveMemories(filtered);
  }

  static wipeAllMemories(): void {
    safeRemoveLocalStorage(MemoryEngine.STORAGE_KEY);
  }

  /**
   * Smartly extract potential user facts out of chats automatically on-the-fly!
   */
  static extractFactsFromText(text: string): { fact: string; category: string }[] {
    const facts: { fact: string; category: string }[] = [];
    const lower = text.toLowerCase();

    // Check for names
    if (lower.includes("mera naam") || lower.includes("my name is")) {
      const nameMatch = text.match(/(?:mera naam|my name is)\s+([A-Za-z\s]{2,15})/i);
      if (nameMatch && nameMatch[1]) {
        facts.push({
          fact: `The user's name is ${nameMatch[1].trim()}`,
          category: "Personal"
        });
      }
    }

    // Check for preferences
    if (lower.includes("mujhko") && lower.includes("pasand hai") || lower.includes("i love") || lower.includes("i prefer")) {
      const favMatch = text.match(/(?:i love|i prefer|mujhko)\s+([A-Za-z0-9\s]{2,20})\s*(?:pasand hai)?/i);
      if (favMatch && favMatch[1]) {
        facts.push({
          fact: `The user prefers ${favMatch[1].trim()}`,
          category: "Preference"
        });
      }
    }

    // Check for work/profession
    if (lower.includes("main ek") && lower.includes("hoon") || lower.includes("i am a") || lower.includes("i work as")) {
      const jobMatch = text.match(/(?:i am a|i work as|main ek)\s+([A-Za-z\s]{3,20})\s*(?:hoon)?/i);
      if (jobMatch && jobMatch[1]) {
        facts.push({
          fact: `The user works as a ${jobMatch[1].trim()}`,
          category: "Professional"
        });
      }
    }

    return facts;
  }

  /**
   * Recalls and scans previous chat sessions for context
   */
  static searchPastChats(sessions: ChatSession[], query: string): { context: string; matchedCount: number } {
    let context = "";
    let matchedCount = 0;
    const cleanQuery = query.toLowerCase().trim();

    if (!cleanQuery || sessions.length === 0) return { context, matchedCount };

    // Search last messages
    sessions.forEach(session => {
      session.messages.forEach(msg => {
        if (msg.text.toLowerCase().includes(cleanQuery)) {
          context += `[Recalled Context from Session "${session.title}" on ${new Date(msg.timestamp).toLocaleDateString()} - User told: "${msg.containsImage ? 'Uploaded an image: ' : ''}${msg.text}"]\n`;
          matchedCount++;
        }
      });
    });

    return { context, matchedCount };
  }
}
