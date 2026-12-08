"use client";

import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Brand Strategy",
    description:
      "Define who you want to reach, what makes your brand distinct, and how to talk about it consistently.",
    bg: "bg-card-dark",
    text: "text-text",
  },
  {
    title: "Social Media Management",
    description:
      "Plan and publish consistently, engage with your audience, and use what you learn to guide what comes next.",
    bg: "bg-card-light",
    text: "text-bg",
  },
  {
    title: "Content Creation",
    description:
      "Create social-first reels, stories, and event recaps that bring your brand to life.",
    bg: "bg-accent-green",
    text: "text-bg",
  },
];

function ServiceCard({
  service,
  index,
  total,
}: {
  service: (typeof services)[0];
  index: number;
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 0.9 + (total - index) * 0.01]
  );

  return (
    <div
      ref={cardRef}
      className="sticky h-screen"
      style={{ top: `calc(${index * 30}px)` }}
    >
      <motion.div
        style={{ scale }}
        className={`${service.bg} ${service.text} flex h-[85vh] flex-col justify-end rounded-3xl p-8 shadow-2xl md:p-16`}
      >
        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-[clamp(2rem,5vw,5rem)] uppercase leading-[0.9]">
            {service.title}
          </h3>
          <p className="max-w-lg text-lg opacity-75 md:text-xl">
            {service.description}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export function WhatWeDo() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={sectionRef} className="px-6 md:px-16 lg:px-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={headerInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="py-20 md:py-32"
      >
        <h2 className="font-heading text-[clamp(2rem,5vw,4.5rem)] uppercase leading-none">
          What We Do
        </h2>
      </motion.div>

      <div className="relative pb-[20vh]">
        {services.map((service, i) => (
          <ServiceCard
            key={service.title}
            service={service}
            index={i}
            total={services.length}
          />
        ))}
      </div>
    </section>
  );
}
