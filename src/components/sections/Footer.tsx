"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Mail, Phone } from "lucide-react";
import brandLogo from "../../../public/brand/nurielle-creatives.png";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative overflow-hidden px-6 pb-8 pt-32 md:px-16 md:pt-48 lg:px-24"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-20 blur-[150px]"
        style={{ background: "radial-gradient(circle, #B026FF 0%, transparent 70%)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <h2 className="mb-16 font-heading text-[clamp(2.5rem,10vw,10rem)] uppercase leading-[0.85] md:mb-24">
          Let&apos;s Work
          <br />
          Together
        </h2>

        <div className="flex flex-col gap-8 border-t border-white/10 pt-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-4">
            <a
              href="mailto:nuriellecreatives@gmail.com"
              className="flex w-fit max-w-full items-center gap-3 text-base transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green md:text-xl"
            >
              <Mail aria-hidden="true" className="size-5 shrink-0 text-accent" />
              <span className="break-all">nuriellecreatives@gmail.com</span>
            </a>
            <a
              href="tel:+254759124635"
              className="flex w-fit items-center gap-3 text-base transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green md:text-xl"
            >
              <Phone aria-hidden="true" className="size-5 text-accent" />
              +254 759 124 635
            </a>
          </div>

          <a
            href="https://www.instagram.com/nurielle_creatives/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Nurielle Creatives on Instagram"
            className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-white/20 px-4 transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
          >
            <InstagramIcon className="size-5" />
            <span>@nurielle_creatives</span>
          </a>
        </div>

        <div className="mt-16 flex flex-col gap-5 text-xs uppercase tracking-[0.14em] text-text/55 md:flex-row md:items-end md:justify-between">
          <Image
            src={brandLogo}
            alt=""
            sizes="144px"
            className="h-auto w-36"
          />
          <span>© {new Date().getFullYear()} Nurielle Creatives</span>
        </div>
      </motion.div>
    </footer>
  );
}
