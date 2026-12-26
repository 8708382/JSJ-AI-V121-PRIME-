import { Memory } from "../shared/types/jsj";
import { EventStream } from "../core/EventStream";

export class MemoryStore {
  private static instance: MemoryStore;
  private memories: Map<string, Memory> = new Map();

  private constructor() {
    this.seedDefaultMemories();
  }

  public static getInstance(): MemoryStore {
    if (!MemoryStore.instance) {
      MemoryStore.instance = new MemoryStore();
    }
    return MemoryStore.instance;
  }

  private seedDefaultMemories() {
    const defaultMems: Memory[] = [
      {
        id: "mem_1",
        userId: "user_sohil",
        category: "profile",
        key: "User Identity",
        content: "Sohil (Lead Architect & Developer). Prefers direct, high-precision technical answers with Hinglish conversational tone.",
        importance: 10,
        confidence: 1.0,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        tags: ["identity", "lead", "architect", "sohil"]
      },
      {
        id: "mem_2",
        userId: "user_sohil",
        category: "project",
        key: "Project Architecture",
        content: "JSJ AI V110.1: Sovereign Intelligence Core with 5 specialist agents, persistent task database, allowlisted action executor, and risk guard.",
        importance: 9,
        confidence: 0.98,
        createdAt: new Date(Date.now() - 43200000).toISOString(),
        tags: ["jsj", "v110", "architecture", "agents"]
      },
      {
        id: "mem_3",
        userId: "user_sohil",
        category: "conversation",
        key: "Project Milestone",
        content: "Project deadline set for tomorrow. Multi-agent review and checkpoint testing in progress.",
        importance: 8,
        confidence: 0.95,
        expiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
        createdAt: new Date().toISOString(),
        tags: ["milestone", "deadline", "review"]
      },
      {
        id: "mem_4",
        userId: "user_sohil",
        category: "custom",
        key: "Hardware Preference",
        content: "Prioritize local offline execution and fallback to cloud Gemini only when deep multi-step research is requested.",
        importance: 7,
        confidence: 0.92,
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        tags: ["offline", "hardware", "preferences"]
      }
    ];

    defaultMems.forEach(m => this.memories.set(m.id, m));
  }

  public getAll(): Memory[] {
    return Array.from(this.memories.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  public getById(id: string): Memory | undefined {
    return this.memories.get(id);
  }

  public save(memoryInput: Partial<Memory>): Memory {
    const memory: Memory = {
      id: memoryInput.id || "mem_" + Math.random().toString(36).substring(2, 9),
      userId: memoryInput.userId || "user_sohil",
      category: memoryInput.category || "custom",
      content: memoryInput.content || "",
      key: memoryInput.key || "Custom Memory",
      importance: memoryInput.importance !== undefined ? memoryInput.importance : 8,
      confidence: memoryInput.confidence !== undefined ? memoryInput.confidence : 0.95,
      expiresAt: memoryInput.expiresAt,
      createdAt: memoryInput.createdAt || new Date().toISOString(),
      tags: memoryInput.tags || []
    };

    this.memories.set(memory.id, memory);

    EventStream.getInstance().emit({
      type: "memory.created",
      payload: { memory }
    });

    return memory;
  }

  public delete(id: string): boolean {
    const existed = this.memories.delete(id);
    if (existed) {
      EventStream.getInstance().emit({
        type: "memory.deleted",
        payload: { memoryId: id }
      });
    }
    return existed;
  }
}
