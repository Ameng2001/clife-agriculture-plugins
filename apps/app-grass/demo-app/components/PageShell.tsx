"use client";
import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function PageShell({ children, bg = "bg-zinc-50" }: { children: ReactNode; bg?: string }) {
  return (
    <div className="flex">
      <Sidebar />
      <main className={`flex-1 min-h-screen flex flex-col ${bg}`}>
        <TopBar />
        <div className="flex-1">{children}</div>
      </main>
    </div>
  );
}
