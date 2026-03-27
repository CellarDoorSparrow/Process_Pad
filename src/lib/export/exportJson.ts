import type { ProcessMap } from "@/types/process";

const downloadText = (content: string, fileName: string, type: string) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = fileName;
  anchor.click();

  URL.revokeObjectURL(url);
};

export const exportJson = (process: ProcessMap) => {
  downloadText(
    JSON.stringify(process, null, 2),
    `${process.title || "processpad-process"}.json`,
    "application/json",
  );
};
