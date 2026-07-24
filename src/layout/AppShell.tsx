import { NavLink } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  { to: "/convert", label: "Convert" },
  { to: "/merge", label: "Merge" },
  { to: "/tools", label: "Desktop Tools" },
];

/**
 * Top-level shell shared by every screen: brand mark, primary nav, and the
 * "processed locally" trust badges from the Home mockup. Individual pages
 * render inside <main> via the `children` slot.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <header className="border-b border-border-subtle bg-surface-lowest">
        <div className="max-w-container mx-auto px-lg h-16 flex items-center justify-between">
          <div className="flex items-center gap-xl">
            <span className="text-headline-md text-primary font-bold">DocForge</span>
            <nav className="hidden md:flex items-center gap-lg">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-body-sm font-medium transition-colors ${
                      isActive ? "text-primary" : "text-on-surface-variant hover:text-on-surface"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-md">
            <button className="text-body-sm text-on-surface-variant hover:text-on-surface">
              Sign In
            </button>
            <button className="bg-primary text-primary-on text-body-sm font-semibold px-md py-sm rounded hover:brightness-90 transition">
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-container w-full mx-auto px-lg py-lg">{children}</main>

      <footer className="border-t border-border-subtle bg-surface-lowest">
        <div className="max-w-container mx-auto px-lg py-md flex items-center justify-between text-body-sm text-on-surface-variant">
          <span className="text-primary font-bold">DocForge</span>
          <div className="flex gap-lg">
            <a href="#" className="hover:text-on-surface">About</a>
            <a href="#" className="hover:text-on-surface">Privacy Policy</a>
            <a href="#" className="hover:text-on-surface">Terms of Use</a>
          </div>
          <span>© {new Date().getFullYear()} DocForge. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

/** Small pill badges used under the Home hero: "Local Processing", "Zero Server Storage". */
export function TrustBadges() {
  return (
    <div className="flex items-center justify-center gap-sm mb-md">
      <span className="inline-flex items-center gap-xs bg-secondary-container text-secondary-on-container text-label-md uppercase px-sm py-xs rounded-full">
        <ShieldCheck size={14} /> Local Processing
      </span>
      <span className="inline-flex items-center gap-xs bg-secondary-container text-secondary-on-container text-label-md uppercase px-sm py-xs rounded-full">
        <Lock size={14} /> Zero Server Storage
      </span>
    </div>
  );
}
