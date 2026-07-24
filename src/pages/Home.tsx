import { ArrowUpToLine, FolderCog, ScanSearch, ScanLine } from "lucide-react";
import { AppShell, TrustBadges } from "../layout/AppShell";
import { DropZone } from "../components/DropZone";
import { ToolCard } from "../components/ToolCard";

export default function Home() {
  return (
    <AppShell>
      <div className="text-center mb-lg">
        <TrustBadges />
        <h1 className="text-headline-lg-mobile md:text-headline-lg mb-xs">
          Clinical Precision PDF Tools
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
          Manage your sensitive documents with absolute privacy. Every tool
          runs fully offline, right on your machine.
        </p>
      </div>

      <div className="mb-lg">
        <DropZone onFiles={(paths) => console.log("Selected:", paths)} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-md mb-lg">
        <ToolCard
          icon={ArrowUpToLine}
          title="Merge PDF"
          description="Combine multiple documents into one without uploading to any cloud server."
          to="/merge"
        />
        <ToolCard
          icon={FolderCog}
          title="Folder Watcher"
          description="Automate your workflow. Watch local directories and process files automatically."
          to="/tools/folder-watcher"
        />
        <ToolCard
          icon={ScanSearch}
          title="Metadata Inspector"
          description="Sanitize and scrub sensitive metadata from your documents before sharing."
          to="/tools/metadata-inspector"
        />
        <ToolCard
          icon={ScanLine}
          title="Batch OCR"
          description="Convert scanned images to searchable text using local, on-device processing."
          to="/convert/batch"
        />
      </div>

      <div className="rounded-lg bg-inverse-surface text-inverse-on-surface p-xl text-center">
        <h2 className="text-headline-md mb-xs">Precision Document Logic</h2>
        <p className="text-body-sm opacity-80 max-w-md mx-auto">
          Engineered for professionals who require sovereign control over
          their data and document lifecycle.
        </p>
      </div>
    </AppShell>
  );
}
