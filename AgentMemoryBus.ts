export interface SharedMemoryFrame {
  id: string;
  senderAgentId: string;
  senderAgentName: string;
  message: string;
  timestamp: string;
  scope: "global" | "collaboration" | "system";
}

export class AgentMemoryBus {
  private frames: SharedMemoryFrame[] = [];

  constructor() {
    this.frames = [
      {
        id: "mem-1",
        senderAgentId: "sales-agent",
        senderAgentName: "Astra Sales Agent",
        message: "Identified high-priority customer lead from WhatsApp sync (Budget: $25K, Region: Delhi).",
        timestamp: "04:50:00",
        scope: "global"
      },
      {
        id: "mem-2",
        senderAgentId: "support-agent",
        senderAgentName: "Echo Customer Support",
        message: "Sent standard enterprise API subscription FAQ sheet in response to user lead ticket.",
        timestamp: "04:51:15",
        scope: "global"
      },
      {
        id: "mem-3",
        senderAgentId: "research-agent",
        senderAgentName: "Nexus Deep Researcher",
        message: "Finished compiling market density chart indices for Indian Enterprise Cloud segments.",
        timestamp: "04:52:30",
        scope: "collaboration"
      }
    ];
  }

  getFrames(): SharedMemoryFrame[] {
    return this.frames;
  }

  pushFrame(senderId: string, senderName: string, message: string, scope: "global" | "collaboration" | "system" = "global"): SharedMemoryFrame {
    const newFrame: SharedMemoryFrame = {
      id: `mem-${Math.round(Math.random() * 10000)}`,
      senderAgentId: senderId,
      senderAgentName: senderName,
      message,
      timestamp: new Date().toTimeString().split(' ')[0],
      scope
    };
    this.frames = [newFrame, ...this.frames];
    return newFrame;
  }

  clearBus() {
    this.frames = [];
  }
}
