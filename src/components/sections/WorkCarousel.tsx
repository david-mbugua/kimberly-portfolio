"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ExternalLink, Play, X } from "lucide-react";

type ProjectLink = {
  href: string;
  label: string;
};

type ProjectDetails = {
  title: string;
  category: string;
  description: string;
  image: string;
};

type VideoProject = ProjectDetails & { video: string };
type Project = VideoProject | (ProjectDetails & { href: string; platform: string });

const featuredProjects: Project[] = [
  {
    title: "Rhema Feast Worship Moments",
    category: "Event recap",
    description:
      "A worship-focused recap of Rhema Feast, a Kenyan Christian gathering, highlighting the energy and emotion of the event.",
    video: "/videos/rhema-worship.mp4",
    image: "/projects/rhema-fest.jpg",
  },
  {
    title: "A54 Go-Karting",
    category: "Event reel",
    description: "A trackside recap that follows the drivers from getting suited up to racing on the circuit.",
    video: "/videos/a54-go-karting.mp4",
    image: "/projects/a54-go-karting.webp",
  },
  {
    title: "The Praise Room",
    category: "Event recap",
    description: "A recap of The Praise Room, from the stage to the people singing and dancing in the crowd.",
    video: "/videos/the-praise-room.mp4",
    image: "/projects/the-praise-room.webp",
  },
  {
    title: "Spontaneous Worship",
    category: "Event reel",
    description: "A live worship clip capturing the performers and congregation in the room.",
    video: "/videos/spontaneous-worship.mp4",
    image: "/projects/spontaneous-worship.webp",
  },
  {
    title: "Pendo — A Day in the Life: Ministry Edition",
    category: "Day-in-the-life reel",
    description: "A short-form look at a day in ministry for Pendo.",
    video: "/videos/pendo-ministry.mp4",
    image: "/projects/pendo-ministry.webp",
  },
  {
    title: "Best Moments of Rhema Feast 2026",
    category: "Event recap",
    description:
      "A nighttime celebration with fireworks, skyline reflections, and a Kenyan flag at the centre of the frame.",
    video: "/videos/rhema-highlights.mp4",
    image: "/projects/fireworks-flag.jpg",
  },
  {
    title: "Emotional Maturity — Part 1",
    category: "Interview reel",
    description:
      "A short-form interview exploring emotional maturity and how it shapes our relationships.",
    video: "/videos/emotional-maturity.mp4",
    image: "/projects/emotional-maturity.jpg",
  },
  {
    title: "Summit Overview",
    category: "Event recap",
    description: "A short video recap of highlights from the summit.",
    video: "/videos/summit-overview.mp4",
    image: "/projects/summit-overview.webp",
  },
  {
    title: "The Mwesigwas Christmas Reel",
    category: "Lifestyle reel",
    description: "A seasonal reel centred on a family Christmas.",
    video: "/videos/mwesigwas-christmas.mp4",
    image: "/projects/mwesigwas-christmas.webp",
  },
  {
    title: "Forever Fragrance Ke",
    category: "Product reel",
    platform: "Instagram",
    description: "A short fragrance reel that puts the product and its visual details centre stage.",
    href: "https://www.instagram.com/reels/DROj9fFDH_Y/",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&q=80",
  },
];

const archiveLinks: ProjectLink[] = [
  {
    label: "Ruach West Social Media Manager",
    href: "https://www.instagram.com/ruachwest?stkn=Z3NlcTBlM2I2aGY0",
  },
  {
    label: "Biolinx Africa LinkedIn",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7353054478188634112/",
  },
  { label: "Forever Fragrance TikTok 01", href: "https://vm.tiktok.com/ZMAFg29q6/" },
  { label: "Forever Fragrance TikTok 02", href: "https://vm.tiktok.com/ZMAcjTkww/" },
  { label: "Kimmy's Treats TikTok 01", href: "https://vm.tiktok.com/ZMAcjA2jm/" },
  { label: "Kimmy's Treats TikTok 02", href: "https://vm.tiktok.com/ZMAcjMVoe/" },
];

const edgeTolerance = 2;
const carouselButtonClass =
  "flex size-12 items-center justify-center rounded-full border border-white/30 text-text transition-colors hover:border-accent-green hover:text-accent-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green aria-disabled:opacity-35 aria-disabled:hover:border-white/30 aria-disabled:hover:text-text";
const projectActionClass =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 bg-black/40 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-accent-green hover:text-accent-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-green";

function ProjectCard({
  project,
  onWatch,
}: {
  project: Project;
  onWatch: (project: VideoProject) => void;
}) {
  return (
    <li className="group relative flex min-h-[508px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-card-dark md:min-h-[560px] md:w-[46vw] lg:w-[34vw]">
      <Image
        src={project.image}
        alt=""
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        sizes="(max-width: 767px) 82vw, (max-width: 1023px) 46vw, 34vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/15" />

      <div className="relative z-10 flex w-full flex-col items-start gap-28 p-6 md:p-8">
        {"platform" in project && (
          <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-text">
            {project.platform}
          </span>
        )}

        <div className="mt-auto">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.16em] text-accent-green">
            {project.category}
          </p>
          <h3 className="mb-3 font-heading text-3xl uppercase leading-tight md:text-4xl">
            {project.title}
          </h3>
          <p className="mb-5 max-w-md text-sm leading-relaxed text-white/85">
            {project.description}
          </p>
          {"video" in project ? (
            <button
              type="button"
              aria-label={`Watch project: ${project.title}`}
              aria-haspopup="dialog"
              data-native-cursor
              className={projectActionClass}
              onClick={(event) => {
                event.currentTarget.focus({ preventScroll: true });
                onWatch(project);
              }}
            >
              <Play aria-hidden="true" className="size-3.5" />
              Watch project
            </button>
          ) : (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch on ${project.platform}: ${project.title}`}
              className={projectActionClass}
            >
              Watch on {project.platform}
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export function WorkCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const playerDialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollTarget = useRef<number | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [activeProject, setActiveProject] = useState<VideoProject | null>(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateBounds = () => {
      const { scrollLeft, scrollWidth, clientWidth } = track;
      setAtStart(scrollLeft <= edgeTolerance);
      setAtEnd(scrollWidth - clientWidth - scrollLeft <= edgeTolerance);

      if (scrollTarget.current !== null && Math.abs(scrollLeft - scrollTarget.current) <= edgeTolerance) {
        scrollTarget.current = null;
      }
    };

    function resetTarget() {
      scrollTarget.current = null;
      updateBounds();
    }

    const resizeObserver = new ResizeObserver(resetTarget);
    resizeObserver.observe(track);
    track.addEventListener("scroll", updateBounds, { passive: true });
    track.addEventListener("scrollend", resetTarget);
    updateBounds();

    return () => {
      resizeObserver.disconnect();
      track.removeEventListener("scroll", updateBounds);
      track.removeEventListener("scrollend", resetTarget);
    };
  }, []);

  function moveProject(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const from = scrollTarget.current ?? track.scrollLeft;
    if (direction === -1 ? from <= edgeTolerance : maxScroll - from <= edgeTolerance) return;

    const scrollPadding = parseFloat(getComputedStyle(track).scrollPaddingLeft);
    const start = track.getBoundingClientRect().left + scrollPadding;
    const stops = Array.from(track.children, (card) => {
      const left = track.scrollLeft + card.getBoundingClientRect().left - start;
      return Math.max(0, Math.min(maxScroll, left));
    });
    const target =
      direction === 1
        ? stops.find((left) => left > from + edgeTolerance) ?? maxScroll
        : stops.findLast((left) => left < from - edgeTolerance) ?? 0;

    scrollTarget.current = target;
    track.scrollTo({ left: target, behavior: reduceMotion ? "instant" : "smooth" });
  }

  function watchProject(project: VideoProject) {
    setActiveProject(project);
    playerDialogRef.current?.showModal();
  }

  function closePlayer() {
    videoRef.current?.pause();
    setActiveProject(null);
    setPlaybackFailed(false);
  }

  function retryPlayback() {
    const video = videoRef.current;
    if (!video) return;

    setPlaybackFailed(false);
    video.load();
    void video.play().catch(() => {
      if (videoRef.current === video && video.error) setPlaybackFailed(true);
    });
  }

  return (
    <section id="work" ref={sectionRef} aria-labelledby="work-heading" className="py-24 md:py-32">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 px-6 md:mb-10 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView || reduceMotion ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reduceMotion ? 0 : 0.55 }}
        >
          <h2 id="work-heading" className="font-heading text-[clamp(2.75rem,7vw,5.75rem)] uppercase leading-none">
            Projects
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-text/70 md:text-base">
            Content creation for brands and events, from product reels to live recaps.
          </p>
        </motion.div>

        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous project"
            aria-controls="featured-projects"
            aria-disabled={atStart}
            data-native-cursor
            className={carouselButtonClass}
            onClick={() => moveProject(-1)}
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Next project"
            aria-controls="featured-projects"
            aria-disabled={atEnd}
            data-native-cursor
            className={carouselButtonClass}
            onClick={() => moveProject(1)}
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <ul
        id="featured-projects"
        ref={trackRef}
        aria-label="Featured projects"
        role="list"
        data-lenis-prevent-horizontal
        onWheel={() => { scrollTarget.current = null; }}
        onPointerDown={() => { scrollTarget.current = null; }}
        onFocus={() => { scrollTarget.current = null; }}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain px-6 pb-5 scroll-px-6 [scrollbar-width:none] md:gap-8 md:px-16 md:scroll-px-16 lg:px-24 lg:scroll-px-24 [&::-webkit-scrollbar]:hidden"
      >
        {featuredProjects.map((project) => (
          <ProjectCard key={project.title} project={project} onWatch={watchProject} />
        ))}
      </ul>

      <div className="mt-12 px-6 md:px-16 lg:px-24">
        <h3 className="mb-5 font-heading text-3xl uppercase md:text-4xl">More Work</h3>
        <ul className="grid gap-x-9 md:grid-cols-2" aria-label="More work" role="list">
          {archiveLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-between gap-4 border-b border-white/15 py-3 text-sm text-text/75 transition-colors hover:text-accent-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-green"
              >
                {link.label}
                <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={playerDialogRef}
        aria-labelledby="project-video-title"
        onClose={closePlayer}
        data-lenis-prevent
        className="project-video-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-auto rounded-2xl border border-white/20 bg-card-dark p-0 text-text backdrop:bg-black/80"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <h2 id="project-video-title" className="font-heading text-lg uppercase sm:text-2xl">
            {activeProject?.title}
          </h2>
          <button
            type="button"
            aria-label="Close video"
            data-native-cursor
            className={`${carouselButtonClass} shrink-0`}
            onClick={() => playerDialogRef.current?.close()}
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {activeProject && (
          <video
            ref={videoRef}
            aria-label={activeProject.title}
            src={activeProject.video}
            poster={activeProject.image}
            controls
            autoPlay
            playsInline
            preload="none"
            data-native-cursor
            onError={() => setPlaybackFailed(true)}
            className="block h-[min(68dvh,42rem)] w-full bg-black object-contain"
          />
        )}
        {playbackFailed && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <p role="status" className="text-sm">This video couldn’t load.</p>
            <button
              type="button"
              data-native-cursor
              className={projectActionClass}
              onClick={retryPlayback}
            >
              Try again
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
