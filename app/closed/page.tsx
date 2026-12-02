import React from "react";
import { ShieldAlert } from "lucide-react";

export const metadata = {
  title: "Website Closed | KAGENOVA",
  description: "This website has been closed.",
};

export default function WebsiteClosedPage() {
  return (
    <div className="fixed inset-0 z-50 flex min-h-screen flex-col items-center justify-center overflow-y-auto bg-[#0b0f19] px-4 py-10 text-slate-100">
      <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl sm:p-10">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <ShieldAlert className="h-7 w-7" />
        </div>

        <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Website Closed
        </h1>

        <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          <p>
            This platform was created with the intention of helping students
            learn, share knowledge, and support each other.
          </p>

          <p>
            Unfortunately, it has been misused by some students for cheating
            during examinations, which goes against the very purpose for which
            it was created.
          </p>

          <p>
            It is deeply disappointing to see something built to encourage
            learning being used for dishonesty.
          </p>

          <p className="font-semibold text-white">
            Therefore, I have decided to shut down this website permanently.
          </p>

          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-amber-200">
            <p className="font-medium">
              Remember: The purpose of education is to gain knowledge, not to
              find shortcuts.
            </p>
          </div>

          <p className="pt-2 text-center text-slate-400">
            Thank you to everyone who used this platform for the right reasons.
          </p>
        </div>
      </div>
    </div>
  );
}
