"use client";

interface TopBarProps {
  onNewProcess: () => void;
  onSaveFlow: () => void;
  onLoadExample: () => void;
  onImportClick: () => void;
  onExportJson: () => void;
  onExportMarkdown: () => void;
  onExportPng: () => void;
  statusMessage: string | null;
  flowCount: number;
  currentTitle: string;
}

export function TopBar({
  onNewProcess,
  onSaveFlow,
  onLoadExample,
  onImportClick,
  onExportJson,
  onExportMarkdown,
  onExportPng,
  statusMessage,
  flowCount,
  currentTitle,
}: TopBarProps) {
  return (
    <header className="border-b border-[var(--border-strong)] bg-[color:var(--panel-strong)] px-5 py-4 backdrop-blur">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[color:var(--accent-blue)]">
            ProcessPad
          </p>
          <h1 className="font-serif text-2xl text-[color:var(--text-primary)]">
            Dark workflow mapping for workshops, handoffs, and operating design
          </h1>
          <p className="mt-2 text-sm text-[color:var(--text-muted)]">
            {currentTitle || "Untitled flow"} · {flowCount} saved {flowCount === 1 ? "flow" : "flows"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="toolbar-button toolbar-button--ghost" onClick={onNewProcess} type="button">
            New Flow
          </button>
          <button className="toolbar-button toolbar-button--primary" onClick={onSaveFlow} type="button">
            Save Flow
          </button>
          <button className="toolbar-button toolbar-button--ghost" onClick={onLoadExample} type="button">
            Load Example
          </button>
          <button className="toolbar-button toolbar-button--ghost" onClick={onImportClick} type="button">
            Import JSON
          </button>
          <button className="toolbar-button toolbar-button--ghost" onClick={onExportJson} type="button">
            Export JSON
          </button>
          <button className="toolbar-button toolbar-button--ghost" onClick={onExportMarkdown} type="button">
            Export Markdown
          </button>
          <button className="toolbar-button toolbar-button--ghost" onClick={onExportPng} type="button">
            Export PNG
          </button>
        </div>
      </div>
      {statusMessage ? (
        <div className="mt-4 rounded-2xl border border-[var(--border-accent)] bg-[color:var(--panel-soft)] px-3 py-2 text-sm text-[color:var(--text-primary)]">
          {statusMessage}
        </div>
      ) : null}
    </header>
  );
}
