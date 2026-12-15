"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { WhatsAppIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function ContactBanner() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-[1140px] scroll-mt-24 px-5 pt-4 pb-10 sm:px-8"
    >
      <ScrollReveal direction="up">
        <div className="navy-card-gradient group relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl px-7 py-7 shadow-lg shadow-[#0B1F44]/15 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#0B1F44]/25 sm:flex-row sm:items-center sm:px-9 sm:py-8">
          {/* Decorative animated translucent sheen */}
          <div
            className="pointer-events-none absolute -top-12 right-1/4 h-44 w-72 -rotate-12 rounded-full bg-white/[0.04] transition-transform duration-700 group-hover:translate-x-6"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-12 -bottom-16 h-52 w-52 rounded-full bg-[#2E78E0]/15 transition-transform duration-700 group-hover:scale-110"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center gap-4 sm:gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
              <WhatsAppIcon className="h-5 w-5 text-[#4ADE80]" />
            </div>
            <div>
              <h2 className="text-[20px] font-bold tracking-tight text-white sm:text-[22px]">
                Let&apos;s Work Together
              </h2>
              <p className="mt-0.5 text-[13.5px] text-blue-100/85 sm:text-[14.5px]">
                Message me directly on WhatsApp for collaborations, projects, or
                just a friendly hello!
              </p>
            </div>
          </div>

          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-[#112240] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-50 hover:shadow-md active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#16A34A]" />
            <span>Message on WhatsApp</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}
