import Link from "next/link";
import type React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

import { LayoutDashboard, Palette, Search, Settings } from "lucide-react";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div
      className={cn(
        "min-h-dvh bg-background text-foreground",
        /*
          ===========================
          DESIGNER STARTS HERE
          ===========================
          Change overall app layout spacing, background treatments, and responsive breakpoints here.
        */
        "grid grid-cols-1 md:grid-cols-[260px_1fr]"
      )}
    >
      <aside className="hidden border-r md:block">
        <div className="flex h-dvh flex-col">
          <div className="flex h-14 items-center gap-2 px-4">
            <div className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Palette className="size-5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Template</div>
              <div className="text-xs text-muted-foreground">Design system sandbox</div>
            </div>
          </div>

          <Separator />

          <nav className="flex-1 space-y-1 p-2">
            <SideNavItem icon={LayoutDashboard} label="Dashboard" href="/" active />
            <SideNavItem icon={Palette} label="Components" href="/" />
            <SideNavItem icon={Settings} label="Settings" href="/" />
          </nav>

          <div className="p-4">
            <div className="rounded-lg border bg-card p-3 text-xs text-muted-foreground">
              Edit sidebar styles in <span className="font-mono text-foreground/80">components/app-shell.tsx</span>.
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0">
        <header
          className={cn(
            "sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60",
            /*
              ===========================
              DESIGNER STARTS HERE
              ===========================
              Top nav styling: background opacity, blur, border, height, and padding.
            */
            ""
          )}
        >
          <div className="flex items-center gap-2 md:hidden">
            <div className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
              <Palette className="size-5" aria-hidden="true" />
            </div>
            <div className="text-sm font-semibold">Template</div>
          </div>

          <div className="hidden flex-1 items-center gap-2 md:flex">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <Input className="pl-9" placeholder="Search…" />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Docs</Link>
            </Button>
            <Button size="sm">New</Button>
          </div>
        </header>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}

function SideNavItem({
  href,
  label,
  icon: Icon,
  active
}: {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
        "hover:bg-accent hover:text-accent-foreground",
        active ? "bg-accent text-accent-foreground" : "text-muted-foreground"
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      <span className="font-medium">{label}</span>
    </Link>
  );
}

