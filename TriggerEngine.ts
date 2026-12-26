export class TriggerEngine {
  matches(event: string, workflowTrigger: string): boolean {
    return event.toLowerCase().trim() === workflowTrigger.toLowerCase().trim();
  }

  fire(event: string, payload: any) {
    console.log(`[Trigger Engine] Event: "${event}" triggered containing payloads:`, payload);
  }
}
