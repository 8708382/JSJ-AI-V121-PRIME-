export interface IntentResolution {
  intent: string;
  confidence: number;
  entities: Record<string, string>;
}

export class IntentEngine {
  analyze(text: string): IntentResolution {
    const clean = text.toLowerCase();
    
    if (clean.includes('weather') || clean.includes('mausam')) {
      return {
        intent: 'query_weather',
        confidence: 0.98,
        entities: { city: text.split(' ').pop() || 'Delhi' }
      };
    } else if (clean.includes('invoice') || clean.includes('bill') || clean.includes('tax')) {
      return {
        intent: 'generate_invoice',
        confidence: 0.95,
        entities: { action: 'bill_generation' }
      };
    } else if (clean.includes('security') || clean.includes('threat') || clean.includes('leak')) {
      return {
        intent: 'cyber_shield_scan',
        confidence: 0.99,
        entities: { target: 'port_3000' }
      };
    } else if (clean.includes('create') || clean.includes('build') || clean.includes('generate')) {
      return {
        intent: 'app_builder_compile',
        confidence: 0.92,
        entities: { prompt: text }
      };
    }

    return {
      intent: 'general_conversational_reply',
      confidence: 0.85,
      entities: {}
    };
  }
}
