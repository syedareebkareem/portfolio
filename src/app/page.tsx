"use client";

import React, { useState } from "react";
import { Check, ExternalLink, Send, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import DetailsSection from "@/components/DetailsSection";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import { PROFILE } from "@/data/portfolio";

export default function HomePage() {
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setContactOpen(false);
      setFormState({ name: "", email: "", message: "" });
    }, 1800);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9FBFE]">
      <Navbar onConnectClick={() => setContactOpen(true)} />

      <main className="flex-1">
        <Hero onContactClick={() => setContactOpen(true)} />
        <ProjectsSection />
        <DetailsSection />
        <ContactBanner onSendMessage={() => setContactOpen(true)} />
      </main>

      <Footer onEmailClick={() => setContactOpen(true)} />

      {/* Contact Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setContactOpen(false)}
        >
          <div
            className="animate-modal-in w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="navy-card-gradient flex items-center justify-between px-6 py-5 text-white">
              <div>
                <h3 id="contact-modal-title" className="text-lg font-bold">
                  Connect with {PROFILE.name}
                </h3>
                <p className="text-xs text-blue-100/80">
                  Send a quick note or reach out via GitHub
                </p>
              </div>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                className="rounded-full p-1.5 text-blue-100 hover:bg-white/10"
                aria-label="Close contact dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-5 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                <span className="text-sm font-medium text-slate-700">
                  github.com/syedareebkareem
                </span>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#1D76D2] shadow-xs ring-1 ring-slate-200 hover:bg-blue-50"
                >
                  <span>Visit</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-bold text-[#131D30]">
                    Message sent!
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Thanks for reaching out — Syed Areeb Kareem will get back to
                    you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#1D76D2]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#1D76D2]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1 block text-xs font-semibold text-slate-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Hi Areeb, I'd love to connect about..."
                      className="w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#1D76D2]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0E2448] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#16366B]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
