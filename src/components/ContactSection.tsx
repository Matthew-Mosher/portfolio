"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export function ContactSection() {
  const [copiedTarget, setCopiedTarget] = useState<"primary" | "alt" | null>(null);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleCopyEmail = async (value: string, target: "primary" | "alt") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 2200);
    } catch {
      // Fallback ignored silently if clipboard is unavailable
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
      const body = encodeURIComponent(
        `${message}\n\n— ${name}${senderEmail ? ` (${senderEmail})` : ""}`
      );
      window.location.href = `mailto:${SITE_PROFILE.email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("sending");
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email: senderEmail, message }),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("sent");
      setName("");
      setSenderEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-b border-rule"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <SectionHeader
          // Restore to "07" when InterestsSection is uncommented.
          index="06"
          eyebrow="Correspondence"
          title="Get in Touch"
          meta="DIRECT CHANNELS"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-6">
            <p className="max-w-[52ch] text-base leading-[1.7] text-ink-muted">
              Open to conversations about ASIC/RTL design, digital verification,
              high-speed hardware engineering, and research collaborations.
            </p>

            {/* Primary & Alternate Email Box */}
            <div className="mt-8 divide-y divide-rule border border-rule bg-moss/45">
              <div className="p-5">
                <p className="font-mono text-[10px] tracking-widest text-forest uppercase">
                  Primary Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_PROFILE.email}`}
                    className="font-serif text-xl text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-copper hover:decoration-copper sm:text-2xl"
                  >
                    {SITE_PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(SITE_PROFILE.email, "primary")}
                    className="inline-flex items-center gap-1.5 border border-ink bg-canvas px-3 py-1.5 font-mono text-[11px] tracking-wider text-ink uppercase transition-colors hover:border-copper hover:text-copper"
                  >
                    {copiedTarget === "primary" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-forest" />
                        <span className="text-forest">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 bg-canvas/60 px-5 py-3.5">
                <div>
                  <span className="mr-2 font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                    Alternate:
                  </span>
                  <a
                    href={`mailto:${SITE_PROFILE.alternateEmail}`}
                    className="font-mono text-xs text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-copper hover:decoration-copper"
                  >
                    {SITE_PROFILE.alternateEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyEmail(SITE_PROFILE.alternateEmail, "alt")}
                  className="inline-flex items-center gap-1 border border-rule bg-canvas px-2.5 py-1 font-mono text-[10px] tracking-wider text-ink-muted uppercase transition-colors hover:border-copper hover:text-copper"
                >
                  {copiedTarget === "alt" ? (
                    <>
                      <Check className="h-3 w-3 text-forest" />
                      <span className="text-forest">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Direct Link Ledger */}
            <div className="mt-5 divide-y divide-rule border-t border-b border-rule font-mono text-xs">
              <a
                href={SITE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3 text-ink transition-colors hover:text-copper"
              >
                <span>LinkedIn / {SITE_PROFILE.linkedinHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-3 text-ink transition-colors hover:text-copper"
              >
                <span>GitHub / {SITE_PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_PROFILE.phoneHref}
                className="flex items-center justify-between py-3 text-ink transition-colors hover:text-copper"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-forest" />
                  {SITE_PROFILE.phoneDisplay}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Lightweight Dispatch Form */}
          <div className="border border-rule bg-canvas p-5 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between border-b border-rule pb-3">
              <h3 className="font-mono text-xs font-semibold tracking-widest text-forest uppercase">
                Quick Dispatch
              </h3>
              <span className="font-mono text-[10px] text-ink-muted">
                {FORMSPREE_ID ? "DIRECT SEND" : "EMAIL CLIENT"}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted/50 focus:border-copper focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted/50 focus:border-copper focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1 block font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                  Message
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Role details, project question, or hardware chat..."
                  className="w-full border border-rule bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted/50 focus:border-copper focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 border border-forest bg-forest px-5 py-2.5 font-mono text-xs tracking-wider text-canvas uppercase transition-colors hover:border-copper hover:bg-copper disabled:opacity-60"
                >
                  {FORMSPREE_ID ? (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      {status === "sending" ? "Sending..." : "Send Note"}
                    </>
                  ) : (
                    <>
                      <Mail className="h-3.5 w-3.5" />
                      Compose Email
                    </>
                  )}
                </button>

                {status === "sent" && (
                  <p className="font-mono text-xs text-forest">
                    Message sent — thank you!
                  </p>
                )}
                {status === "error" && (
                  <p className="font-mono text-xs text-copper">
                    Could not send. Try emailing directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
