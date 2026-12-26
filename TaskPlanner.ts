export interface PlannedTask {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
}

export class TaskPlanner {
  plan(goal: string): PlannedTask[] {
    const isSecurity = goal.toLowerCase().includes('security') || goal.toLowerCase().includes('cyber') || goal.toLowerCase().includes('leak');
    const isCode = goal.toLowerCase().includes('code') || goal.toLowerCase().includes('generate') || goal.toLowerCase().includes('dashboard') || goal.toLowerCase().includes('app');
    
    if (isSecurity) {
      return [
        { id: '1', title: 'Initialize CyberShield Daemon', description: 'Booting security intelligence monitors on port 3000.', status: 'pending' },
        { id: '2', title: 'Dependency Scanner', description: 'Checking local and node_modules directories for known vulnerabilities.', status: 'pending' },
        { id: '3', title: 'Leak Auditor', description: 'Audit environment maps and source code blocks for exposed API key signatures.', status: 'pending' },
        { id: '4', title: 'Generate Shield Report', description: 'Synthesizing defensive mitigations and seal leaks.', status: 'pending' }
      ];
    } else if (isCode) {
      return [
        { id: '1', title: 'Parse App Design Specifications', description: 'Extract key design requirements, colors, and layout structure.', status: 'pending' },
        { id: '2', title: 'Compile Custom JSX Template', description: 'Synthesizing React component with Tailwind configurations.', status: 'pending' },
        { id: '3', title: 'Port 3000 Ingress Verification', description: 'Confirm virtual dev container routing matches expectations.', status: 'pending' },
        { id: '4', title: 'Export Bundle Packages', description: 'Preparing client assets for single-click local exports.', status: 'pending' }
      ];
    } else {
      return [
        { id: '1', title: 'Analyze Goal Context', description: `Extract parameters from action request: "${goal}"`, status: 'pending' },
        { id: '2', title: 'Fetch Context Memory Ledger', description: 'Recall personal guidelines and preference profiles.', status: 'pending' },
        { id: '3', title: 'Perform Autonomous Tasks', description: 'Synthesizing and executing modular core elements.', status: 'pending' },
        { id: '4', title: 'Verify Performance Ticks', description: 'Validate execution time against the 4ms latency peak standard.', status: 'pending' },
        { id: '5', title: 'Mission Success Finalization', description: 'Log mission output into Smart Memory 2.0.', status: 'pending' }
      ];
    }
  }
}
