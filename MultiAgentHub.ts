import { AgentCommander } from './AgentCommander';
import { TaskPlanner } from './TaskPlanner';

export class MultiAgentHub {
  private commander = new AgentCommander();
  private planner = new TaskPlanner();

  async coordinateMission(goal: string, onStepChange: (step: any) => void) {
    const steps = this.planner.plan(goal);
    return {
      goal,
      stepsCount: steps.length,
      initialSteps: steps
    };
  }
}
