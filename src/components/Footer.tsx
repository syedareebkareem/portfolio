import React from "react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, GmailIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-[1140px] flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-8">
        <p className="text-[13px] text-slate-500">
          © 2026 {PROFILE.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="text-[#181717] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-80"
          >
            <GitHubIcon className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-85"
          >
            <LinkedInIcon className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.mailtoUrl}
            aria-label={`Gmail (${PROFILE.email})`}
            title={`Email ${PROFILE.email}`}
            className="transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-85"
          >
            <GmailIcon className="h-5 w-5" />
          </a>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp ${PROFILE.whatsappNumber}`}
            title={`Chat on WhatsApp (${PROFILE.whatsappNumber})`}
            className="text-[#1FAD52] transition-transform duration-200 hover:-translate-y-0.5 hover:text-[#16A34A]"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
