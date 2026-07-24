import { ArrowRight, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface ToolCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  to: string;
}

export function ToolCard({ icon: Icon, title, description, to }: ToolCardProps) {
  return (
    <Link
      to={to}
      className="group flex items-start gap-md rounded-md border border-border-subtle bg-surface-lowest p-md hover:shadow-level-2 transition"
    >
      <div className="w-11 h-11 shrink-0 rounded bg-secondary-container flex items-center justify-center">
        <Icon size={20} className="text-secondary" />
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <h4 className="text-body-lg font-semibold">{title}</h4>
          <ArrowRight
            size={16}
            className="text-on-surface-variant group-hover:translate-x-0.5 transition-transform"
          />
        </div>
        <p className="text-body-sm text-on-surface-variant mt-xs">{description}</p>
      </div>
    </Link>
  );
}
