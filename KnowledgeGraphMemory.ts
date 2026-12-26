import { GraphEntity, GraphRelationship, KnowledgeFactVersion } from "../../shared/types/v110_3";

export class KnowledgeGraphMemory {
  private static instance: KnowledgeGraphMemory;

  private entities: GraphEntity[] = [
    {
      id: "ENT-SOHIL",
      name: "Sohil Sir",
      type: "person",
      attributes: { role: "Founder & Lead Architect", clearance: "Sovereign Root" },
      createdAt: "2026-08-01T00:00:00Z"
    },
    {
      id: "ENT-JSJAI",
      name: "JSJ AI Sovereign OS",
      type: "project",
      attributes: { architecture: "Multi-Agent Autonomous OS", platform: "Android & Web" },
      createdAt: "2026-08-01T00:00:00Z"
    },
    {
      id: "ENT-V110",
      name: "Version 110.3 (HyperCore)",
      type: "technology",
      attributes: { status: "Active Production", releaseDate: "2026-09-03" },
      createdAt: "2026-08-20T00:00:00Z"
    },
    {
      id: "ENT-AGENTSYS",
      name: "Agent Matrix & AMP Bus",
      type: "agent",
      attributes: { agents: ["Coding", "Research", "Device", "Image", "Business", "System"] },
      createdAt: "2026-08-22T00:00:00Z"
    },
    {
      id: "ENT-BRAIN",
      name: "Memory Brain 2.0 & KG",
      type: "technology",
      attributes: { partitions: 4, encryption: "AES-256-SIV" },
      createdAt: "2026-08-23T00:00:00Z"
    },
    {
      id: "ENT-PREF-HINGLISH",
      name: "Hinglish Interaction",
      type: "preference",
      attributes: { primaryLanguage: "Hinglish", tone: "Respectful, Tech-Savvy Brotherly" },
      createdAt: "2026-08-01T00:00:00Z"
    }
  ];

  private relationships: GraphRelationship[] = [
    {
      id: "REL-1",
      fromEntityId: "ENT-SOHIL",
      toEntityId: "ENT-JSJAI",
      relation: "owns",
      weight: 1.0,
    },
    {
      id: "REL-2",
      fromEntityId: "ENT-JSJAI",
      toEntityId: "ENT-V110",
      relation: "version",
      weight: 1.0,
    },
    {
      id: "REL-3",
      fromEntityId: "ENT-JSJAI",
      toEntityId: "ENT-AGENTSYS",
      relation: "has",
      weight: 0.95,
    },
    {
      id: "REL-4",
      fromEntityId: "ENT-JSJAI",
      toEntityId: "ENT-BRAIN",
      relation: "has",
      weight: 0.95,
    },
    {
      id: "REL-5",
      fromEntityId: "ENT-SOHIL",
      toEntityId: "ENT-PREF-HINGLISH",
      relation: "preference",
      weight: 1.0,
    }
  ];

  private factVersions: KnowledgeFactVersion[] = [
    {
      factId: "FACT-01",
      entityId: "ENT-JSJAI",
      key: "target_goal",
      value: "Personal Autonomous Assistant v1.0",
      version: 1,
      isLatestVerified: false,
      updatedAt: "2026-08-10T12:00:00Z",
      source: "Legacy Initialization",
      supersededReason: "Upgraded in V110 to Sovereign HyperCore"
    },
    {
      factId: "FACT-01",
      entityId: "ENT-JSJAI",
      key: "target_goal",
      value: "World's Best Sovereign Multi-Device Personal AI OS",
      version: 2,
      isLatestVerified: true,
      updatedAt: "2026-09-02T18:00:00Z",
      source: "User Mission Prompt"
    },
    {
      factId: "FACT-02",
      entityId: "ENT-SOHIL",
      key: "preferred_ai_tone",
      value: "Friendly Hinglish Brotherly High-Tech",
      version: 1,
      isLatestVerified: true,
      updatedAt: "2026-08-01T00:00:00Z",
      source: "User Profile Setup"
    }
  ];

  public static getInstance(): KnowledgeGraphMemory {
    if (!KnowledgeGraphMemory.instance) {
      KnowledgeGraphMemory.instance = new KnowledgeGraphMemory();
    }
    return KnowledgeGraphMemory.instance;
  }

  public getGraphData(): {
    entities: GraphEntity[];
    relationships: GraphRelationship[];
    factVersions: KnowledgeFactVersion[];
  } {
    return {
      entities: [...this.entities],
      relationships: [...this.relationships],
      factVersions: [...this.factVersions],
    };
  }

  public addEntity(name: string, type: GraphEntity["type"], attributes: Record<string, any> = {}): GraphEntity {
    const newEntity: GraphEntity = {
      id: `ENT-${name.toUpperCase().replace(/\s+/g, "_").slice(0, 10)}-${Date.now().toString().slice(-4)}`,
      name,
      type,
      attributes,
      createdAt: new Date().toISOString(),
    };
    this.entities.push(newEntity);
    return newEntity;
  }

  public linkEntities(fromId: string, toId: string, relation: GraphRelationship["relation"], weight: number = 1.0): GraphRelationship {
    const newRel: GraphRelationship = {
      id: `REL-${Date.now().toString().slice(-4)}`,
      fromEntityId: fromId,
      toEntityId: toId,
      relation,
      weight,
    };
    this.relationships.push(newRel);
    return newRel;
  }

  public updateFactWithVersion(entityId: string, key: string, newValue: any, source: string = "User Prompt"): {
    previousVersion?: KnowledgeFactVersion;
    newVersion: KnowledgeFactVersion;
    conflictDetected: boolean;
  } {
    const existing = this.factVersions.find(f => f.entityId === entityId && f.key === key && f.isLatestVerified);
    let newVerNum = 1;
    let conflictDetected = false;

    if (existing) {
      if (existing.value !== newValue) {
        conflictDetected = true;
        existing.isLatestVerified = false;
        existing.supersededReason = `Superseded by version ${existing.version + 1} from ${source}`;
      }
      newVerNum = existing.version + 1;
    }

    const newVersion: KnowledgeFactVersion = {
      factId: existing ? existing.factId : `FACT-${Date.now().toString().slice(-4)}`,
      entityId,
      key,
      value: newValue,
      version: newVerNum,
      isLatestVerified: true,
      updatedAt: new Date().toISOString(),
      source,
    };

    this.factVersions.unshift(newVersion);

    return {
      previousVersion: existing,
      newVersion,
      conflictDetected,
    };
  }
}
