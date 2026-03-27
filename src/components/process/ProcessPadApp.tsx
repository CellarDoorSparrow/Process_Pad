"use client";

import { useRef, useState } from "react";
import { ReactFlowProvider } from "reactflow";

import { EditorPanel } from "@/components/layout/EditorPanel";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { ProcessCanvas } from "@/components/process/ProcessCanvas";
import { exportImage } from "@/lib/export/exportImage";
import { exportJson } from "@/lib/export/exportJson";
import { exportMarkdown, renderMarkdown } from "@/lib/export/exportMarkdown";
import { useProcessStore, useSelectedStep } from "@/store/processStore";
import { processMapSchema } from "@/types/process";

export function ProcessPadApp() {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasCaptureRef = useRef<HTMLDivElement | null>(null);

  const process = useProcessStore((state) => state.process);
  const savedProcesses = useProcessStore((state) => state.savedProcesses);
  const hydrated = useProcessStore((state) => state.hydrated);
  const selectedStepId = useProcessStore((state) => state.selectedStepId);
  const setProcess = useProcessStore((state) => state.setProcess);
  const updateProcessMeta = useProcessStore((state) => state.updateProcessMeta);
  const addStep = useProcessStore((state) => state.addStep);
  const updateStep = useProcessStore((state) => state.updateStep);
  const deleteStep = useProcessStore((state) => state.deleteStep);
  const duplicateStep = useProcessStore((state) => state.duplicateStep);
  const moveStepUp = useProcessStore((state) => state.moveStepUp);
  const moveStepDown = useProcessStore((state) => state.moveStepDown);
  const selectStep = useProcessStore((state) => state.selectStep);
  const loadExample = useProcessStore((state) => state.loadExample);
  const resetProcess = useProcessStore((state) => state.resetProcess);
  const saveCurrentProcess = useProcessStore((state) => state.saveCurrentProcess);
  const loadSavedProcess = useProcessStore((state) => state.loadSavedProcess);
  const deleteSavedProcess = useProcessStore((state) => state.deleteSavedProcess);
  const selectedStep = useSelectedStep();

  const warnForExport = () => {
    if (!process.title.trim()) {
      setStatusMessage("Process title is blank. Add one before sharing exports.");
    } else if (process.steps.some((step) => !step.title.trim())) {
      setStatusMessage("One or more steps are missing titles. Untitled steps will still export.");
    } else {
      setStatusMessage(null);
    }
  };

  const handleDelete = (stepId: string) => {
    const target = process.steps.find((step) => step.id === stepId);
    if (!target) {
      return;
    }

    if (window.confirm(`Delete "${target.title || "Untitled step"}"?`)) {
      deleteStep(stepId);
    }
  };

  const handleNewProcess = () => {
    if (process.steps.length > 0 || process.title || process.description) {
      if (!window.confirm("Start a new blank process? This replaces the current local state.")) {
        return;
      }
    }

    resetProcess();
    setStatusMessage("Started a new blank process.");
  };

  const handleLoadExample = () => {
    loadExample();
    setStatusMessage("Loaded the bundled example process.");
  };

  const handleSaveFlow = () => {
    const fallbackTitle = process.title.trim() || "Untitled Flow";
    const providedTitle =
      process.title.trim() ||
      window.prompt("Name this flow before saving it locally.", fallbackTitle)?.trim() ||
      "";

    if (!providedTitle) {
      setStatusMessage("Save cancelled. Add a flow title when you are ready.");
      return;
    }

    if (providedTitle !== process.title) {
      updateProcessMeta({ title: providedTitle });
    }

    const savedTitle = saveCurrentProcess(providedTitle);
    setStatusMessage(`Saved "${savedTitle}" to your local flow library.`);
  };

  const handleExportJson = () => {
    warnForExport();
    exportJson(process);
  };

  const handleExportMarkdown = async () => {
    warnForExport();
    exportMarkdown(process);

    try {
      await navigator.clipboard.writeText(renderMarkdown(process));
      setStatusMessage("Markdown exported and copied to the clipboard.");
    } catch {
      setStatusMessage("Markdown exported.");
    }
  };

  const handleExportPng = async () => {
    warnForExport();
    if (!canvasCaptureRef.current) {
      setStatusMessage("Canvas export target was not available.");
      return;
    }

    try {
      await exportImage(canvasCaptureRef.current, `${process.title || "processpad-process"}.png`);
      setStatusMessage("PNG export completed.");
    } catch {
      setStatusMessage("PNG export failed. Try again after the canvas finishes rendering.");
    }
  };

  const handleImportFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const rawText = await file.text();
      const data = JSON.parse(rawText);
      const parsed = processMapSchema.parse(data);
      setProcess(parsed);
      setStatusMessage(`Imported ${file.name}.`);
    } catch {
      setStatusMessage("Import failed. Provide valid ProcessPad JSON.");
    } finally {
      event.target.value = "";
    }
  };

  const handleLoadSaved = (processId: string) => {
    loadSavedProcess(processId);
    setStatusMessage("Loaded saved flow.");
  };

  const handleDeleteSaved = (processId: string) => {
    const saved = savedProcesses.find((item) => item.id === processId);
    if (!saved) {
      return;
    }

    if (window.confirm(`Delete saved flow "${saved.title}" from local storage?`)) {
      deleteSavedProcess(processId);
      setStatusMessage(`Deleted "${saved.title}" from the local flow library.`);
    }
  };

  if (!hydrated) {
    return <div className="flex min-h-screen items-center justify-center bg-[color:var(--bg-main)] text-[color:var(--text-muted)]">Loading…</div>;
  }

  return (
    <ReactFlowProvider>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(31,160,215,0.15),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(248,196,48,0.12),_transparent_24%),linear-gradient(180deg,_#181b23_0%,_#14161d_45%,_#12141a_100%)] text-[color:var(--text-primary)]">
        <TopBar
          currentTitle={process.title}
          onExportJson={handleExportJson}
          onExportMarkdown={handleExportMarkdown}
          onExportPng={handleExportPng}
          onImportClick={() => fileInputRef.current?.click()}
          onLoadExample={handleLoadExample}
          onNewProcess={handleNewProcess}
          onSaveFlow={handleSaveFlow}
          statusMessage={statusMessage}
          flowCount={savedProcesses.length}
        />
        <input
          accept="application/json"
          className="hidden"
          onChange={handleImportFile}
          ref={fileInputRef}
          type="file"
        />

        <main className="grid min-h-[calc(100vh-112px)] gap-5 p-5 xl:grid-cols-[320px_minmax(0,1fr)_360px]">
          <Sidebar
            onAddStep={addStep}
            onDelete={handleDelete}
            onDeleteSaved={handleDeleteSaved}
            onDuplicate={duplicateStep}
            onLoadSaved={handleLoadSaved}
            onMoveDown={moveStepDown}
            onMoveUp={moveStepUp}
            onProcessMetaChange={updateProcessMeta}
            onSelectStep={selectStep}
            process={process}
            savedProcesses={savedProcesses}
            selectedStepId={selectedStepId}
          />

          <div className="min-h-[520px] xl:min-h-0" ref={canvasCaptureRef}>
            <ProcessCanvas
              onSelectStep={selectStep}
              process={process}
              selectedStepId={selectedStepId}
            />
          </div>

          <EditorPanel
            onChange={(patch) => {
              if (selectedStep) {
                updateStep(selectedStep.id, patch);
              }
            }}
            step={selectedStep}
          />
        </main>
      </div>
    </ReactFlowProvider>
  );
}
