"use client";

import React from "react";
import { Folder, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const BASE_PATH =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/portfolio" : "");

export default function Hero({
  onContactClick,
}: {
  onContactClick: () => void;
}) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-[#F4F8FE] via-[#F7FAFF] to-[#FFFFFF]"
    >
      {/* Subtle decorative radial blobs matching mockup */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#D9E8FC]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -bottom-16 h-64 w-64 rounded-full bg-[#CFE2FC]/65 blur-2xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-10 px-5 pt-10 pb-0 sm:px-8 md:grid-cols-12 md:pt-12">
        {/* Left copy column */}
        <div className="pb-6 md:col-span-7 md:pb-14">
          <div className="inline-flex items-center rounded-full bg-[#E5EFFC] px-4 py-1.5 text-[13.5px] font-semibold text-[#2A5CA6]">
            {PROFILE.badge}
          </div>

          <h1 className="mt-5 text-[40px] leading-[1.12] font-extrabold tracking-[-0.025em] text-[#111B2E] sm:text-[52px] lg:text-[56px]">
            Hi, I&apos;m{" "}
            <span className="text-[#1D76D2]">{PROFILE.name}</span>
          </h1>

          <p className="mt-2.5 text-[21px] font-semibold tracking-[-0.01em] text-[#283449] sm:text-[24px]">
            {PROFILE.roleSubtitle}
          </p>

          <p className="mt-4 max-w-[500px] text-[15.5px] leading-[1.68] text-[#4C586E] sm:text-[16px]">
            {PROFILE.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#123B72] to-[#1A4E94] px-6 py-3 text-[14.5px] font-semibold text-white shadow-md shadow-[#123B72]/20 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              <Folder className="h-4 w-4 fill-white/20" />
              <span>View My Work</span>
            </a>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-300 bg-white px-6 py-3 text-[14.5px] font-semibold text-[#1B263B] shadow-xs transition-all hover:border-[#1D76D2]/50 hover:bg-[#F5F9FF] active:scale-[0.98]"
            >
              <Mail className="h-4 w-4 text-slate-600" />
              <span>Get In Touch</span>
            </button>
          </div>
        </div>

        {/* Right portrait column */}
        <div className="relative flex items-end justify-center md:col-span-5 md:self-end">
          <div className="relative flex h-[320px] w-[320px] items-end justify-center sm:h-[360px] sm:w-[360px]">
            {/* Soft pale-blue circular backdrop */}
            <div
              className="absolute bottom-3 h-[285px] w-[285px] rounded-full bg-gradient-to-br from-[#DCE9FC] via-[#E6F0FD] to-[#C8DDFB] sm:h-[315px] sm:w-[315px]"
              aria-hidden="true"
            />

            {/* Thin diagonal orbital ring */}
            <svg
              viewBox="0 0 360 360"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <ellipse
                cx="180"
                cy="195"
                rx="172"
                ry="88"
                transform="rotate(-22 180 195)"
                stroke="#7FB3F4"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              {/* 4-point blue sparkle star */}
              <path
                d="M312 52L314.8 60.2L323 63L314.8 65.8L312 74L309.2 65.8L301 63L309.2 60.2L312 52Z"
                fill="#559CF4"
              />
            </svg>

            {/* Cutout portrait */}
            <img
              src={`${BASE_PATH}/images/alex-lee.png`}
              alt="Portrait of Alex Lee"
              className="relative z-10 h-[310px] w-auto object-contain object-bottom drop-shadow-[0_12px_24px_rgba(15,35,74,0.12)] sm:h-[348px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
