import type { ProcessMap } from "@/types/process";

export const renderMarkdown = (process: ProcessMap) => {
  const header = [`# ${process.title || "Untitled Process"}`, ""];
  const description = process.description
    ? ["## Description", process.description, ""]
    : [];

  const steps = [
    "## Steps",
    "",
    ...process.steps.flatMap((step, index) => {
      const lines = [
        `${index + 1}. ${step.title || "Untitled step"}`,
        `   - Type: ${step.type}`,
      ];

      if (step.owner) {
        lines.push(`   - Owner: ${step.owner}`);
      }
      if (step.system) {
        lines.push(`   - System: ${step.system}`);
      }
      if (step.estimatedDuration) {
        lines.push(`   - Estimated Duration: ${step.estimatedDuration}`);
      }
      if (step.description) {
        lines.push(`   - Description: ${step.description}`);
      }
      if (step.notes) {
        lines.push(`   - Notes: ${step.notes}`);
      }
      if (step.painPoint) {
        lines.push("   - Pain Point: Yes");
      }

      return [...lines, ""];
    }),
  ];

  return [...header, ...description, ...steps].join("\n").trim();
};

export const exportMarkdown = (process: ProcessMap) => {
  const markdown = renderMarkdown(process);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${process.title || "processpad-process"}.md`;
  anchor.click();

  URL.revokeObjectURL(url);
};
