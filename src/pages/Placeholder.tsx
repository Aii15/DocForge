import { AppShell } from "../layout/AppShell";

/** Temporary stand-in for screens not yet built out from the Stitch mockups. */
export default function Placeholder({ title }: { title: string }) {
  return (
    <AppShell>
      <div className="py-xl text-center text-on-surface-variant">
        <h1 className="text-headline-md mb-xs">{title}</h1>
        <p className="text-body-sm">This screen is next in line to be built out.</p>
      </div>
    </AppShell>
  );
}
