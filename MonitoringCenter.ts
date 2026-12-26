export interface SystemDiagnosticMetrics {
  cpuUsagePercent: number;
  memoryUsagePercent: number;
  ingressTrafficGb: number;
  portIsolationFlag: boolean;
  activeRequestsCount: number;
  activePort: number;
}

export class MonitoringCenter {
  getSystemMetrics(): SystemDiagnosticMetrics {
    return {
      cpuUsagePercent: parseFloat((18 + Math.random() * 15).toFixed(1)),
      memoryUsagePercent: parseFloat((42 + Math.random() * 8).toFixed(1)),
      ingressTrafficGb: parseFloat((2.4 + Math.random() * 0.55).toFixed(2)),
      portIsolationFlag: true, // Port 3000 isolation
      activeRequestsCount: 14 + Math.floor(Math.random() * 8),
      activePort: 3000
    };
  }
}
