import React from "react";
import { PauseCircle, Wrench } from "lucide-react";

export const metadata = {
  title: "Temporarily Unavailable | KAGENOVA",
  description: "KAGENOVA is temporarily disabled for maintenance.",
};

export default function MaintenancePage() {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center bg-[#0b0f19] px-4 text-center text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <PauseCircle className="h-8 w-8" />
        </div>

        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300">
          <Wrench className="h-3.5 w-3.5 text-amber-400" />
          Site Paused
        </div>

        <h1 className="mb-3 text-2xl font-bold tracking-tight text-white">
          KAGENOVA is Temporarily Unavailable
        </h1>

        <p className="text-sm leading-relaxed text-slate-400">
          This website has been temporarily disabled by the administrator.
          All groups and code snippets remain safely stored and will be
          available again when the site resumes.
        </p>

        <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-500">
          Please check back later.
        </div>
      </div>
    </div>
  );
}
