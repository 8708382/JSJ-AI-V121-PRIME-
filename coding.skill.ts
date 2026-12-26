import { SkillDefinition } from "./types";

export const CodingSkill: SkillDefinition = {
  id: "skill_coding_v110",
  name: "Autonomous Code & Architecture Engineer",
  version: "1.10.1",
  category: "core",
  description: "AST analysis, Kotlin & TypeScript generation, refactoring, compiler diagnostics, and automated tests.",
  assignedAgent: "coding",
  iconName: "Code",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: ["FS_READ_WRITE", "EXEC_DIAGNOSTICS"],
  allowedActions: [
    {
      name: "generate_code_module",
      description: "Generates clean, typed, modular code components.",
      risk: "medium",
      confirmationRequired: false,
      requiredPermissions: ["FS_READ_WRITE"],
      inputSchema: [
        { name: "language", type: "string", description: "Target language (kotlin, typescript, python, etc)", required: true },
        { name: "requirements", type: "string", description: "Technical specs and requirements", required: true },
        { name: "targetFile", type: "string", description: "Target relative file path", required: false }
      ],
      outputSchema: {
        type: "object",
        description: "{ code: string, syntaxValid: boolean, testsIncluded: boolean }"
      }
    },
    {
      name: "fix_compiler_error",
      description: "Takes stack traces or build errors and writes targeted AST patches.",
      risk: "medium",
      confirmationRequired: false,
      requiredPermissions: ["FS_READ_WRITE"],
      inputSchema: [
        { name: "errorMessage", type: "string", description: "Compiler or runtime error log", required: true },
        { name: "sourceCode", type: "string", description: "Failing source code snippet", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ patch: string, explanation: string, rootCause: string }"
      }
    },
    {
      name: "refactor_performance",
      description: "Optimizes algorithm complexity, memory consumption, and coroutine loops.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: [],
      inputSchema: [
        { name: "codeSnippet", type: "string", description: "Original unoptimized code", required: true },
        { name: "goal", type: "string", description: "Optimization target (cpu, memory, concurrency)", required: false, defaultValue: "concurrency" }
      ],
      outputSchema: {
        type: "object",
        description: "{ optimizedCode: string, benchmarkGainEstimate: string }"
      }
    }
  ]
};
