"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import brandLogo from "../../../public/brand/nurielle-creatives.png";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.15,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pb-20 pt-28 md:px-16 md:pt-24 lg:px-24"
    >
      {/* Animated gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-float-orb absolute left-1/2 top-1/2 h-[600px] w-[600px] rounded-full opacity-30 blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, #B026FF 0%, transparent 70%)",
          }}
        />
        <div
          className="animate-float-orb-2 absolute left-[30%] top-[40%] h-[400px] w-[400px] rounded-full opacity-20 blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, #FF1493 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex max-w-[1400px] flex-col">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-9 md:mb-11"
        >
          <Image
            src={brandLogo}
            alt=""
            sizes="(min-width: 768px) 224px, 176px"
            loading="eager"
            className="h-auto w-44 md:w-56"
          />
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-8 font-heading text-[clamp(3rem,12.5vw,11rem)] font-normal uppercase leading-[0.9] tracking-tight"
        >
          Nurielle{" "}
          <span className="text-outline block">Creatives</span>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-9 max-w-lg font-body text-base leading-relaxed text-text/75 md:text-lg"
        >
          We help brands find their voice, show up consistently, and tell stories
          worth following through brand strategy, social media management, and
          content creation.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent-green px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-bg transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
          >
            View projects <ArrowDown aria-hidden="true" className="size-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-text transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
          >
            Contact us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
