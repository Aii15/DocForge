type Status = "success" | "processing" | "error" | "pending";

const STYLES: Record<Status, string> = {
  success: "bg-green-100 text-green-800",
  processing: "bg-tertiary-container/20 text-tertiary",
  error: "bg-danger-container text-danger",
  pending: "bg-surface-container text-on-surface-variant",
};

const LABELS: Record<Status, string> = {
  success: "Converted",
  processing: "Processing",
  error: "Failed",
  pending: "Pending",
};

export function StatusChip({ status, label }: { status: Status; label?: string }) {
  return (
    <span
      className={`inline-flex items-center text-label-md uppercase px-sm py-xs rounded-sm ${STYLES[status]}`}
    >
      {label ?? LABELS[status]}
    </span>
  );
}
