export class WakeWordDetector {
  private wakeWord: string = "hey jsj";
  private wakeWordShort: string = "jsj";
  private isDetecting: boolean = false;
  private onWakeCallback: () => void = () => {};

  public start(onWake: () => void) {
    this.isDetecting = true;
    this.onWakeCallback = onWake;
  }

  public processStreamText(text: string): boolean {
    if (!this.isDetecting) return false;
    
    const cleanText = text.toLowerCase().trim();
    if (cleanText.includes(this.wakeWord) || cleanText.includes(this.wakeWordShort)) {
      this.onWakeCallback();
      return true;
    }
    return false;
  }

  public stop() {
    this.isDetecting = false;
  }
}
