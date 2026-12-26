export class MemoryFusion {
  private localPreferences: string[] = [];
  private vectorClips: string[] = [];

  fuse(manualPrefs: string[], dynamicLogs: string[]): string[] {
    // Fuse static manual preferences with dynamic logs for smart context
    const combined = [...manualPrefs];
    dynamicLogs.forEach(log => {
      if (!combined.includes(log)) {
        combined.push(log);
      }
    });
    return combined.slice(0, 15);
  }
}
