import { useState, useCallback } from "react";
import { UploadCloud } from "lucide-react";

interface DropZoneProps {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  onFiles: (paths: string[]) => void;
}

/**
 * The central "Drop Zone" from DESIGN.md: dashed border at rest, solid
 * Action Red with a faint red tint while a file is dragged over it.
 * Used on Home, Batch Processing, and Merge PDF screens.
 */
export function DropZone({
  title = "Select PDF file",
  subtitle = "or drag and drop here for instant local processing",
  buttonLabel = "Choose File",
  onFiles,
}: DropZoneProps) {
  const [isOver, setIsOver] = useState(false);

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsOver(false);
      const paths = Array.from(e.dataTransfer.files).map((f) => f.name);
      if (paths.length) onFiles(paths);
    },
    [onFiles]
  );

  const handleChooseFile = useCallback(async () => {
    try {
      // Uses the Tauri dialog plugin at runtime; falls back to a no-op
      // in plain-browser dev mode where the Tauri APIs aren't injected.
      const { open } = await import("@tauri-apps/plugin-dialog");
      const selected = await open({ multiple: true });
      if (!selected) return;
      const paths = Array.isArray(selected) ? selected : [selected];
      onFiles(paths);
    } catch {
      console.warn("Tauri dialog plugin unavailable (browser dev mode).");
    }
  }, [onFiles]);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setIsOver(true);
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={handleDrop}
      className={`rounded-lg p-xl flex flex-col items-center justify-center text-center transition-colors ${
        isOver ? "drop-zone-active" : "drop-zone-idle"
      }`}
    >
      <div className="w-14 h-14 rounded-full bg-danger-container flex items-center justify-center mb-md">
        <UploadCloud className="text-primary" size={28} />
      </div>
      <h3 className="text-headline-md mb-xs">{title}</h3>
      <p className="text-body-sm text-on-surface-variant mb-md">{subtitle}</p>
      <button
        onClick={handleChooseFile}
        className="bg-primary text-primary-on font-semibold text-body-sm px-lg py-sm rounded hover:brightness-90 transition"
      >
        {buttonLabel}
      </button>
    </div>
  );
}
