export interface ServerLogThreat {
  id: string;
  sourceIp: string;
  triggerEvent: string;
  threatLevel: 'low' | 'medium' | 'high';
  timestamp: string;
}

export class ThreatMonitor {
  getLiveThreats(): ServerLogThreat[] {
    return [
      { id: 't1', sourceIp: "192.168.1.100", triggerEvent: "Nginx reverse proxy health audit validation", threatLevel: 'low', timestamp: 'Last check was green' },
      { id: 't2', sourceIp: "45.12.89.44", triggerEvent: "SQL injection payload filtered at parser", threatLevel: 'medium', timestamp: '2 mins ago' },
      { id: 't3', sourceIp: "103.4.19.22", triggerEvent: "Port 3000 custom script scanner detection", threatLevel: 'high', timestamp: 'Just blocked via Quantum Isolation' }
    ];
  }
}
