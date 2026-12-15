import React from "react";
import { Code2, User, Briefcase } from "lucide-react";
import { EXPERIENCES, PROFILE, SKILLS } from "@/data/portfolio";
import { SkillBrandIcon } from "./Icons";

export default function DetailsSection() {
  return (
    <section className="mx-auto max-w-[1140px] px-5 py-10 sm:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
        {/* Column 1: Skills */}
        <div
          id="skills"
          className="scroll-mt-24 lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:pr-8"
        >
          <div className="flex items-center gap-2.5">
            <Code2 className="h-5 w-5 text-[#1D76D2]" />
            <h2 className="text-[20px] font-bold tracking-tight text-[#131D30]">
              Skills
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-x-3 gap-y-5">
            {SKILLS.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col items-center text-center"
              >
                <div className="skill-tile-shadow flex h-[54px] w-[54px] items-center justify-center rounded-2xl border border-slate-200/80 bg-white transition-transform duration-150 group-hover:-translate-y-0.5">
                  <SkillBrandIcon iconKey={skill.iconKey} />
                </div>
                <span className="mt-2 text-[12.5px] font-medium text-[#2A3547]">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: About Me */}
        <div
          id="about"
          className="scroll-mt-24 lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:px-8"
        >
          <div className="flex items-center gap-2.5">
            <User className="h-5 w-5 fill-[#1D76D2] text-[#1D76D2]" />
            <h2 className="text-[20px] font-bold tracking-tight text-[#131D30]">
              About Me
            </h2>
          </div>

          <div className="mt-6">
            <h3 className="text-[16px] font-bold text-[#131D30]">
              {PROFILE.education.degree}
            </h3>
            <p className="mt-1 text-[14px] text-[#3E4B61]">
              {PROFILE.education.school}
            </p>
            <p className="mt-0.5 text-[13.5px] text-[#5B677D]">
              {PROFILE.education.period}
            </p>

            <div className="my-5 h-px w-full bg-slate-200/80" />

            <p className="text-[14px] leading-[1.65] text-[#4A566B]">
              {PROFILE.education.bio}
            </p>
          </div>
        </div>

        {/* Column 3: Experience */}
        <div className="lg:col-span-4 lg:pl-8">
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
              <div key={exp.role} className="relative">
                <span
                  className="absolute top-1.5 -left-6 h-2.5 w-2.5 rounded-full bg-[#1D76D2] ring-4 ring-[#F9FBFE]"
                  aria-hidden="true"
                />
                <h3 className="text-[15.5px] font-bold text-[#131D30]">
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
        </div>
      </div>
    </section>
  );
}
