import React from "react";
import { Code2, User, Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCES, PROFILE, SKILLS } from "@/data/portfolio";
import { SkillBrandIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";

export default function DetailsSection() {
  return (
    <section className="mx-auto max-w-[1140px] px-5 py-10 sm:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Column 1: Skills */}
        <ScrollReveal
          delay={0}
          className="scroll-mt-24 lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:pr-8"
        >
          <div id="skills" className="scroll-mt-24">
            <div className="flex items-center gap-2.5">
              <Code2 className="h-5 w-5 text-[#1D76D2]" />
              <h2 className="text-[20px] font-bold tracking-tight text-[#131D30]">
                Skills
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5">
              {SKILLS.map((skill, idx) => (
                <div
                  key={skill.name}
                  className="group flex flex-col items-center text-center"
                  style={{ transitionDelay: `${idx * 35}ms` }}
                >
                  <div className="skill-tile-shadow flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-slate-200/80 bg-white transition-all duration-200 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:border-[#1D76D2]/40 group-hover:shadow-md">
                    <div className="transition-transform duration-200 group-hover:scale-110">
                      <SkillBrandIcon iconKey={skill.iconKey} />
                    </div>
                  </div>
                  <span className="mt-2 text-[12.5px] font-medium text-[#2A3547] transition-colors group-hover:text-[#1D76D2]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Column 2: About Me & Education */}
        <ScrollReveal
          delay={120}
          className="scroll-mt-24 lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:px-8"
        >
          <div id="about" className="scroll-mt-24">
            <div className="flex items-center gap-2.5">
              <User className="h-5 w-5 fill-[#1D76D2] text-[#1D76D2]" />
              <h2 className="text-[20px] font-bold tracking-tight text-[#131D30]">
                About Me
              </h2>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15.5px] font-bold text-[#131D30]">
                  {PROFILE.education.degree}
                </h3>
                <span className="rounded-full bg-[#EBF3FD] px-2.5 py-0.5 text-[11.5px] font-bold text-[#1D76D2]">
                  {PROFILE.education.cgpa}
                </span>
              </div>
              <p className="mt-1 text-[13.5px] font-medium text-[#3E4B61]">
                {PROFILE.education.school}
              </p>

              <div className="mt-3.5 space-y-1.5 rounded-xl border border-slate-200/70 bg-white/80 p-3">
                {PROFILE.education.prior.map((item) => (
                  <div
                    key={item.level}
                    className="flex items-center justify-between text-[12.5px]"
                  >
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#131D30]">
                      <GraduationCap className="h-3.5 w-3.5 text-[#1D76D2]" />
                      {item.level}
                    </span>
                    <span className="text-[#4A566B]">{item.school}</span>
                  </div>
                ))}
              </div>

              <div className="my-4 h-px w-full bg-slate-200/80" />

              <p className="text-[13.5px] leading-[1.65] text-[#4A566B]">
                {PROFILE.education.bio}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Column 3: Experience */}
        <ScrollReveal delay={240} className="lg:col-span-4 lg:pl-8">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 fill-[#1D76D2] text-[#1D76D2]" />
            <h2 className="text-[20px] font-bold tracking-tight text-[#131D30]">
              Experience
            </h2>
          </div>

          <div className="relative mt-6 space-y-6 pl-6">
            {/* Vertical timeline line */}
            <div
              className="absolute top-2 bottom-2 left-[5px] w-px bg-slate-200"
              aria-hidden="true"
            />

            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="group relative">
                <span
                  className={`absolute top-1.5 -left-6 h-2.5 w-2.5 rounded-full bg-[#1D76D2] ring-4 ring-[#F9FBFE] ${
                    exp.current ? "animate-pulse" : ""
                  }`}
                  aria-hidden="true"
                />
                <h3 className="text-[15.5px] font-bold text-[#131D30] transition-colors group-hover:text-[#1D76D2]">
                  {exp.role}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-[#5B677D]">
                  {exp.organization} • {exp.period}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4A566B]">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
