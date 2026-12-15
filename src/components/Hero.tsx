"use client";

import React from "react";
import { Folder } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GitHubIcon, GmailIcon, LinkedInIcon, WhatsAppIcon } from "./Icons";

const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/portfolio" : "");

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-[#F4F8FE] via-[#F7FAFF] to-[#FFFFFF]"
    >
      {/* Subtle animated ambient radial blobs */}
      <div
        className="animate-ambient-pulse pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#D9E8FC]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="animate-ambient-pulse pointer-events-none absolute -right-12 -bottom-16 h-64 w-64 rounded-full bg-[#CFE2FC]/65 blur-2xl"
        style={{ animationDelay: "1.8s" }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 md:grid-cols-12 md:gap-10 md:py-14">
        {/* Left copy column with staggered entrance */}
        <div className="md:col-span-7">
          <div
            className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-[#E5EFFC] px-4 py-1.5 text-[13px] font-semibold text-[#2A5CA6] sm:text-[13.5px]"
            style={{ animationDelay: "40ms" }}
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#1D76D2]" />
            <span>{PROFILE.badge}</span>
          </div>

          <h1
            className="animate-fade-up mt-5 text-[36px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#111B2E] sm:text-[46px] lg:text-[50px]"
            style={{ animationDelay: "120ms" }}
          >
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-[#1D76D2] to-[#2B8AF0] bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p
            className="animate-fade-up mt-2.5 text-[20px] font-semibold tracking-[-0.01em] text-[#283449] sm:text-[23px]"
            style={{ animationDelay: "200ms" }}
          >
            {PROFILE.roleSubtitle}
          </p>

          <p
            className="animate-fade-up mt-4 max-w-[520px] text-[15.5px] leading-[1.68] text-[#4C586E] sm:text-[16px]"
            style={{ animationDelay: "280ms" }}
          >
            {PROFILE.heroBio}
          </p>

          <div
            className="animate-fade-up mt-7 flex flex-wrap items-center gap-3.5"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#123B72] to-[#1A4E94] px-6 py-3 text-[14.5px] font-semibold text-white shadow-md shadow-[#123B72]/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#123B72]/30 hover:brightness-110 active:scale-[0.98]"
            >
              <Folder className="h-4 w-4 fill-white/20 transition-transform duration-200 group-hover:scale-110" />
              <span>View My Work</span>
            </a>

            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 py-3 text-[14.5px] font-semibold text-[#1B263B] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/60 hover:bg-[#F3FDF7] hover:shadow-sm active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1FAD52] transition-transform duration-200 group-hover:scale-110" />
              <span>Get In Touch</span>
            </a>
          </div>

          {/* Direct social & mail quick links */}
          <div
            className="animate-fade-up mt-5 flex items-center gap-3"
            style={{ animationDelay: "430ms" }}
          >
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#181717] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-sm"
            >
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A66C2]/40 hover:shadow-sm"
            >
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.mailtoUrl}
              aria-label={`Send email to ${PROFILE.email}`}
              title={`Email ${PROFILE.email}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EA4335]/40 hover:shadow-sm"
            >
              <GmailIcon className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Right portrait column — vertically centered & larger on mobile */}
        <div className="relative flex items-center justify-center md:col-span-5 md:self-center">
          <div className="animate-portrait-in relative flex aspect-square w-full max-w-[345px] items-center justify-center sm:max-w-[385px] lg:max-w-[405px]">
            {/* Soft pale-blue circular backdrop */}
            <div
              className="animate-float-slow absolute h-[90%] w-[90%] rounded-full bg-gradient-to-br from-[#DCE9FC] via-[#E6F0FD] to-[#C8DDFB]"
              aria-hidden="true"
            />

            {/* Animated orbital ring + twinkling sparkle star */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <ellipse
                cx="180"
                cy="185"
                rx="172"
                ry="88"
                stroke="#7FB3F4"
                strokeOpacity="0.45"
                strokeWidth="1.25"
                className="animate-orbit-breath"
              />
              <path
                d="M312 44L314.8 52.2L323 55L314.8 57.8L312 66L309.2 57.8L301 55L309.2 52.2L312 44Z"
                fill="#559CF4"
                className="animate-star-twinkle"
              />
            </svg>

            {/* Portrait clipped cleanly to circular lower edge while allowing head pop-out */}
            <div className="relative z-10 flex h-[95%] w-[90%] items-end justify-center overflow-hidden rounded-b-full">
              <img
                src={`${BASE_PATH}/images/portrait.png`}
                alt={`Portrait of ${PROFILE.name}`}
                className="h-full w-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(15,35,74,0.14)] transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
