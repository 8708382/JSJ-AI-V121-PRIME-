export class APIKeyMonitor {
  checkExposures(source: string): boolean {
    const pattern = /(AIzaSy[A-Za-z0-9-_]{35})|(sk_live_[0-9a-zA-Z]{24})|("apiKey"\s*:\s*"[^"]{10,}")/gi;
    return pattern.test(source);
  }
}
