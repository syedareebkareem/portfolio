import React from "react";
import { Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./Icons";

export default function Footer({
  onEmailClick,
}: {
  onEmailClick: () => void;
}) {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
        <p className="text-[13px] text-slate-500">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-slate-600">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-[#1D76D2]"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-[#1D76D2]"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <button
            type="button"
            onClick={onEmailClick}
            aria-label="Email"
            className="cursor-pointer transition-colors hover:text-[#1D76D2]"
          >
            <Mail className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
