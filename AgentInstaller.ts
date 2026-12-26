import { Agent } from "./AgentRegistry";

export class AgentInstaller {
  static installAgent(agentsList: Agent[], agentId: string): Agent[] {
    return agentsList.map(agent => {
      if (agent.id === agentId) {
        return { ...agent, installed: true };
      }
      return agent;
    });
  }

  static uninstallAgent(agentsList: Agent[], agentId: string): Agent[] {
    return agentsList.map(agent => {
      if (agent.id === agentId) {
        return { ...agent, installed: false };
      }
      return agent;
    });
  }

  static addReview(agentsList: Agent[], agentId: string, user: string, rating: number, comment: string): Agent[] {
    return agentsList.map(agent => {
      if (agent.id === agentId) {
        const newReview = {
          id: `rev-${Math.random().toString(36).substr(2, 9)}`,
          user,
          rating,
          comment,
          date: new Date().toISOString().split('T')[0]
        };
        const updatedReviews = [newReview, ...agent.reviews];
        const newRating = parseFloat(
          ((updatedReviews.reduce((sum, r) => sum + r.rating, 0)) / updatedReviews.length).toFixed(2)
        );
        return {
          ...agent,
          reviews: updatedReviews,
          reviewsCount: updatedReviews.length,
          rating: newRating
        };
      }
      return agent;
    });
  }
}
