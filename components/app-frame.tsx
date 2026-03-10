import type { Route } from "next";
import Link from "next/link";
import { ReactNode } from "react";

type NavLink = {
  href: Route;
  label: string;
};

type AppFrameProps = {
  eyebrow: string;
  title: string;
  description: string;
  nav: NavLink[];
  actions?: ReactNode;
  children: ReactNode;
};

export function AppFrame({ eyebrow, title, description, nav, actions, children }: AppFrameProps) {
  return (
    <main className="app-shell space-y-8">
      <header className="panel overflow-hidden bg-ink text-white">
        <div className="flex flex-col gap-6 p-8 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">{eyebrow}</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
              <p className="mt-3 max-w-2xl text-sm text-white/72 sm:text-base">{description}</p>
            </div>
            {actions}
          </div>
          <nav className="flex flex-wrap gap-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {children}
    </main>
  );
}
