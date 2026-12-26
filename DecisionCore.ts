export class DecisionCore {
  shouldAutoReply(channel: string, messageLength: number): boolean {
    // Zero Trust filter
    if (messageLength > 500) return false;
    if (channel === 'email') return true; // auto reply emails
    return true;
  }

  evaluatePriority(content: string): 'high' | 'normal' | 'low' {
    const clean = content.toLowerCase();
    if (clean.includes('urgent') || clean.includes('exploit') || clean.includes('leak') || clean.includes('hack')) {
      return 'high';
    }
    return 'normal';
  }
}
