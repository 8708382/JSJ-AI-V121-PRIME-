import { SkillDefinition } from "./types";

export const ImageSkill: SkillDefinition = {
  id: "skill_image_v110",
  name: "Vision & Creative Image Engine",
  version: "1.10.1",
  category: "ai",
  description: "Advanced image synthesis, background isolation, HD 4K upscaling, and neural OCR extraction.",
  assignedAgent: "image",
  iconName: "Image",
  enabled: true,
  author: "JSJ AI Core Team",
  requiredPermissions: ["CAMERA_ACCESS", "STORAGE_READ_WRITE"],
  allowedActions: [
    {
      name: "generate_image",
      description: "Generates high fidelity visual assets from descriptive prompts.",
      risk: "medium",
      confirmationRequired: false,
      requiredPermissions: ["STORAGE_READ_WRITE"],
      inputSchema: [
        { name: "prompt", type: "string", description: "Text description of the target image", required: true },
        { name: "aspectRatio", type: "string", description: "Aspect ratio (1:1, 16:9, 9:16)", required: false, defaultValue: "1:1", enum: ["1:1", "16:9", "9:16", "4:3"] },
        { name: "quality", type: "string", description: "Output rendering quality", required: false, defaultValue: "hd" }
      ],
      outputSchema: {
        type: "object",
        description: "{ imageUrl: string, resolution: string, generationTimeMs: number }"
      }
    },
    {
      name: "edit_image",
      description: "Applies targeted semantic modifications to an input image.",
      risk: "medium",
      confirmationRequired: false,
      requiredPermissions: ["STORAGE_READ_WRITE"],
      inputSchema: [
        { name: "imagePath", type: "string", description: "Base image URI or data buffer", required: true },
        { name: "instruction", type: "string", description: "Modification instructions (e.g. 'remove background', 'change jacket to red')", required: true }
      ],
      outputSchema: {
        type: "object",
        description: "{ modifiedImageUrl: string, diffApplied: string }"
      }
    },
    {
      name: "ocr_screen_analysis",
      description: "Extracts code, errors, and UI components from screenshots or photos.",
      risk: "low",
      confirmationRequired: false,
      requiredPermissions: ["CAMERA_ACCESS"],
      inputSchema: [
        { name: "imageUrls", type: "array", description: "Array of image URLs/Base64 strings (1 to 5 images)", required: true },
        { name: "targetExtraction", type: "string", description: "Extraction focus (all, code_errors, ui_hierarchy)", required: false, defaultValue: "code_errors" }
      ],
      outputSchema: {
        type: "object",
        description: "{ ocrText: string, errors: array, rootCause: string, fixSolution: string }"
      }
    }
  ]
};
