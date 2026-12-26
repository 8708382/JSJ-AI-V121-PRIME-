export interface SwarmMessage {
  id: string;
  sender: string;
  receiver: string;
  text: string;
  timestamp: string;
}

export class AgentMessenger {
  private messages: SwarmMessage[] = [
    { id: "msg_1", sender: "ResearchAgent", receiver: "CodingAgent", text: "Verified active PG database coordinates. Schema matches version 15 specifications.", timestamp: "12:35 PM" },
    { id: "msg_2", sender: "CodingAgent", receiver: "SecurityAgent", text: "Reviewing endpoint authentication requirements. Initiating Vault policy.", timestamp: "12:36 PM" },
    { id: "msg_3", sender: "SecurityAgent", receiver: "IntegratorAgent", text: "Compliance checks complete. Encryption key is locked inside isolated memory space.", timestamp: "12:37 PM" }
  ];

  public getMessages(): SwarmMessage[] {
    return this.messages;
  }

  public sendMessage(sender: string, receiver: string, text: string): SwarmMessage {
    const newMessage: SwarmMessage = {
      id: `msg_${Date.now()}`,
      sender,
      receiver,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    this.messages.push(newMessage);
    return newMessage;
  }
}
