"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "./Icons";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar({
  onConnectClick,
}: {
  onConnectClick: () => void;
}) {
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setActiveId("home");
        return;
      }
      const sections = ["contact", "about", "skills", "projects"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveId(id);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1140px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          aria-label={`${PROFILE.name} Home`}
        >
          <BrandLogo className="h-7 w-11 transition-transform duration-300 group-hover:scale-105" />
          <span className="h-5 w-px bg-slate-300/90" aria-hidden="true" />
          <span className="text-[16px] font-bold tracking-tight text-[#141F33] sm:text-[17px]">
            {PROFILE.name}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`relative py-1 text-[14.5px] font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-[#131D30]"
                    : "text-slate-600 hover:text-[#1D76D2]"
                }`}
              >
                {link.label}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#1D76D2] transition-all duration-300 ${
                    isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                  }`}
                />
              </a>
            );
          })}

          <button
            type="button"
            onClick={onConnectClick}
            className="group ml-2 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0E2448] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#16366B] hover:shadow-md active:scale-[0.98]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="animate-fade-up border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => {
                  setActiveId(link.id);
                  setMobileOpen(false);
                }}
                className={`rounded-lg px-3 py-2 text-[15px] font-medium ${
                  activeId === link.id
                    ? "bg-[#EAF2FC] font-semibold text-[#1D76D2]"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onConnectClick();
              }}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#0E2448] px-5 py-2.5 text-[14px] font-semibold text-white"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
