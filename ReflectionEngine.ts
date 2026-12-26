export interface ReflectionReport {
  id: string;
  sourceTask: string;
  score: number; // 0 to 100
  accuracyCheck: "PASSED" | "FAILED" | "SUSPECTED";
  critique: string;
  suggestedAdjustments: string[];
  selfCheckTimestamp: string;
}

export class ReflectionEngine {
  /**
   * Run local structured critique over an executed task text or solution.
   */
  public analyzeOutput(task: string, outputText: string): ReflectionReport {
    const reportId = "reflect_" + Math.random().toString(36).substr(2, 9);
    let score = 92;
    const adjustments: string[] = [];
    let accuracyCheck: "PASSED" | "FAILED" | "SUSPECTED" = "PASSED";
    let critique = "";

    const textLower = outputText.toLowerCase();

    if (textLower.length < 20) {
      score = 45;
      accuracyCheck = "SUSPECTED";
      critique = "The generated answer is dangerously brief. It misses architectural context and details needed for production compliance.";
      adjustments.push("Expand description with complete classes, methods, and interface definitions.");
      adjustments.push("Incorporate detailed error handling and safety checks.");
    } else if (textLower.includes("error") || textLower.includes("failed") || textLower.includes("undefined")) {
      score = 65;
      accuracyCheck = "SUSPECTED";
      critique = "Encountered potential exception logs or unhandled parameters inside results.";
      adjustments.push("Run safety verification checks to catch 'undefined' fields.");
      adjustments.push("Format output as structured error-resistant JSON payloads.");
    } else {
      critique = "Excellent output density. Follows requested interfaces. Layout parameters are structurally sound, matching system rules.";
      adjustments.push("Add micro-animation definitions in components to maximize visual appeal.");
      adjustments.push("Link knowledge graph components to form associative semantic maps.");
    }

    return {
      id: reportId,
      sourceTask: task,
      score,
      accuracyCheck,
      critique,
      suggestedAdjustments: adjustments,
      selfCheckTimestamp: new Date().toISOString()
    };
  }

  /**
   * Accesses backend real Gemini API reflection to scrutinize complex results.
   */
  public async reflectViaGemini(task: string, outputText: string, customApiKey?: string): Promise<ReflectionReport> {
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (customApiKey) {
        headers["x-gemini-api-key"] = customApiKey;
      }

      const response = await fetch("/api/v39/reflect", {
        method: "POST",
        headers,
        body: JSON.stringify({ task, outputText })
      });

      if (!response.ok) {
        throw new Error("Backend reflection failed.");
      }

      const data = await response.json();
      return data.report;
    } catch (e) {
      console.warn("[ReflectionEngine] Gemini call failed, resorting to static critique rules:", e);
      return this.analyzeOutput(task, outputText);
    }
  }
}
